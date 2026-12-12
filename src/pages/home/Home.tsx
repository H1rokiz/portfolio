import { Box } from "@mui/material";
import Navbar from "../../components/NavBar/Navbar";
import Inicio from "./sections/menu/Inicio";
import Projetos from "./sections/menu/projetos/projetoss";

const Home = () => {
  return (
    <>
      <Navbar />
      <Box id="inicio">
        <Inicio />
      </Box>
      <Projetos />
    </>
  );
};

export default Home;