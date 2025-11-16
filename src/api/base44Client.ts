// src/api/base44Client.ts
type User = {
  id: string;
  name: string;
  username?: string;
  avatarUrl?: string;
};

type Challenge = {
  id: string;
  title: string;
  badge: string;
  daysLeft: number;
};

const delay = (ms: number) => new Promise(res => setTimeout(res, ms));

export const base44 = {
  auth: {
    async me(): Promise<User> {
      await delay(400);
      return {
        id: "user_001",
        name: "Lennox",
        username: "motion_runner",
        avatarUrl: "https://i.pravatar.cc/80?img=3",
      };
    },
    redirectToLogin(returnTo: string = "/") {
      console.log("[mock] redirectToLogin called →", returnTo);
    },
  },

  challenges: {
    async listActive(): Promise<Challenge[]> {
      await delay(300);
      return [
        { id: "c1", title: "5K Streak Week", badge: "🔥", daysLeft: 3 },
        { id: "c2", title: "Sunset Run Club", badge: "🌅", daysLeft: 7 },
        { id: "c3", title: "Harbour Loops", badge: "⚓️", daysLeft: 10 },
      ];
    },
  },
};