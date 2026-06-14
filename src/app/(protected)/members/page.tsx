import { MemberTable } from "@/features/members/member-table";

export default function MembersPage() {
  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-semibold">Members</h1>
        <p className="text-sm text-slate-500">Search, sort, filter and paginate family members.</p>
      </div>
      <MemberTable />
    </div>
  );
}
