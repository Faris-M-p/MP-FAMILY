"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { FamilyTreeCanvas } from "@/features/family-tree/family-tree-canvas";
import { AddMemberModal } from "@/features/members/add-member-modal";

export default function FamilyTreePage() {
  const [openModal, setOpenModal] = useState(false);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Family Tree</h1>
          <p className="text-sm text-slate-500">Interactive tree with spouse alignment and branch controls.</p>
        </div>
        <Button onClick={() => setOpenModal(true)}>Add Member</Button>
      </div>
      <FamilyTreeCanvas />
      <AddMemberModal open={openModal} onOpenChange={setOpenModal} />
    </div>
  );
}
