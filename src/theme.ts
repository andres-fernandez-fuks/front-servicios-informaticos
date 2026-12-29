import { createTheme } from "@mui/material/styles"
import type {} from "@mui/material/themeCssVarsAugmentation"
import { palettes, type ChartPalette, type SidebarPalette } from "./theme/palette.ts"

declare module "@mui/material/styles" {
  interface Palette {
    chart: ChartPalette
    link: string
    sidebar: SidebarPalette
  }

  interface PaletteOptions {
    chart?: ChartPalette
    link?: string
    sidebar?: SidebarPalette
  }
}

export const theme = createTheme({
  cssVariables: {
    colorSchemeSelector: "data-mui-color-scheme",
  },
  colorSchemes: {
    light: { palette: palettes.light },
    dark: { palette: palettes.dark },
  },
  shape: { borderRadius: 8 },
  typography: {
    fontFamily: 'system-ui, "Segoe UI", Roboto, sans-serif',
  },
  components: {
    MuiButton: {
      variants: [
        {
          props: { variant: "text", color: "primary" },
          style: ({ theme }) => ({
            color: theme.vars?.palette.link ?? theme.palette.link,
          }),
        },
        {
          props: { variant: "outlined", color: "primary" },
          style: ({ theme }) => ({
            color: theme.vars?.palette.link ?? theme.palette.link,
            borderColor: theme.vars?.palette.link ?? theme.palette.link,
          }),
        },
      ],
    },
  },
})
