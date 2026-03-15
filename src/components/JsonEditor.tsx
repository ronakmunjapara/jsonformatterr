import { useCallback, useRef, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, XCircle, Upload } from "lucide-react";
import type { ValidationResult } from "@/lib/json-utils";

interface JsonEditorProps {
  value: string;
  onChange: (v: string) => void;
  onPaste: (text: string) => void;
  validation: ValidationResult;
}

export function JsonEditor({ value, onChange, onPaste, validation }: JsonEditorProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const [dragging, setDragging] = useState(false);
  const lines = value.split("\n");

  const handlePaste = useCallback((e: React.ClipboardEvent) => {
    e.preventDefault();
    const text = e.clipboardData.getData("text");
    onPaste(text);
  }, [onPaste]);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file && file.name.endsWith(".json")) {
      const reader = new FileReader();
      reader.onload = (ev) => {
        const text = ev.target?.result as string;
        onPaste(text);
      };
      reader.readAsText(file);
    }
  }, [onPaste]);

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between px-3 py-1.5 border-b bg-muted/50">
        <span className="text-xs font-medium text-muted-foreground">Input</span>
        <div className="flex items-center gap-1.5">
          {value.trim() ? (
            validation.valid ? (
              <Badge variant="outline" className="text-[10px] gap-1 border-success text-success bg-success/10">
                <CheckCircle className="h-3 w-3" /> Valid JSON
              </Badge>
            ) : (
              <Badge variant="outline" className="text-[10px] gap-1 border-destructive text-destructive bg-destructive/10">
                <XCircle className="h-3 w-3" /> Invalid
              </Badge>
            )
          ) : null}
        </div>
      </div>

      {validation.error && !validation.valid && value.trim() && (
        <div className="px-3 py-1.5 text-[11px] bg-destructive/10 text-destructive border-b">
          Line {validation.error.line}, Col {validation.error.column}: {validation.error.message}
        </div>
      )}

      <div
        className="flex flex-1 min-h-0 relative"
        onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
        onDragLeave={() => setDragging(false)}
        onDrop={handleDrop}
      >
        {dragging && (
          <div className="absolute inset-0 z-10 flex items-center justify-center bg-primary/10 border-2 border-dashed border-primary rounded-md">
            <div className="flex flex-col items-center gap-2 text-primary">
              <Upload className="h-8 w-8" />
              <span className="text-sm font-medium">Drop .json file here</span>
            </div>
          </div>
        )}

        {/* Line numbers */}
        <div className="flex-shrink-0 py-3 px-2 text-right select-none bg-muted/30 border-r overflow-hidden">
          {lines.map((_, i) => (
            <div key={i} className="text-[11px] leading-5 text-muted-foreground/50 font-mono">{i + 1}</div>
          ))}
        </div>

        <textarea
          ref={textareaRef}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onPaste={handlePaste}
          className="flex-1 min-h-0 resize-none bg-transparent p-3 text-sm leading-5 font-mono outline-none overflow-auto"
          placeholder="Paste or type JSON here..."
          spellCheck={false}
        />
      </div>
    </div>
  );
}
