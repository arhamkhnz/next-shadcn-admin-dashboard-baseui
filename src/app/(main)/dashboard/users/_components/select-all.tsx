import { Subscribe, type Table } from "@tanstack/react-table";

import { Checkbox } from "@/components/ui/checkbox";
import type { DataTableFeatures } from "@/lib/data-table-features";

import type { UserRow } from "./data";

export function SelectAll({ table }: { table: Table<DataTableFeatures, UserRow> }) {
  return (
    <Subscribe source={table.atoms.rowSelection}>
      {() => (
        <Checkbox
          aria-label="Select all users on this page"
          disabled={!table.getRowModel().rows.length}
          checked={table.getIsAllPageRowsSelected()}
          indeterminate={!table.getIsAllPageRowsSelected() && table.getIsSomePageRowsSelected()}
          onCheckedChange={(value) => table.toggleAllPageRowsSelected(value)}
        />
      )}
    </Subscribe>
  );
}
