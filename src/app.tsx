import { ThemeProvider, createTheme, CssBaseline } from "@mui/material";
import { RouterProvider } from "react-router-dom";
import { additionalRoutes } from "./routes";


const darkTheme = createTheme({
  palette: {
    mode: "dark",
    primary: { main: "#0b0b0bff" },
    secondary: { main: "#f9f7f7ff" },
    background: { default: "#f7f4f4ff", paper: "#faf8f8ff" },
  },
  typography: {
    fontFamily: "'Poppins', sans-serif",
  },
});

function App() {
  return (
    <ThemeProvider theme={darkTheme}>
      <CssBaseline />
          <RouterProvider router = {additionalRoutes} />
    </ThemeProvider>
  );
}

export default App;
