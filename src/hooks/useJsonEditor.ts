import { useState, useEffect, useCallback, useRef } from "react";
import { validateJSON, formatJSON, minifyJSON, type ValidationResult } from "@/lib/json-utils";

const STORAGE_KEY = "json-tools-input";

export type IndentType = "2" | "4" | "tab";

function indentString(type: IndentType): string {
  if (type === "tab") return "\t";
  return " ".repeat(Number(type));
}

export function useJsonEditor() {
  const [input, setInput] = useState(() => localStorage.getItem(STORAGE_KEY) || "");
  const [validation, setValidation] = useState<ValidationResult>({ valid: false });
  const [indent, setIndent] = useState<IndentType>("2");
  const debounceRef = useRef<ReturnType<typeof setTimeout>>();

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, input);
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      setValidation(validateJSON(input));
    }, 150);
    return () => { if (debounceRef.current) clearTimeout(debounceRef.current); };
  }, [input]);

  const handleFormat = useCallback(() => {
    const result = formatJSON(input, indentString(indent));
    setInput(result);
  }, [input, indent]);

  const handleMinify = useCallback(() => {
    setInput(minifyJSON(input));
  }, [input]);

  const handlePaste = useCallback((text: string) => {
    try {
      const formatted = JSON.stringify(JSON.parse(text), null, indentString(indent));
      setInput(formatted);
    } catch {
      setInput(text);
    }
  }, [indent]);

  return { input, setInput, validation, indent, setIndent, handleFormat, handleMinify, handlePaste };
}
