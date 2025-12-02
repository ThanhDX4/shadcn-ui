import { TableCards } from "./_components/table-cards";
import { DataTableDemo } from "./_components/table-manual";

export default function Page() {
  return (
    <div className="flex flex-col gap-4 md:gap-6">
      {/* <OverviewCards />
      <InsightCards />
      <OperationalCards /> */}
      <DataTableDemo />
      <TableCards />
    </div>
  );
}
