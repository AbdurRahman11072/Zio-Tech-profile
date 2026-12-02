import { LEADERSHIP_TEAM, STUDIO_TEAM_MEMBERS } from "@/data/career.data";
import { FounderMember, CareerTeamMember } from "@/types/career.types";

export interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  picture?: string;
  department?: { id: string; name: string };
  designation?: { id: string; title: string };
  order?: number;
  isPreview?: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export const getLocalTeamPhoto = (name?: string, fallbackIdx = 0): string => {
  if (!name) return "/zio/isar-uddin.png";
  const clean = name.toLowerCase().trim();
  if (clean.includes("isar") || clean.includes("ceo")) return "/zio/isar-uddin.png";
  if (clean.includes("sourav")) return "/zio/sourav-podder.jpeg";
  if (clean.includes("shakil") || clean.includes("shakidul")) return "/zio/shakil.jpg";
  const defaultList = [
    "/zio/isar-uddin.png",
    "/zio/sourav-podder.jpeg",
    "/zio/shakil.jpg",
  ];
  return defaultList[fallbackIdx % defaultList.length];
};

export const userService = {
  getAllUsers: async (): Promise<User[]> => {
    return [];
  },

  getCareerMembersWithFallback: async (): Promise<{
    leadership: FounderMember[];
    team: CareerTeamMember[];
  }> => {
    return {
      leadership: LEADERSHIP_TEAM,
      team: STUDIO_TEAM_MEMBERS,
    };
  },

  getUserById: async (): Promise<User | null> => {
    return null;
  },
};
