"use client";

import { useEffect, useMemo } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useMemberStore } from "@/store/memberStore";
import { Member, MemberAction, RelationshipType } from "@/types";

const formSchema = z.object({
  relationshipType: z.enum(["child", "parent", "spouse", "sibling"]),
  fullName: z.string().min(2),
  gender: z.enum(["male", "female"]),
  dob: z.string(),
  email: z.string().email(),
  phone: z.string().min(8),
  address: z.string().min(2),
  occupation: z.string().min(2),
  biography: z.string().min(5),
});

type FormValues = z.infer<typeof formSchema>;

interface Props {
  open: boolean;
  onOpenChange: (value: boolean) => void;
  mode: MemberAction;
  activeMember: Member | null;
  onSaved: () => void;
}

export function AddMemberModal({ open, onOpenChange, mode, activeMember, onSaved }: Props) {
  const { addMember, updateMember, deleteMember, members } = useMemberStore();
  const isView = mode === "view";
  const isDelete = mode === "delete";
  const isAdd = mode === "add";

  const defaultValues = useMemo<FormValues>(
    () => ({
      relationshipType: "child",
      fullName: activeMember?.fullName ?? "",
      gender: activeMember?.gender ?? "male",
      dob: activeMember?.dob ?? "2000-01-01",
      email: activeMember?.email ?? "",
      phone: activeMember?.phone ?? "",
      address: activeMember?.address ?? "",
      occupation: activeMember?.occupation ?? "",
      biography: activeMember?.biography ?? "",
    }),
    [activeMember]
  );

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues,
  });

  useEffect(() => {
    if (open) {
      form.reset(defaultValues);
    }
  }, [defaultValues, form, open]);

  const saveOnlyMessage = () => {
    onSaved();
    onOpenChange(false);
  };

  const saveMember = (values: FormValues) => {
    if (!isAdd && !activeMember) {
      saveOnlyMessage();
      return;
    }

    if (isDelete) {
      if (activeMember) deleteMember(activeMember.id);
      saveOnlyMessage();
      return;
    }

    const memberPayload: Member = {
      id: activeMember?.id ?? `m-${values.fullName.toLowerCase().replace(/\s+/g, "-")}-${members.length + 1}`,
      fullName: values.fullName,
      gender: values.gender,
      dob: values.dob,
      birthYear: new Date(values.dob).getFullYear(),
      email: values.email,
      phone: values.phone,
      address: values.address,
      occupation: values.occupation,
      biography: values.biography,
      avatar:
        activeMember?.avatar ??
        "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde",
      livingStatus: activeMember?.livingStatus ?? "living",
      generation: activeMember?.generation ?? 4,
      familyId: activeMember?.familyId ?? "f1",
      createdAt: activeMember?.createdAt ?? "2026-01-01",
    };

    if (isAdd) {
      addMember(memberPayload);
    } else {
      updateMember(memberPayload);
    }

    saveOnlyMessage();
  };

  if (isDelete && activeMember) {
    return (
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete Member</DialogTitle>
          </DialogHeader>
          <p className="text-sm text-slate-600">
            Delete <span className="font-semibold">{activeMember.fullName}</span>? This is local mock data only.
          </p>
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button variant="destructive" onClick={() => saveMember(defaultValues)}>
              Confirm Delete
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    );
  }

  const title =
    mode === "add" ? "Add Member" : mode === "edit" ? "Edit Member" : "View Profile";

  const readOnly = isView;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
        </DialogHeader>
        <form className="grid gap-3 md:grid-cols-2" onSubmit={form.handleSubmit(saveMember)}>
          <div className="space-y-1 md:col-span-2">
            <Label>Relationship Type</Label>
            <Select
              defaultValue={defaultValues.relationshipType}
              onValueChange={(value) => form.setValue("relationshipType", value as RelationshipType)}
              disabled={readOnly}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="child">Child</SelectItem>
                <SelectItem value="parent">Parent</SelectItem>
                <SelectItem value="spouse">Spouse</SelectItem>
                <SelectItem value="sibling">Sibling</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-1 md:col-span-2">
            <Label>Full Name</Label>
            <Input {...form.register("fullName")} readOnly={readOnly} />
          </div>
          <div className="space-y-1">
            <Label>Gender</Label>
            <Select
              defaultValue={defaultValues.gender}
              onValueChange={(value) => form.setValue("gender", value as "male" | "female")}
              disabled={readOnly}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="male">Male</SelectItem>
                <SelectItem value="female">Female</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-1">
            <Label>DOB</Label>
            <Input type="date" {...form.register("dob")} readOnly={readOnly} />
          </div>
          <div className="space-y-1">
            <Label>Email</Label>
            <Input {...form.register("email")} readOnly={readOnly} />
          </div>
          <div className="space-y-1">
            <Label>Phone</Label>
            <Input {...form.register("phone")} readOnly={readOnly} />
          </div>
          <div className="space-y-1">
            <Label>Address</Label>
            <Input {...form.register("address")} readOnly={readOnly} />
          </div>
          <div className="space-y-1">
            <Label>Occupation</Label>
            <Input {...form.register("occupation")} readOnly={readOnly} />
          </div>
          <div className="space-y-1 md:col-span-2">
            <Label>Biography</Label>
            <Textarea {...form.register("biography")} readOnly={readOnly} />
          </div>
          <div className="md:col-span-2 flex justify-end gap-2">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              {isView ? "Close" : "Cancel"}
            </Button>
            {!isView ? <Button type="submit">Save Member</Button> : null}
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
