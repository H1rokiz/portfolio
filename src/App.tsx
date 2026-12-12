import { ThemeProvider } from "@mui/material";
import theme from "./theme";
import Home from "./pages/home/Home";

const App = () => {
  return (
    <ThemeProvider theme={theme}>
      <Home />
    </ThemeProvider>
  );
};

export default App;