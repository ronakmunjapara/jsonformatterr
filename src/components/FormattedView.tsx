import { useMemo } from "react";
import { syntaxHighlight } from "@/lib/json-utils";
import { ScrollArea } from "@/components/ui/scroll-area";

interface FormattedViewProps {
  input: string;
  indent: string;
  search: string;
}

export function FormattedView({ input, indent, search }: FormattedViewProps) {
  const formatted = useMemo(() => {
    try {
      return JSON.stringify(JSON.parse(input), null, indent);
    } catch {
      return "";
    }
  }, [input, indent]);

  const highlighted = useMemo(() => {
    let html = syntaxHighlight(formatted);
    if (search.trim()) {
      const escaped = search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      html = html.replace(new RegExp(`(${escaped})(?![^<]*>)`, "gi"), '<mark class="search-highlight">$1</mark>');
    }
    return html;
  }, [formatted, search]);

  if (!formatted) {
    return <div className="flex items-center justify-center h-full text-muted-foreground text-sm">Enter valid JSON to see formatted output</div>;
  }

  return (
    <ScrollArea className="h-full">
      <pre className="p-4 text-sm leading-6 font-mono whitespace-pre overflow-x-auto" dangerouslySetInnerHTML={{ __html: highlighted }} />
    </ScrollArea>
  );
}
