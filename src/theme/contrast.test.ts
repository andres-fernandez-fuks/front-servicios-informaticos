import { expect, test } from "vitest"
import { palettes } from "./palette.ts"

function channel(value: number) {
  const scaled = value / 255
  return scaled <= 0.03928 ? scaled / 12.92 : ((scaled + 0.055) / 1.055) ** 2.4
}

function luminance(hex: string) {
  const value = hex.replace("#", "")
  const red = Number.parseInt(value.slice(0, 2), 16)
  const green = Number.parseInt(value.slice(2, 4), 16)
  const blue = Number.parseInt(value.slice(4, 6), 16)
  return 0.2126 * channel(red) + 0.7152 * channel(green) + 0.0722 * channel(blue)
}

function contrastRatio(foreground: string, background: string) {
  const lighter = Math.max(luminance(foreground), luminance(background))
  const darker = Math.min(luminance(foreground), luminance(background))
  return (lighter + 0.05) / (darker + 0.05)
}

test.each(["light", "dark"] as const)(
  "%s text stays readable on background and paper",
  (scheme) => {
    const palette = palettes[scheme]

    expect(contrastRatio(palette.text.primary, palette.background.default)).toBeGreaterThanOrEqual(
      4.5,
    )
    expect(contrastRatio(palette.text.primary, palette.background.paper)).toBeGreaterThanOrEqual(
      4.5,
    )
    expect(
      contrastRatio(palette.text.secondary, palette.background.default),
    ).toBeGreaterThanOrEqual(4.5)
    expect(contrastRatio(palette.text.secondary, palette.background.paper)).toBeGreaterThanOrEqual(
      4.5,
    )
    expect(
      contrastRatio(palette.primary.contrastText, palette.primary.main),
    ).toBeGreaterThanOrEqual(4.5)
    expect(contrastRatio(palette.link, palette.background.default)).toBeGreaterThanOrEqual(4.5)
    expect(contrastRatio(palette.link, palette.background.paper)).toBeGreaterThanOrEqual(4.5)
    expect(contrastRatio(palette.sidebar.text, palette.sidebar.background)).toBeGreaterThanOrEqual(
      4.5,
    )
    expect(
      contrastRatio(palette.sidebar.activeText, palette.sidebar.activeBackground),
    ).toBeGreaterThanOrEqual(4.5)
    expect(
      contrastRatio(palette.sidebar.brand, palette.sidebar.brandBackground),
    ).toBeGreaterThanOrEqual(4.5)
  },
)
