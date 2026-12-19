import { type Row, Subscribe } from "@tanstack/react-table";

import { Checkbox } from "@/components/ui/checkbox";
import type { DataTableFeatures } from "@/lib/data-table-features";

import type { UserRow } from "./data";

export function SelectRow({ row, className }: { row: Row<DataTableFeatures, UserRow>; className?: string }) {
  return (
    <Subscribe source={row.table.atoms.rowSelection} selector={(selection) => Boolean(selection?.[row.id])}>
      {(checked) => (
        <Checkbox
          className={className}
          aria-label={`Select ${row.original.name}`}
          checked={checked}
          onCheckedChange={(value) => row.toggleSelected(value)}
        />
      )}
    </Subscribe>
  );
}
