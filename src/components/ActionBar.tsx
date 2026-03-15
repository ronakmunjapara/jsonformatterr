import { Copy, Download, Wand2, Minimize2, FileDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { toast } from "sonner";
import { jsonToCSV, jsonToYAML } from "@/lib/json-utils";

interface ActionBarProps {
  input: string;
  parsed: unknown;
  valid: boolean;
  onFormat: () => void;
  onMinify: () => void;
}

export function ActionBar({ input, parsed, valid, onFormat, onMinify }: ActionBarProps) {
  const copy = () => {
    navigator.clipboard.writeText(input);
    toast.success("Copied to clipboard");
  };

  const download = () => {
    const blob = new Blob([input], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "data.json";
    a.click();
    URL.revokeObjectURL(url);
    toast.success("Downloaded data.json");
  };

  const convertCSV = () => {
    const csv = jsonToCSV(parsed);
    if (!csv) { toast.error("CSV requires an array of objects"); return; }
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = "data.csv"; a.click();
    URL.revokeObjectURL(url);
    toast.success("Downloaded data.csv");
  };

  const convertYAML = () => {
    const yaml = jsonToYAML(parsed);
    const blob = new Blob([yaml], { type: "text/yaml" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = "data.yaml"; a.click();
    URL.revokeObjectURL(url);
    toast.success("Downloaded data.yaml");
  };

  return (
    <div className="flex items-center gap-1 px-3 py-1.5 border-t bg-muted/30 flex-wrap">
      <Button variant="secondary" size="sm" className="h-7 text-xs gap-1" onClick={onFormat} disabled={!valid}>
        <Wand2 className="h-3 w-3" /> Format
      </Button>
      <Button variant="secondary" size="sm" className="h-7 text-xs gap-1" onClick={onMinify} disabled={!valid}>
        <Minimize2 className="h-3 w-3" /> Minify
      </Button>
      <Button variant="secondary" size="sm" className="h-7 text-xs gap-1" onClick={copy} disabled={!input.trim()}>
        <Copy className="h-3 w-3" /> Copy
      </Button>
      <Button variant="secondary" size="sm" className="h-7 text-xs gap-1" onClick={download} disabled={!valid}>
        <Download className="h-3 w-3" /> Download
      </Button>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="secondary" size="sm" className="h-7 text-xs gap-1" disabled={!valid}>
            <FileDown className="h-3 w-3" /> Convert
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuItem onClick={convertCSV}>JSON → CSV</DropdownMenuItem>
          <DropdownMenuItem onClick={convertYAML}>JSON → YAML</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}
