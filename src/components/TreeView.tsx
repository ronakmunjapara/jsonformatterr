import { useState, useCallback } from "react";
import { ChevronRight, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";

interface TreeViewProps {
  data: unknown;
  search: string;
}

export function TreeView({ data, search }: TreeViewProps) {
  const [expandAll, setExpandAll] = useState(false);
  const [collapseKey, setCollapseKey] = useState(0);

  if (data === undefined) {
    return <div className="flex items-center justify-center h-full text-muted-foreground text-sm">Enter valid JSON to see tree view</div>;
  }

  return (
    <div className="flex flex-col h-full">
      <div className="flex gap-1 px-3 py-1.5 border-b">
        <Button variant="ghost" size="sm" className="h-6 text-[11px]" onClick={() => { setExpandAll(true); setCollapseKey((k) => k + 1); }}>Expand All</Button>
        <Button variant="ghost" size="sm" className="h-6 text-[11px]" onClick={() => { setExpandAll(false); setCollapseKey((k) => k + 1); }}>Collapse All</Button>
      </div>
      <ScrollArea className="flex-1">
        <div className="p-3 font-mono text-sm">
          <TreeNode value={data} depth={0} expandAll={expandAll} collapseKey={collapseKey} search={search} />
        </div>
      </ScrollArea>
    </div>
  );
}

function TreeNode({ label, value, depth, expandAll, collapseKey, search }: {
  label?: string;
  value: unknown;
  depth: number;
  expandAll: boolean;
  collapseKey: number;
  search: string;
}) {
  const [open, setOpen] = useState(expandAll || depth < 2);

  // Reset on expand/collapse all
  useState(() => { setOpen(expandAll || depth < 2); });
  // Use useCallback to react to collapseKey changes
  const toggleFromKey = useCallback(() => {
    setOpen(expandAll);
  }, [expandAll, collapseKey]); // eslint-disable-line react-hooks/exhaustive-deps

  // Reset when collapseKey changes
  useState(() => { toggleFromKey(); });

  const matchesSearch = search.trim()
    ? (label?.toLowerCase().includes(search.toLowerCase()) || String(value).toLowerCase().includes(search.toLowerCase()))
    : false;

  if (value === null) return <Line label={label} highlight={matchesSearch}><span className="json-null">null</span></Line>;
  if (typeof value === "boolean") return <Line label={label} highlight={matchesSearch}><span className="json-boolean">{String(value)}</span></Line>;
  if (typeof value === "number") return <Line label={label} highlight={matchesSearch}><span className="json-number">{value}</span></Line>;
  if (typeof value === "string") return <Line label={label} highlight={matchesSearch}><span className="json-string">"{value}"</span></Line>;

  const isArray = Array.isArray(value);
  const entries = isArray ? (value as unknown[]).map((v, i) => [String(i), v] as const) : Object.entries(value as Record<string, unknown>);
  const bracket = isArray ? ["[", "]"] : ["{", "}"];
  const count = entries.length;

  return (
    <div style={{ paddingLeft: depth > 0 ? 16 : 0 }}>
      <div className={`flex items-center gap-0.5 cursor-pointer hover:bg-muted/50 rounded px-1 -ml-1 ${matchesSearch ? "bg-primary/10" : ""}`} onClick={() => setOpen(!open)}>
        {open ? <ChevronDown className="h-3 w-3 text-muted-foreground flex-shrink-0" /> : <ChevronRight className="h-3 w-3 text-muted-foreground flex-shrink-0" />}
        {label && <span className="json-key">"{label}"</span>}
        {label && <span className="text-muted-foreground mx-0.5">:</span>}
        <span className="json-bracket">{bracket[0]}</span>
        {!open && <span className="text-muted-foreground text-xs ml-1">{count} {count === 1 ? "item" : "items"}</span>}
        {!open && <span className="json-bracket">{bracket[1]}</span>}
      </div>
      {open && (
        <>
          {entries.map(([key, val]) => (
            <TreeNode key={key} label={isArray ? undefined : key} value={val} depth={depth + 1} expandAll={expandAll} collapseKey={collapseKey} search={search} />
          ))}
          <div style={{ paddingLeft: 16 }}><span className="json-bracket">{bracket[1]}</span></div>
        </>
      )}
    </div>
  );
}

function Line({ label, children, highlight }: { label?: string; children: React.ReactNode; highlight: boolean }) {
  return (
    <div className={`flex items-center gap-0.5 py-0.5 px-1 rounded ${highlight ? "bg-primary/10" : ""}`} style={{ paddingLeft: 20 }}>
      {label && <span className="json-key">"{label}"</span>}
      {label && <span className="text-muted-foreground mx-0.5">:</span>}
      {children}
    </div>
  );
}
