"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowUpDown, Search } from "lucide-react";
import { useMemberStore } from "@/store/memberStore";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

const PAGE_SIZE = 6;

export function MemberTable() {
  const { members } = useMemberStore();
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState<"fullName" | "birthYear">("fullName");
  const [genderFilter, setGenderFilter] = useState<"all" | "male" | "female">("all");
  const [page, setPage] = useState(1);

  const processed = useMemo(() => {
    return members
      .filter((m) =>
        m.fullName.toLowerCase().includes(search.toLowerCase()) &&
        (genderFilter === "all" ? true : m.gender === genderFilter)
      )
      .sort((a, b) => (sortBy === "fullName" ? a.fullName.localeCompare(b.fullName) : b.birthYear - a.birthYear));
  }, [members, search, sortBy, genderFilter]);

  const pageCount = Math.ceil(processed.length / PAGE_SIZE) || 1;
  const paginated = processed.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        <div className="relative min-w-56 flex-1">
          <Search className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
          <Input
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            className="pl-9"
            placeholder="Search members"
          />
        </div>
        <Button variant="outline" onClick={() => setSortBy((s) => (s === "fullName" ? "birthYear" : "fullName"))}>
          <ArrowUpDown className="mr-2 h-4 w-4" />
          Sort: {sortBy === "fullName" ? "Name" : "Birth Year"}
        </Button>
        <Button variant={genderFilter === "all" ? "default" : "outline"} onClick={() => setGenderFilter("all")}>
          All
        </Button>
        <Button variant={genderFilter === "male" ? "default" : "outline"} onClick={() => setGenderFilter("male")}>
          Male
        </Button>
        <Button variant={genderFilter === "female" ? "default" : "outline"} onClick={() => setGenderFilter("female")}>
          Female
        </Button>
      </div>

      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Name</TableHead>
            <TableHead>Gender</TableHead>
            <TableHead>Birth Year</TableHead>
            <TableHead>Generation</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Profile</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {paginated.map((member) => (
            <TableRow key={member.id}>
              <TableCell>{member.fullName}</TableCell>
              <TableCell className="capitalize">{member.gender}</TableCell>
              <TableCell>{member.birthYear}</TableCell>
              <TableCell>Gen {member.generation}</TableCell>
              <TableCell>
                <Badge variant={member.livingStatus === "living" ? "success" : "secondary"}>
                  {member.livingStatus}
                </Badge>
              </TableCell>
              <TableCell>
                <Button asChild variant="outline" size="sm">
                  <Link href={`/member/${member.id}`}>Open</Link>
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      <div className="flex items-center justify-end gap-2">
        <Button variant="outline" size="sm" disabled={page === 1} onClick={() => setPage((p) => p - 1)}>
          Prev
        </Button>
        <span className="text-sm text-slate-500">
          Page {page} / {pageCount}
        </span>
        <Button variant="outline" size="sm" disabled={page === pageCount} onClick={() => setPage((p) => p + 1)}>
          Next
        </Button>
      </div>
    </div>
  );
}
