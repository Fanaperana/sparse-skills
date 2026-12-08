---
name: rust-cuda-builds
description: Fast, shared llama.cpp CUDA builds for Rust projects on Windows - one CUDA arch, a pinned shared crate (llm-runtime) re-exporting llama-cpp-2, and a content-addressed prebuilt llama.cpp cache that a patched llama-cpp-sys-2 links instead of running CMake. Use when a project adds llama-cpp-2 / llama-cpp-sys-2, when a llama.cpp or nvcc build is slow, when a new target dir or profile recompiles llama.cpp, or when someone suggests sccache or a shared CARGO_TARGET_DIR for CUDA.
---

# Rust + llama.cpp CUDA builds

Goal: llama.cpp compiles once per set of build inputs, on the whole machine. Every project, target
dir and profile links that build. Measured result: a fresh-target-dir build of the llama layer
goes from 83 s to 22 s, and llama.cpp itself takes 0 s.

## The setup (four parts)

1. **One CUDA arch.** Set `CMAKE_CUDA_ARCHITECTURES` to the GPU's compute capability
   (`nvidia-smi --query-gpu=name,compute_cap --format=csv`, 8.6 → `86`). Set it as a user env var
   and in `~/.cargo/config.toml` `[env]`. Without it, nvcc builds every arch (several times slower).
   `llama-cpp-sys-2` forwards every `CMAKE_*` and `GGML_*` env var to CMake.
2. **Ninja generator** in `~/.cargo/config.toml` `[env]`: `CMAKE_GENERATOR = "Ninja"`. CUDA 13
   accepts only a VS 2019-2022 host compiler, so pin `VCToolsVersion` when VS 2026 is installed too.
3. **`llm-runtime`**, a local crate next to the projects (`<code-root>/llm-runtime`):
   - `Cargo.toml`: `llama-cpp-2 = { version = "=0.1.161", features = ["mtmd"] }`, features
     `cuda`/`vulkan`/`metal` that forward to it, its own `[workspace]`, and
     `[patch.crates-io] llama-cpp-sys-2 = { path = "llama-cpp-sys-2" }`.
   - `src/lib.rs`: `pub use llama_cpp_2::*;`
   - `llama-cpp-sys-2/`: the crates.io source with the prebuilt-cache patch
     (`references/llama-cpp-sys-2-build.rs.patch`) plus a `PREBUILT.md`.
4. **Prebuilt cache**: `LLAMA_PREBUILT_DIR = '<code-root>\.llama-cpp'` in `~/.cargo/config.toml`
   `[env]` (a TOML literal string with single quotes, because `"E:\CODE"` is an invalid escape and breaks
   every cargo command). Then the patched `build.rs` does the following:
   - It hashes (FNV-1a) every file of the sys crate (line endings ignored), the version, target,
     CMake profile, CRT and shared-lib flags, the Cargo features, all `CMAKE_*`/`GGML_*` env vars
     (not launchers or parallelism), the rustflags, the target features, `CUDA_PATH` and `VCToolsVersion`.
   - If `<dir>/<backend><arch>-<hash>/` (for example `cuda86-60618a2a85fabfd0`) exists, it links that
     folder and skips CMake. Bindgen still runs (seconds).
   - Otherwise it builds as usual, copies `lib/ lib64/ bin/ include/` and the libraries under
     `build/` into a temp folder, and renames that to the slot, so a slot is either complete or absent.
   - Cargo prints `llama.cpp: linking prebuilt …` or `stored prebuilt …` as a build-script warning.

## Wiring a project

```toml
# the crate that uses llama.cpp: code keeps `llama_cpp_2::...` paths
llama-cpp-2 = { package = "llm-runtime", path = "../llm-runtime", features = ["cuda"] }
# its feature flags keep working: cuda = ["llama-cpp-2/cuda"]

# the WORKSPACE ROOT ([patch] in a member is ignored)
[patch.crates-io]
llama-cpp-sys-2 = { path = "../llm-runtime/llama-cpp-sys-2" }
```

Check that it resolves without building: `cargo tree -i llama-cpp-sys-2 -e features --features cuda`.
The path must be `…/llm-runtime/llama-cpp-sys-2`, and its features must match the other projects
(they are part of the hash). A project that carries its own patched copy (Steve's `vendor/`) shares
the slot only if its files match byte for byte: copy the files, then check with `diff -r`.

Seed once: `cargo build --release --features cuda` in `llm-runtime`. Debug builds use CMake
profile `RelWithDebInfo`, so they get their own slot (set `LLAMA_LIB_PROFILE=Release` to share).

## What did not work (measured, do not retry without a new reason)

| Build of llm-runtime (fresh target dir, release, cuda, arch 86, 24 threads) | Seconds |
|---|---|
| No cache | 83 |
| sccache, empty cache (rustc + C/C++/CUDA launchers) | 358 |
| sccache, full cache (97% hits) | 162 |
| Prebuilt link | 22 |
| No-op rebuild | 1 |

- **sccache with nvcc on Windows: slower even at 97% hits.** sccache splits each nvcc call into
  cudafe, cicc and ptxas steps and hashes each one. Without `CMAKE_POLICY_DEFAULT_CMP0141=NEW` and
  `CMAKE_MSVC_DEBUG_INFORMATION_FORMAT=Embedded`, CMake's CUDA test compile uses `-Zi`
  ("Cannot cache(shared pdb)") and configure fails. Do not set the CMake launchers to sccache.
- **A shared `CARGO_TARGET_DIR` across projects: no reuse.** Dossier rebuilt llama-cpp-sys-2 (120 s)
  in a dir where llm-runtime had just built it: another lockfile and release profile mean other
  fingerprints. It also makes parallel builds wait on the target-dir lock.
- **Memory**: a rust-analyzer can hold 40+ GB of commit memory; CMake then fails with "not enough
  memory" or rustc with "paging file is too small" (os error 1455). Check free commit memory
  (`Win32_OperatingSystem.FreeVirtualMemory`) before you blame the build. Timings are only
  valid with no other cargo build running.

## Upgrading llama-cpp-2

Bump `=0.1.x` in llm-runtime, copy the new crates.io `llama-cpp-sys-2` into `llm-runtime/`, apply
the patch (and any project patches such as Steve's `STEVE_PATCH.md`), sync the vendored copies, and
seed again. Old slots are never linked again; delete them from `.llama-cpp/`.
