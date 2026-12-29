import { createTheme } from "@mui/material/styles"
import type {} from "@mui/material/themeCssVarsAugmentation"
import { palettes, type ChartPalette } from "./theme/palette.ts"

declare module "@mui/material/styles" {
  interface Palette {
    chart: ChartPalette
  }

  interface PaletteOptions {
    chart?: ChartPalette
  }
}

export const theme = createTheme({
  cssVariables: {
    colorSchemeSelector: "data",
  },
  colorSchemes: {
    light: { palette: palettes.light },
    dark: { palette: palettes.dark },
  },
  shape: { borderRadius: 8 },
  typography: {
    fontFamily: 'system-ui, "Segoe UI", Roboto, sans-serif',
  },
})
