import { useMemo, useState } from "react";
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from "@/components/ui/table";
import { ScrollArea } from "@/components/ui/scroll-area";
import { ArrowUpDown } from "lucide-react";
import { isArrayOfObjects } from "@/lib/json-utils";

interface TableViewProps {
  data: unknown;
  search: string;
}

export function TableView({ data, search }: TableViewProps) {
  const [sortCol, setSortCol] = useState<string | null>(null);
  const [sortAsc, setSortAsc] = useState(true);

  const { headers, rows } = useMemo(() => {
    if (!isArrayOfObjects(data)) return { headers: [], rows: [] };
    const headers = [...new Set(data.flatMap((obj) => Object.keys(obj)))];
    let rows = data.map((obj) => headers.map((h) => obj[h]));
    if (sortCol) {
      const idx = headers.indexOf(sortCol);
      if (idx >= 0) {
        rows = [...rows].sort((a, b) => {
          const av = String(a[idx] ?? ""), bv = String(b[idx] ?? "");
          return sortAsc ? av.localeCompare(bv) : bv.localeCompare(av);
        });
      }
    }
    return { headers, rows };
  }, [data, sortCol, sortAsc]);

  if (headers.length === 0) {
    return <div className="flex items-center justify-center h-full text-muted-foreground text-sm">Table view requires an array of objects</div>;
  }

  const handleSort = (col: string) => {
    if (sortCol === col) setSortAsc(!sortAsc);
    else { setSortCol(col); setSortAsc(true); }
  };

  const lowerSearch = search.toLowerCase();

  return (
    <ScrollArea className="h-full">
      <Table>
        <TableHeader>
          <TableRow>
            {headers.map((h) => (
              <TableHead key={h} className="cursor-pointer select-none whitespace-nowrap" onClick={() => handleSort(h)}>
                <span className="flex items-center gap-1">
                  {h} <ArrowUpDown className="h-3 w-3 text-muted-foreground" />
                </span>
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map((row, i) => (
            <TableRow key={i}>
              {row.map((cell, j) => {
                const str = cell === null ? "null" : cell === undefined ? "" : typeof cell === "object" ? JSON.stringify(cell) : String(cell);
                const matches = lowerSearch && str.toLowerCase().includes(lowerSearch);
                return (
                  <TableCell key={j} className={`font-mono text-xs whitespace-nowrap ${matches ? "bg-primary/10" : ""}`}>
                    {str}
                  </TableCell>
                );
              })}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </ScrollArea>
  );
}
