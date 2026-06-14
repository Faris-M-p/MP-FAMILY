import { mockMembers } from "@/mock-data/members";
import { Member } from "@/types";

export const getMembers = async () => {
  // FUTURE API CALL
  /*
  return api.get("/member");
  */
  return mockMembers;
};

export const getMemberById = async (id: string) => {
  // FUTURE API CALL
  /*
  return api.get(`/member/${id}`);
  */
  return mockMembers.find((member) => member.id === id) ?? null;
};

export const createMember = async (member: Member) => {
  // FUTURE API CALL
  /*
  return api.post("/member", member);
  */
  return member;
};
