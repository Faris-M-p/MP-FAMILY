export type Gender = "male" | "female";
export type LivingStatus = "living" | "deceased";
export type RelationshipType = "parent" | "child" | "spouse" | "sibling";

export interface Member {
  id: string;
  fullName: string;
  gender: Gender;
  dob: string;
  birthYear: number;
  email: string;
  phone: string;
  address: string;
  occupation: string;
  biography: string;
  avatar: string;
  livingStatus: LivingStatus;
  generation: number;
  familyId: string;
  createdAt: string;
}

export interface Relationship {
  id: string;
  fromMemberId: string;
  toMemberId: string;
  type: RelationshipType;
  label?: string;
}

export interface TreeNodeData {
  memberId: string;
  generation: number;
  isRoot?: boolean;
  onAction?: (action: MemberAction, memberId: string) => void;
}

export type MemberAction = "add" | "edit" | "delete" | "view";

export interface TreeNode {
  id: string;
  position: { x: number; y: number };
  data: TreeNodeData;
}

export interface DashboardSummary {
  totalMembers: number;
  totalFamilies: number;
  totalGenerations: number;
  livingMembers: number;
  deceasedMembers: number;
  birthdaysThisMonth: number;
  recentAdditions: number;
  memberGrowth: { month: string; value: number }[];
  generationSpread: { label: string; value: number }[];
}

export interface TimelineEvent {
  id: string;
  memberId: string;
  type: "birth" | "marriage" | "death" | "achievement";
  title: string;
  description: string;
  date: string;
}

export interface GalleryItem {
  id: string;
  type: "photo" | "video";
  album: string;
  title: string;
  url: string;
  thumbnail: string;
  createdAt: string;
}

export interface RelationshipResult {
  relation: string;
  path: string[];
}
