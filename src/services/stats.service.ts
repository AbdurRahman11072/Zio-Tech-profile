export interface StatsData {
  globalClients: number;
  activeTeams: number;
  sectorsServed: number;
  uptimeSla: string;
}

export const DEFAULT_ABOUT_STATS: StatsData = {
  globalClients: 50,
  activeTeams: 40,
  sectorsServed: 13,
  uptimeSla: "99.9%",
};

export const statsService = {
  getAboutStats: async (): Promise<StatsData> => {
    return DEFAULT_ABOUT_STATS;
  },

  getStats: async (): Promise<StatsData> => {
    return DEFAULT_ABOUT_STATS;
  },
};

export default statsService;
