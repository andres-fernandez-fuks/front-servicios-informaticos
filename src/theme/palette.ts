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
    primary: { main: "#3f51b5", contrastText: "#ffffff" },
    secondary: { main: "#5c6bc0", contrastText: "#ffffff" },
    error: { main: "#d32f2f" },
    warning: { main: "#ed6c02" },
    info: { main: "#0288d1" },
    success: { main: "#2e7d32" },
    background: { default: "#f4f6f8", paper: "#ffffff" },
    text: { primary: "#1f2937", secondary: "#4b5563" },
    divider: "#e5e7eb",
    action: { hover: "#eef1f6" },
    chart: {
      1: "#5c6bc0",
      2: "#42a5f5",
      3: "#26a69a",
      4: "#90caf9",
    },
  },
  dark: {
    primary: { main: "#90caf9", contrastText: "#0b1b2b" },
    secondary: { main: "#9fa8da", contrastText: "#12162b" },
    error: { main: "#f97066" },
    warning: { main: "#fdb022" },
    info: { main: "#84caff" },
    success: { main: "#75e0a7" },
    background: { default: "#0f172a", paper: "#1e293b" },
    text: { primary: "#f8fafc", secondary: "#cbd5e1" },
    divider: "#334155",
    action: { hover: "#243044" },
    chart: {
      1: "#90caf9",
      2: "#80cbc4",
      3: "#9fa8da",
      4: "#64b5f6",
    },
  },
}
