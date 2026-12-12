import { AppBar, Toolbar, Button, styled } from "@mui/material";

const StyledToolbar = styled(Toolbar)(({ theme }) => ({
  display: "flex",
  justifyContent: "space-between",
  backgroundColor: theme.palette.primary.main,
}));

const NavBar = () => {
  const handleScrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <AppBar position="absolute">
      <StyledToolbar>
        <Button color="inherit" onClick={() => handleScrollToSection("inicio")}>
          Inicio
        </Button>
        <Button color="inherit" onClick={() => handleScrollToSection("projetos")}>
          Projetos
        </Button>
      </StyledToolbar>
    </AppBar>
  );
};

export default NavBar;