import { useMemo } from "react";
import { ScrollArea } from "@/components/ui/scroll-area";

interface MinifiedViewProps {
  input: string;
}

export function MinifiedView({ input }: MinifiedViewProps) {
  const minified = useMemo(() => {
    try { return JSON.stringify(JSON.parse(input)); } catch { return ""; }
  }, [input]);

  if (!minified) {
    return <div className="flex items-center justify-center h-full text-muted-foreground text-sm">Enter valid JSON to see minified output</div>;
  }

  return (
    <ScrollArea className="h-full">
      <pre className="p-4 text-sm font-mono break-all whitespace-pre-wrap">{minified}</pre>
    </ScrollArea>
  );
}
