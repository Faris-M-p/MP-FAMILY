import { TimelineEvent } from "@/types";

export const mockTimelineEvents: TimelineEvent[] = [
  {
    id: "t1",
    memberId: "m1",
    type: "birth",
    title: "Birth of Arun Menon",
    description: "Arun Menon was born in Kochi.",
    date: "1950-02-14",
  },
  {
    id: "t2",
    memberId: "m1",
    type: "marriage",
    title: "Arun and Lakshmi Marriage",
    description: "Traditional ceremony celebrated in Kerala.",
    date: "1974-01-20",
  },
  {
    id: "t3",
    memberId: "m3",
    type: "birth",
    title: "Birth of Rahul Menon",
    description: "First child of Arun and Lakshmi.",
    date: "1978-05-06",
  },
  {
    id: "t4",
    memberId: "m3",
    type: "marriage",
    title: "Rahul and Nisha Marriage",
    description: "Family wedding attended by three generations.",
    date: "2005-12-11",
  },
  {
    id: "t5",
    memberId: "m9",
    type: "achievement",
    title: "Aditya Wins Robotics Award",
    description: "Secured first place in inter-school robotics challenge.",
    date: "2025-09-22",
  },
];
