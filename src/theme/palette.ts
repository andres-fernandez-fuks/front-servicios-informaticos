export type ChartPalette = {
  1: string
  2: string
  3: string
  4: string
}

export type SchemePalette = {
  primary: { main: string; contrastText: string }
  secondary: { main: string; contrastText: string }
  error: { main: string }
  warning: { main: string }
  info: { main: string }
  success: { main: string }
  background: { default: string; paper: string }
  text: { primary: string; secondary: string }
  divider: string
  action: { hover: string }
  chart: ChartPalette
}

export const palettes: Record<"light" | "dark", SchemePalette> = {
  light: {
    primary: { main: "#1f6f5b", contrastText: "#ffffff" },
    secondary: { main: "#b85c38", contrastText: "#ffffff" },
    error: { main: "#b42318" },
    warning: { main: "#b54708" },
    info: { main: "#175cd3" },
    success: { main: "#067647" },
    background: { default: "#f4efe6", paper: "#fffcf7" },
    text: { primary: "#1f1a16", secondary: "#5c534a" },
    divider: "#ddd2c3",
    action: { hover: "#efe6d8" },
    chart: {
      1: "#1f6f5b",
      2: "#b85c38",
      3: "#c4922a",
      4: "#3d5a80",
    },
  },
  dark: {
    primary: { main: "#7dceb8", contrastText: "#10241e" },
    secondary: { main: "#e39a72", contrastText: "#2a160e" },
    error: { main: "#f97066" },
    warning: { main: "#fdb022" },
    info: { main: "#84caff" },
    success: { main: "#75e0a7" },
    background: { default: "#161310", paper: "#211c18" },
    text: { primary: "#f6f0e8", secondary: "#c9bbaa" },
    divider: "#3a322b",
    action: { hover: "#2c261f" },
    chart: {
      1: "#7dceb8",
      2: "#e39a72",
      3: "#e8c36a",
      4: "#9bb7d4",
    },
  },
}
