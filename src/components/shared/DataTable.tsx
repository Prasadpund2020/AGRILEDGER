import type { ReactNode } from "react";

export interface Column<Row> {
  key: string;
  header: string;
  /** Right-align numeric columns. */
  align?: "left" | "right";
  /** Hide the column below this breakpoint. */
  hideBelow?: "sm" | "md" | "lg";
  render: (row: Row) => ReactNode;
}

const hiddenClasses = {
  sm: "hidden sm:table-cell",
  md: "hidden md:table-cell",
  lg: "hidden lg:table-cell",
} as const;

interface DataTableProps<Row> {
  columns: Column<Row>[];
  rows: Row[];
  rowKey: (row: Row) => string;
  caption: string;
}

/**
 * Generic, typed table with responsive column hiding.
 * Wrap in an overflow container on very narrow screens automatically.
 */
export function DataTable<Row>({ columns, rows, rowKey, caption }: DataTableProps<Row>) {
  return (
    <div className="overflow-x-auto rounded-2xl border border-border bg-card">
      <table className="w-full min-w-[560px] text-sm">
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr className="border-b border-border text-left text-xs uppercase tracking-wide text-muted-foreground">
            {columns.map((column) => (
              <th
                key={column.key}
                scope="col"
                className={`px-4 py-3 font-semibold sm:px-5 ${column.align === "right" ? "text-right" : ""} ${column.hideBelow ? hiddenClasses[column.hideBelow] : ""}`}
              >
                {column.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {rows.map((row) => (
            <tr key={rowKey(row)} className="transition-colors hover:bg-muted/40">
              {columns.map((column) => (
                <td
                  key={column.key}
                  className={`px-4 py-3.5 sm:px-5 ${column.align === "right" ? "text-right" : ""} ${column.hideBelow ? hiddenClasses[column.hideBelow] : ""}`}
                >
                  {column.render(row)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
