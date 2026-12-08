import { Calendar, CircleCheck, CalendarClock, CalendarX2, FileText, FolderKanban, Hash, Home, Inbox, Plus, Settings, Sparkles, Tag, Type, User } from 'lucide-react';
import { useRef, useState } from 'react';
import { DataTable, PeekPanel, type Column } from './components/data-table';
import { CommandPalette, NavItem, NavSection, PageFrame, Sidebar, Stat, WorkspaceHeader } from './components/shell';
import { DatePicker } from './components/calendar';
import { Button, Checkbox, Input, Pill, Prop, SectionLabel, Select, TagPill } from './components/ui';
import { day } from './lib/utils';

interface Row { id: string; title: string; owner: string; status: 'valid' | 'expiring' | 'expired'; due: string; tags: string[] }
const ROWS: Row[] = [
  { id: '1', title: 'Passport', owner: 'Mara Quill', status: 'valid', due: '2031-03-14', tags: ['identity', 'travel'] },
  { id: '2', title: 'Driving licence', owner: 'Mara Quill', status: 'expiring', due: '2027-01-20', tags: ['identity'] },
  { id: '3', title: 'Tax return 2025', owner: 'Ivo Brandt', status: 'valid', due: '2026-04-15', tags: ['tax'] },
  { id: '4', title: 'Lease agreement', owner: 'Ivo Brandt', status: 'expired', due: '2026-09-30', tags: ['home', 'legal'] },
];
const STATUS = { valid: { tone: 'green', icon: CircleCheck, label: 'Valid' }, expiring: { tone: 'amber', icon: CalendarClock, label: 'Expiring' }, expired: { tone: 'red', icon: CalendarX2, label: 'Expired' } } as const;

const columns: Column<Row>[] = [
  { id: 'title', label: 'Name', icon: <Type />, width: 'minmax(220px,1fr)', render: (r) => <><FileText className="size-4 shrink-0 text-blue" /><span className="truncate">{r.title}</span></> },
  { id: 'owner', label: 'Owner', icon: <User />, width: '140px', wide: true, render: (r) => <span className="truncate text-muted-foreground">{r.owner}</span> },
  { id: 'status', label: 'Status', icon: <CircleCheck />, width: '110px', render: (r) => <Pill tone={STATUS[r.status].tone} icon={STATUS[r.status].icon}>{STATUS[r.status].label}</Pill> },
  { id: 'due', label: 'Expires', icon: <Calendar />, width: '120px', render: (r) => <span className="tabular-nums text-muted-foreground">{day(r.due)}</span> },
  { id: 'tags', label: 'Tags', icon: <Hash />, width: '180px', wide: true, render: (r) => r.tags.map((t) => <TagPill key={t} tag={t} />) },
];

export function App() {
  const [palette, setPalette] = useState(false);
  const [peek, setPeek] = useState<string | undefined>('2');
  const search = useRef<HTMLInputElement>(null);
  const cur = ROWS.find((r) => r.id === peek);
  // Edits in the side preview: a date (DatePicker), a choice (Select) and a flag (Checkbox).
  const [due, setDue] = useState<Record<string, string | null>>({});
  const [owner, setOwner] = useState<Record<string, string>>({});
  const [remind, setRemind] = useState<Record<string, boolean>>({});
  return (
    <div className="flex h-full">
      <Sidebar
        header={<WorkspaceHeader name="Acme Docs" detail="4 documents" icon={FolderKanban} menu={[{ label: 'Settings', icon: Settings, onSelect: () => {} }]} />}
        onSearch={() => setPalette(true)}
        nav={<>
          <NavItem icon={<Home />} label="Home" onClick={() => {}} />
          <NavItem icon={<Sparkles className="text-purple" />} label="Ask AI" onClick={() => {}} />
          <NavItem icon={<FileText />} label="All documents" count={4} active onClick={() => {}} />
          <NavItem icon={<Inbox />} label="Inbox" onClick={() => {}} trailing={<span className="rounded bg-signal-soft px-1 text-[11px] font-medium tabular-nums text-signal">3</span>} />
        </>}
        sections={<NavSection title="Status">
          <NavItem icon={<CalendarClock className="text-amber" />} label="Expiring soon" count={1} onClick={() => {}} />
          <NavItem icon={<CalendarX2 className="text-red" />} label="Expired" count={1} onClick={() => {}} />
        </NavSection>}
      />
      <main className="min-w-0 flex-1">
        <PageFrame
          title="All documents"
          actions={<><Input ref={search} placeholder="Filter…" className="w-56" /><Button variant="primary"><Plus /> Add files</Button></>}
          side={cur && <PeekPanel label={cur.title} onClose={() => setPeek(undefined)}>
            <div className="space-y-3 p-4">
              <div className="font-heading text-[16px] font-bold">{cur.title}</div>
              <div className="grid grid-cols-3 gap-2">
                <Stat icon={CalendarClock} label="Days left" value={47} tone="text-amber" />
                <Stat icon={Tag} label="Tags" value={cur.tags.length} />
                <Stat icon={CircleCheck} label="Checked" value="Yes" tone="text-green" />
              </div>
              <SectionLabel>Properties</SectionLabel>
              <Prop icon={User} label="Owner">
                <Select aria-label="Owner" className="h-7 w-40" value={owner[cur.id] ?? cur.owner} onChange={(e) => setOwner({ ...owner, [cur.id]: e.target.value })}>
                  <option value="Mara Quill">Mara Quill</option>
                  <option value="Ivo Brandt">Ivo Brandt</option>
                </Select>
              </Prop>
              <Prop icon={Calendar} label="Expires">
                <DatePicker value={cur.id in due ? (due[cur.id] ?? null) : cur.due} onChange={(d) => setDue({ ...due, [cur.id]: d })}>
                  <button className="h-7 rounded-md px-1.5 tabular-nums hover:bg-hover">{(cur.id in due ? due[cur.id] : cur.due) ? day((cur.id in due ? due[cur.id] : cur.due)!) : 'Empty'}</button>
                </DatePicker>
              </Prop>
              <Prop icon={CalendarClock} label="Remind me">
                <Checkbox aria-label="Remind me before it expires" checked={remind[cur.id] ?? false} onCheckedChange={(v) => setRemind({ ...remind, [cur.id]: v })} />
              </Prop>
              <Prop icon={Hash} label="Tags">{cur.tags.map((t) => <TagPill key={t} tag={t} />)}</Prop>
            </div>
          </PeekPanel>}
        >
          <DataTable label="Documents" rows={ROWS} columns={columns} peek={peek} onPeek={setPeek} searchRef={search} emptyIcon={FileText} emptyTitle="No documents yet" />
        </PageFrame>
      </main>
      <CommandPalette open={palette} setOpen={setPalette} commands={[{ id: 'home', keywords: 'go home', label: 'Home', icon: Home, run: () => {} }]} />
    </div>
  );
}
