# Setup for a new React app (pnpm only)

For an existing app or another framework, skip this file: port `code/index.css` and the specs in
`style.md` into the app as it is (see step 2 and 3 in `SKILL.md`).

```bash
pnpm create vite@latest my-app --template react-ts
cd my-app
pnpm add react@^19 react-dom@^19 radix-ui cmdk lucide-react class-variance-authority clsx tailwind-merge \
  react-day-picker@^9 @fontsource-variable/inter @fontsource/space-mono
pnpm add -D tailwindcss @tailwindcss/vite tw-animate-css @types/node
```

Tauri desktop: `pnpm create tauri-app` (React + TypeScript + pnpm), then the same `pnpm add` lines.
`beforeDevCommand`/`beforeBuildCommand` in `tauri.conf.json` must call `pnpm dev` / `pnpm build`.

## vite.config.ts

```ts
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

const here = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: { alias: { '@': path.resolve(here, 'src') } },
  clearScreen: false,
  server: { port: 1440, strictPort: true, watch: { ignored: ['**/src-tauri/**'] } },
  envPrefix: ['VITE_', 'TAURI_ENV_*'],
  build: { target: 'es2022' },
});
```

## tsconfig.json (strict)

```json
{
  "compilerOptions": {
    "target": "es2022",
    "lib": ["es2023", "dom", "dom.iterable"],
    "module": "esnext",
    "moduleResolution": "bundler",
    "jsx": "react-jsx",
    "strict": true,
    "noUncheckedIndexedAccess": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "skipLibCheck": true,
    "isolatedModules": true,
    "noEmit": true,
    "types": ["vite/client"],
    "paths": { "@/*": ["./src/*"] }
  },
  "include": ["src"]
}
```

Add `"typecheck": "tsc -p tsconfig.json --noEmit"` to `package.json` scripts.

## main.tsx

```tsx
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App';
import { TooltipProvider } from './components/ui';
import './index.css';
import { applyTheme, storedTheme } from './lib/theme';
import { ToastProvider } from './lib/toast';

applyTheme(storedTheme());
matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => applyTheme(storedTheme()));

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <TooltipProvider>
      <ToastProvider>
        <App />
      </ToastProvider>
    </TooltipProvider>
  </StrictMode>,
);
```

To avoid a light flash in dark mode, also put this in `index.html` `<head>`:

```html
<script>
  const t = localStorage.getItem('theme');
  if (t === 'dark' || (t !== 'light' && matchMedia('(prefers-color-scheme: dark)').matches)) document.documentElement.classList.add('dark');
</script>
```

## App.tsx skeleton (only for a list app that uses the sidebar pattern)

A single-surface app (canvas, editor, tool window) renders its own surface in `<main>` instead, with no
`Sidebar` or `PageFrame`. Keep the `ErrorBoundary` and the `CommandPalette` in every app.

```tsx
const [palette, setPalette] = useState(false);
return (
  <div className="flex h-full">
    <Sidebar header={<WorkspaceHeader … />} onSearch={() => setPalette(true)} nav={<>…NavItem…</>} sections={<NavSection title="Views">…</NavSection>} />
    <main className="min-w-0 flex-1">
      <ErrorBoundary resetKey={routeKey} onHome={goHome}>
        <Screen />
      </ErrorBoundary>
    </main>
    <CommandPalette open={palette} setOpen={setPalette} commands={commands} />
  </div>
);
```

A list screen (DataTable and PeekPanel patterns):

```tsx
<PageFrame title="Documents" actions={<><Input ref={search} placeholder="Filter…" className="w-56" /><Button variant="primary"><Plus /> Add</Button></>}
  side={peek && <PeekPanel label={current.title} onClose={() => setPeek(undefined)}>…</PeekPanel>}>
  <DataTable label="Documents" rows={rows} columns={columns} peek={peek} onPeek={setPeek} searchRef={search}
    emptyIcon={FileText} emptyTitle="No documents yet" emptyText="Drop files here or press Add." />
</PageFrame>
```

Column example: `{ id: 'title', label: 'Name', icon: <Type />, width: 'minmax(240px,1fr)', render: (r) => <><Icon className="size-4 text-blue" /><span className="truncate">{r.title}</span></> }`.
Widths: the first column `minmax(240px,1fr)`, others fixed (`110px`, `140px`), marked `wide: true` if they can hide.
