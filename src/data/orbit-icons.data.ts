export interface FloatingIconConfig {
  name: string;
  badge: string;
  accent: string;
  xOffset: number;
  yOffset: number;
  jellyFactor: number;
}

// 8 ZIO TECH production stack & compliance nodes distributed across 3 concentric orbits:
// 1st Orbit (Inner, r=450px): 1 Left, 1 Right
// 2nd Orbit (Middle, r=550px): 2 Left, 2 Right
// 3rd Orbit (Outer, r=650px): 1 Left, 1 Right
export const JELLY_ICONS: FloatingIconConfig[] = [
  {
    name: "Node.js",
    badge: "NODE",
    accent: "#4DC9A0",
    xOffset: -450,
    yOffset: 0,
    jellyFactor: 1.2,
  },
  {
    name: "React",
    badge: "REACT",
    accent: "#06B6D4",
    xOffset: 450,
    yOffset: 0,
    jellyFactor: 1.2,
  },
  {
    name: "AWS Cloud",
    badge: "AWS",
    accent: "#5EC2F0",
    xOffset: -476,
    yOffset: -275,
    jellyFactor: 1.05,
  },
  {
    name: "ISO 27001",
    badge: "ISO",
    accent: "#4DC9A0",
    xOffset: -476,
    yOffset: 275,
    jellyFactor: 1.15,
  },
  {
    name: "Docker",
    badge: "DOCKER",
    accent: "#0587CA",
    xOffset: 476,
    yOffset: -275,
    jellyFactor: 1.1,
  },
  {
    name: "MySQL",
    badge: "MYSQL",
    accent: "#06B6D4",
    xOffset: 476,
    yOffset: 275,
    jellyFactor: 1.05,
  },
  {
    name: "API Auth",
    badge: "JWT",
    accent: "#6366F1",
    xOffset: -650,
    yOffset: 0,
    jellyFactor: 1.25,
  },
  {
    name: "24/7 NOC",
    badge: "99.9%",
    accent: "#4DC9A0",
    xOffset: 650,
    yOffset: 0,
    jellyFactor: 1.1,
  },
];
