"use client";

import { memo } from "react";
import Image from "next/image";
import { Handle, Position, NodeProps } from "@xyflow/react";
import { MoreHorizontal } from "lucide-react";
import { mockMembers } from "@/mock-data/members";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { TreeNodeData } from "@/types";
import { Button } from "@/components/ui/button";

const getGenderBadge = (gender: "male" | "female") => (gender === "male" ? "default" : "pink");

function FamilyNodeComponent({ data }: NodeProps<{ data: TreeNodeData }>) {
  const member = mockMembers.find((item) => item.id === data.data.memberId);
  if (!member) return null;

  return (
    <div className="w-52 rounded-xl border border-slate-200 bg-white p-3 shadow-md">
      <Handle type="target" position={Position.Top} />
      <div className="flex items-start justify-between">
        <div className="flex gap-2">
          <Image
            src={`${member.avatar}?auto=format&fit=crop&w=120&q=80`}
            alt={member.fullName}
            width={42}
            height={42}
            className="h-10 w-10 rounded-full object-cover"
          />
          <div>
            <p className="font-semibold text-slate-900">{member.fullName}</p>
            <p className="text-xs text-slate-500">{member.birthYear}</p>
          </div>
        </div>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="h-8 w-8">
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem>Add Member</DropdownMenuItem>
            <DropdownMenuItem>Edit Member</DropdownMenuItem>
            <DropdownMenuItem>Delete Member</DropdownMenuItem>
            <DropdownMenuItem>View Profile</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
      <div className="mt-3 flex flex-wrap gap-1">
        <Badge variant={data.data.isRoot ? "gold" : getGenderBadge(member.gender)}>
          {data.data.isRoot ? "Root" : member.gender}
        </Badge>
        <Badge variant={member.livingStatus === "living" ? "success" : "secondary"}>
          {member.livingStatus}
        </Badge>
        <Badge variant="secondary">Gen {member.generation}</Badge>
      </div>
      <Handle type="source" position={Position.Bottom} />
    </div>
  );
}

export const FamilyNode = memo(FamilyNodeComponent);
