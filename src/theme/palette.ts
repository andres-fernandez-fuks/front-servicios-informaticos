export type ChartPalette = {
  1: string
  2: string
  3: string
  4: string
}

export type SidebarPalette = {
  background: string
  text: string
  hover: string
  activeBackground: string
  activeText: string
  brand: string
  brandBackground: string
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
  link: string
  chart: ChartPalette
  sidebar: SidebarPalette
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
    link: "#3f51b5",
    chart: {
      1: "#5c6bc0",
      2: "#42a5f5",
      3: "#26a69a",
      4: "#90caf9",
    },
    sidebar: {
      background: "#ffffff",
      text: "#4b5563",
      hover: "#eef1f6",
      activeBackground: "#eef1f6",
      activeText: "#3f51b5",
      brand: "#3f51b5",
      brandBackground: "#ffffff",
    },
  },
  dark: {
    primary: { main: "#1a73e8", contrastText: "#ffffff" },
    secondary: { main: "#ea6ad6", contrastText: "#1e1e2f" },
    error: { main: "#fd5d93" },
    warning: { main: "#ff8d72" },
    info: { main: "#64b5f6" },
    success: { main: "#00f2c3" },
    background: { default: "#1e1e2f", paper: "#27293d" },
    text: { primary: "#ffffff", secondary: "#c5c5d2" },
    divider: "#3a3d52",
    action: { hover: "#32344a" },
    link: "#64b5f6",
    chart: {
      1: "#42a5f5",
      2: "#ea6ad6",
      3: "#00f2c3",
      4: "#ff8d72",
    },
    sidebar: {
      background: "#1565c0",
      text: "#ffffff",
      hover: "#1254b0",
      activeBackground: "#114a9e",
      activeText: "#ffffff",
      brand: "#ffffff",
      brandBackground: "#114a9e",
    },
  },
}
