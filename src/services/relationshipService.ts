import { mockMembers } from "@/mock-data/members";
import { mockRelationships } from "@/mock-data/relationships";
import { RelationshipResult } from "@/types";

const makeGraph = () => {
  const graph = new Map<string, string[]>();
  for (const member of mockMembers) {
    graph.set(member.id, []);
  }
  for (const edge of mockRelationships) {
    graph.get(edge.fromMemberId)?.push(edge.toMemberId);
    graph.get(edge.toMemberId)?.push(edge.fromMemberId);
  }
  return graph;
};

export const findRelationship = async (
  personA: string,
  personB: string
): Promise<RelationshipResult> => {
  // FUTURE API CALL
  /*
  return api.get(`/relationship?personA=${personA}&personB=${personB}`);
  */
  if (personA === personB) {
    return { relation: "Same person", path: [personA] };
  }

  const graph = makeGraph();
  const queue: string[][] = [[personA]];
  const visited = new Set<string>([personA]);

  while (queue.length) {
    const currentPath = queue.shift()!;
    const node = currentPath[currentPath.length - 1];
    const neighbors = graph.get(node) ?? [];

    for (const next of neighbors) {
      if (visited.has(next)) continue;
      const newPath = [...currentPath, next];
      if (next === personB) {
        const names = newPath.map(
          (id) => mockMembers.find((m) => m.id === id)?.fullName ?? id
        );
        return { relation: `Connected (${newPath.length - 1} links)`, path: names };
      }
      visited.add(next);
      queue.push(newPath);
    }
  }

  return { relation: "No direct relationship found", path: [] };
};
