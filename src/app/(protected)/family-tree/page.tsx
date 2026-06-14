"use client";

import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { FamilyTreeCanvas } from "@/features/family-tree/family-tree-canvas-v2";
import { AddMemberModal } from "@/features/members/add-member-modal";
import { useMemberStore } from "@/store/memberStore";
import { MemberAction } from "@/types";

export default function FamilyTreePage() {
  const [openModal, setOpenModal] = useState(false);
  const [mode, setMode] = useState<MemberAction>("add");
  const [activeMemberId, setActiveMemberId] = useState<string | null>(null);
  const [savedMessage, setSavedMessage] = useState("");
  const members = useMemberStore((state) => state.members);

  const activeMember = useMemo(
    () => members.find((member) => member.id === activeMemberId) ?? null,
    [activeMemberId, members]
  );

  const openActionModal = (action: MemberAction, memberId: string | null) => {
    setMode(action);
    setActiveMemberId(memberId);
    setOpenModal(true);
  };

  const handleSaved = () => {
    setSavedMessage("Saved successfully");
    setTimeout(() => setSavedMessage(""), 2000);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Family Tree</h1>
          <p className="text-sm text-slate-500">Interactive tree with spouse alignment and branch controls.</p>
        </div>
        <Button onClick={() => openActionModal("add", null)}>Add Member</Button>
      </div>
      {savedMessage ? (
        <div className="rounded-md border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-700">
          {savedMessage}
        </div>
      ) : null}
      <FamilyTreeCanvas onNodeAction={(action, memberId) => openActionModal(action, memberId)} />
      <AddMemberModal
        open={openModal}
        onOpenChange={setOpenModal}
        mode={mode}
        activeMember={activeMember}
        onSaved={handleSaved}
      />
    </div>
  );
}
