import Button from "@mui/material/Button"
import { useColorScheme } from "@mui/material/styles"

export function ColorModeToggle() {
  const { mode, setMode } = useColorScheme()

  if (!mode) {
    return null
  }

  const nextMode = mode === "dark" ? "light" : "dark"

  return (
    <Button color="inherit" onClick={() => setMode(nextMode)}>
      {nextMode === "light" ? "Light mode" : "Dark mode"}
    </Button>
  )
}
