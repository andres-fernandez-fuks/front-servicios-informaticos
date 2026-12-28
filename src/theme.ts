import { createTheme } from "@mui/material/styles"

export const theme = createTheme({
  palette: {
    mode: "dark",
    primary: { main: "#7cb3ff" },
    background: {
      default: "#0f1419",
      paper: "#171d25",
    },
    text: {
      primary: "#e7edf4",
      secondary: "#c5d0dc",
    },
    divider: "#2a3441",
  },
  shape: { borderRadius: 8 },
  typography: {
    fontFamily: 'system-ui, "Segoe UI", Roboto, sans-serif',
  },
})
