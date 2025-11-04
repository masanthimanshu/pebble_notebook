import { createTheme, responsiveFontSizes } from "@mui/material";

export var Theme = createTheme({
  typography: { fontFamily: "Open Sans" },
  palette: { primary: { main: "#000000" } },
  components: {
    MuiIconButton: { styleOverrides: { root: { fontSize: "1rem" } } },
    MuiButton: {
      styleOverrides: {
        root: {
          boxShadow: 0,
          borderRadius: 100,
          fontWeight: "bold",
          padding: "0.5rem 2rem",
        },
      },
    },
  },
});

Theme = responsiveFontSizes(Theme);
