import { useState } from "react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import { FormattedView } from "./FormattedView";
import { TreeView } from "./TreeView";
import { TableView } from "./TableView";
import { MinifiedView } from "./MinifiedView";
import type { IndentType } from "@/hooks/useJsonEditor";

interface OutputPanelProps {
  input: string;
  parsed: unknown;
  indent: IndentType;
}

function indentString(type: IndentType): string {
  if (type === "tab") return "\t";
  return " ".repeat(Number(type));
}

export function OutputPanel({ input, parsed, indent }: OutputPanelProps) {
  const [search, setSearch] = useState("");

  return (
    <div className="flex flex-col h-full">
      <Tabs defaultValue="formatted" className="flex flex-col h-full">
        <div className="flex items-center gap-2 px-3 py-1.5 border-b bg-muted/50">
          <TabsList className="h-7">
            <TabsTrigger value="formatted" className="text-[11px] h-5 px-2">Formatted</TabsTrigger>
            <TabsTrigger value="tree" className="text-[11px] h-5 px-2">Tree</TabsTrigger>
            <TabsTrigger value="table" className="text-[11px] h-5 px-2">Table</TabsTrigger>
            <TabsTrigger value="minified" className="text-[11px] h-5 px-2">Minified</TabsTrigger>
          </TabsList>
          <div className="flex-1" />
          <div className="relative">
            <Search className="absolute left-2 top-1/2 -translate-y-1/2 h-3 w-3 text-muted-foreground" />
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search…"
              className="h-7 w-40 pl-7 text-xs"
            />
          </div>
        </div>
        <TabsContent value="formatted" className="flex-1 min-h-0 m-0">
          <FormattedView input={input} indent={indentString(indent)} search={search} />
        </TabsContent>
        <TabsContent value="tree" className="flex-1 min-h-0 m-0">
          <TreeView data={parsed} search={search} />
        </TabsContent>
        <TabsContent value="table" className="flex-1 min-h-0 m-0">
          <TableView data={parsed} search={search} />
        </TabsContent>
        <TabsContent value="minified" className="flex-1 min-h-0 m-0">
          <MinifiedView input={input} />
        </TabsContent>
      </Tabs>
    </div>
  );
}
