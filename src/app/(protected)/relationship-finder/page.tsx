"use client";

import { useState } from "react";
import { mockMembers } from "@/mock-data/members";
import { findRelationship } from "@/services/relationshipService";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export default function RelationshipFinderPage() {
  const [personA, setPersonA] = useState("m3");
  const [personB, setPersonB] = useState("m11");
  const [result, setResult] = useState<{ relation: string; path: string[] } | null>(null);

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-semibold">Relationship Finder</h1>
        <p className="text-sm text-slate-500">Pick two members and find their relationship path.</p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Finder</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-3 md:grid-cols-3">
          <Select value={personA} onValueChange={setPersonA}>
            <SelectTrigger>
              <SelectValue placeholder="Person A" />
            </SelectTrigger>
            <SelectContent>
              {mockMembers.map((member) => (
                <SelectItem key={member.id} value={member.id}>
                  {member.fullName}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select value={personB} onValueChange={setPersonB}>
            <SelectTrigger>
              <SelectValue placeholder="Person B" />
            </SelectTrigger>
            <SelectContent>
              {mockMembers.map((member) => (
                <SelectItem key={member.id} value={member.id}>
                  {member.fullName}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Button onClick={async () => setResult(await findRelationship(personA, personB))}>Find Relationship</Button>
        </CardContent>
      </Card>
      {result ? (
        <Card>
          <CardContent className="space-y-2">
            <p className="font-medium">Relationship Result: {result.relation}</p>
            <p className="text-sm text-slate-500">Path: {result.path.join(" -> ") || "No path"}</p>
          </CardContent>
        </Card>
      ) : null}
    </div>
  );
}
