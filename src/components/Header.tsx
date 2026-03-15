import { Moon, Sun, Braces } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { SAMPLE_SNIPPETS } from "@/lib/json-utils";
import type { IndentType } from "@/hooks/useJsonEditor";

interface HeaderProps {
  dark: boolean;
  onToggleTheme: () => void;
  indent: IndentType;
  onIndentChange: (v: IndentType) => void;
  onLoadSample: (json: string) => void;
}

export function Header({ dark, onToggleTheme, indent, onIndentChange, onLoadSample }: HeaderProps) {
  return (
    <header className="flex items-center justify-between px-4 py-2 border-b bg-card">
      <div className="flex items-center gap-2">
        <Braces className="h-6 w-6 text-primary" />
        <h1 className="text-lg font-bold tracking-tight">JSON Tools</h1>
      </div>
      <div className="flex items-center gap-2">
        <Select onValueChange={(v) => onLoadSample(SAMPLE_SNIPPETS[v]!)}>
          <SelectTrigger className="w-[160px] h-8 text-xs">
            <SelectValue placeholder="Load sample…" />
          </SelectTrigger>
          <SelectContent>
            {Object.keys(SAMPLE_SNIPPETS).map((k) => (
              <SelectItem key={k} value={k} className="text-xs">{k}</SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select value={indent} onValueChange={(v) => onIndentChange(v as IndentType)}>
          <SelectTrigger className="w-[110px] h-8 text-xs">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="2">2 Spaces</SelectItem>
            <SelectItem value="4">4 Spaces</SelectItem>
            <SelectItem value="tab">Tabs</SelectItem>
          </SelectContent>
        </Select>
        <Button variant="ghost" size="icon" className="h-8 w-8" onClick={onToggleTheme}>
          {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
        </Button>
      </div>
    </header>
  );
}
