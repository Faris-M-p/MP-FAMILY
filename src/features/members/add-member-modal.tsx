"use client";

import { useMemo } from "react";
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
import { RelationshipType } from "@/types";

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
}

export function AddMemberModal({ open, onOpenChange }: Props) {
  const { addMember, members } = useMemberStore();
  const defaultValues = useMemo<FormValues>(
    () => ({
      relationshipType: "child",
      fullName: "",
      gender: "male",
      dob: "2000-01-01",
      email: "",
      phone: "",
      address: "",
      occupation: "",
      biography: "",
    }),
    []
  );

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues,
  });

  const saveMember = (values: FormValues) => {
    const normalized = values.fullName.toLowerCase().replace(/\s+/g, "-");
    addMember({
      id: `m-${normalized}-${members.length + 1}`,
      fullName: values.fullName,
      gender: values.gender,
      dob: values.dob,
      birthYear: new Date(values.dob).getFullYear(),
      email: values.email,
      phone: values.phone,
      address: values.address,
      occupation: values.occupation,
      biography: values.biography,
      avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde",
      livingStatus: "living",
      generation: 4,
      familyId: "f1",
      createdAt: "2026-01-01",
    });
    form.reset(defaultValues);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Add Member</DialogTitle>
        </DialogHeader>
        <form className="grid gap-3 md:grid-cols-2" onSubmit={form.handleSubmit(saveMember)}>
          <div className="space-y-1 md:col-span-2">
            <Label>Relationship Type</Label>
            <Select
              defaultValue={defaultValues.relationshipType}
              onValueChange={(value) => form.setValue("relationshipType", value as RelationshipType)}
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
            <Input {...form.register("fullName")} />
          </div>
          <div className="space-y-1">
            <Label>Gender</Label>
            <Select defaultValue={defaultValues.gender} onValueChange={(value) => form.setValue("gender", value as "male" | "female")}>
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
            <Input type="date" {...form.register("dob")} />
          </div>
          <div className="space-y-1">
            <Label>Email</Label>
            <Input {...form.register("email")} />
          </div>
          <div className="space-y-1">
            <Label>Phone</Label>
            <Input {...form.register("phone")} />
          </div>
          <div className="space-y-1">
            <Label>Address</Label>
            <Input {...form.register("address")} />
          </div>
          <div className="space-y-1">
            <Label>Occupation</Label>
            <Input {...form.register("occupation")} />
          </div>
          <div className="space-y-1 md:col-span-2">
            <Label>Biography</Label>
            <Textarea {...form.register("biography")} />
          </div>
          <div className="md:col-span-2 flex justify-end">
            <Button type="submit">Save Member</Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
