"use client";

import { UserItem } from "@/app/(website)/services/_components/service-data-type";
import { create } from "zustand";

interface TeamState {
  team: UserItem[];
  addMember: (member: UserItem) => void;
  removeMember: (_id: string) => void;
  clearTeam: () => void;
  removeMultipleMembers?: (ids: string[]) => void;
}

export const useTeamStore = create<TeamState>((set) => ({
  team: [],
  
  addMember: (member: UserItem) =>
    set((state) => {
      if (state.team.find((m) => m._id === member._id)) return state;
      const newTeam = [...state.team, member].slice(-10); // max 10 members
      localStorage.setItem("myTeam", JSON.stringify(newTeam));
      return { team: newTeam };
    }),
  
  removeMember: (_id: string) =>
    set((state) => {
      const newTeam = state.team.filter((m) => m._id !== _id);
      localStorage.setItem("myTeam", JSON.stringify(newTeam));
      return { team: newTeam };
    }),

  clearTeam: () => {
    localStorage.removeItem("myTeam");
    return { team: [] };
  },
  removeMultipleMembers: (ids: string[]) => {
    set((state) => ({
      team: state.team.filter((member) => !ids.includes(member._id)),
    }));
  },
}));

// Populate initial team from localStorage on client only to avoid
// server/client hydration mismatches (server renders []). This runs
// immediately on the client once this module is evaluated in the browser.
if (typeof window !== "undefined") {
  try {
    const saved = JSON.parse(localStorage.getItem("myTeam") || "[]");
    if (Array.isArray(saved) && saved.length > 0) {
      useTeamStore.setState({ team: saved });
    }
  } catch (e) {
    // ignore malformed data
  }
}
