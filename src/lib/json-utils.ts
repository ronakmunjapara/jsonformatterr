export interface ValidationResult {
  valid: boolean;
  error?: { message: string; line: number; column: number };
  parsed?: unknown;
}

export function validateJSON(input: string): ValidationResult {
  if (!input.trim()) return { valid: false, error: { message: "Empty input", line: 0, column: 0 } };
  try {
    const parsed = JSON.parse(input);
    return { valid: true, parsed };
  } catch (e: unknown) {
    const msg = (e as Error).message;
    const posMatch = msg.match(/position\s+(\d+)/i);
    let line = 1, column = 1;
    if (posMatch) {
      const pos = parseInt(posMatch[1], 10);
      const before = input.slice(0, pos);
      line = (before.match(/\n/g) || []).length + 1;
      column = pos - before.lastIndexOf("\n");
    }
    return { valid: false, error: { message: msg, line, column } };
  }
}

export function formatJSON(input: string, indent: string = "  "): string {
  try {
    return JSON.stringify(JSON.parse(input), null, indent);
  } catch {
    return input;
  }
}

export function minifyJSON(input: string): string {
  try {
    return JSON.stringify(JSON.parse(input));
  } catch {
    return input;
  }
}

export function syntaxHighlight(json: string): string {
  return json.replace(
    /("(\\u[\da-fA-F]{4}|\\[^u]|[^\\"])*"(\s*:)?|\b(true|false|null)\b|-?\d+(?:\.\d*)?(?:[eE][+-]?\d+)?)/g,
    (match) => {
      let cls = "json-number";
      if (/^"/.test(match)) {
        cls = /:$/.test(match) ? "json-key" : "json-string";
      } else if (/true|false/.test(match)) {
        cls = "json-boolean";
      } else if (/null/.test(match)) {
        cls = "json-null";
      }
      return `<span class="${cls}">${match}</span>`;
    }
  );
}

export function jsonToCSV(data: unknown): string | null {
  if (!Array.isArray(data) || data.length === 0) return null;
  if (typeof data[0] !== "object" || data[0] === null) return null;
  const headers = [...new Set(data.flatMap((item) => Object.keys(item as Record<string, unknown>)))];
  const rows = data.map((item) => {
    const obj = item as Record<string, unknown>;
    return headers.map((h) => {
      const val = obj[h];
      const str = val === null || val === undefined ? "" : String(val);
      return str.includes(",") || str.includes('"') || str.includes("\n")
        ? `"${str.replace(/"/g, '""')}"`
        : str;
    }).join(",");
  });
  return [headers.join(","), ...rows].join("\n");
}

export function jsonToYAML(data: unknown, indent: number = 0): string {
  const pad = "  ".repeat(indent);
  if (data === null) return "null";
  if (typeof data === "boolean") return String(data);
  if (typeof data === "number") return String(data);
  if (typeof data === "string") {
    if (data.includes("\n") || data.includes(":") || data.includes("#")) return `"${data.replace(/"/g, '\\"')}"`;
    return data;
  }
  if (Array.isArray(data)) {
    if (data.length === 0) return "[]";
    return data.map((item) => {
      const val = jsonToYAML(item, indent + 1);
      if (typeof item === "object" && item !== null) return `${pad}- ${val.trimStart()}`;
      return `${pad}- ${val}`;
    }).join("\n");
  }
  if (typeof data === "object") {
    const entries = Object.entries(data as Record<string, unknown>);
    if (entries.length === 0) return "{}";
    return entries.map(([key, val]) => {
      const v = jsonToYAML(val, indent + 1);
      if (typeof val === "object" && val !== null && !Array.isArray(val)) return `${pad}${key}:\n${v}`;
      if (Array.isArray(val)) return `${pad}${key}:\n${v}`;
      return `${pad}${key}: ${v}`;
    }).join("\n");
  }
  return String(data);
}

export const SAMPLE_SNIPPETS: Record<string, string> = {
  "Simple Object": JSON.stringify({ name: "John Doe", age: 30, email: "john@example.com", active: true }, null, 2),
  "Nested Object": JSON.stringify({
    user: { id: 1, name: "Alice", address: { street: "123 Main St", city: "Springfield", state: "IL", zip: "62701" } },
    orders: [
      { id: 101, product: "Widget", quantity: 3, price: 9.99 },
      { id: 102, product: "Gadget", quantity: 1, price: 24.99 },
    ],
  }, null, 2),
  "Array of Objects": JSON.stringify([
    { id: 1, name: "Alice", role: "Admin", department: "Engineering" },
    { id: 2, name: "Bob", role: "User", department: "Marketing" },
    { id: 3, name: "Charlie", role: "Moderator", department: "Support" },
    { id: 4, name: "Diana", role: "User", department: "Engineering" },
  ], null, 2),
  "API Response": JSON.stringify({
    status: 200, message: "OK",
    data: { users: [{ id: 1, username: "alice", email: "alice@test.com", created_at: "2024-01-15T08:30:00Z" }], pagination: { page: 1, per_page: 25, total: 142 } },
    meta: { request_id: "abc-123-def", response_time_ms: 45 },
  }, null, 2),
  "Complex Types": JSON.stringify({
    string: "Hello, World!",
    number: 42, float: 3.14, negative: -17,
    boolean_true: true, boolean_false: false,
    null_value: null,
    array: [1, "two", 3, null, true],
    nested: { a: { b: { c: { d: "deep" } } } },
    empty_object: {}, empty_array: [],
    unicode: "こんにちは 🌍",
    escaped: "Line 1\nLine 2\tTabbed",
  }, null, 2),
};

export function isArrayOfObjects(data: unknown): data is Record<string, unknown>[] {
  return Array.isArray(data) && data.length > 0 && typeof data[0] === "object" && data[0] !== null && !Array.isArray(data[0]);
}
