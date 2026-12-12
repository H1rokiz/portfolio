import { Button, Container, Grid, styled, Typography, Box } from "@mui/material";
import Avatar from "../../../../assets/imagens/image.png";
import EmailIcon from "@mui/icons-material/Email";
import { AnimatedBackground } from "../../../../components/AnimatedBackgroudn/AnimatedBackgroun";


const Inicio = () => {
  const StyledInicio = styled("div")(({theme}) => ({
    backgroundColor: theme.palette.primary.main,
    height: "100vh",
    alignItems: "center",
    display: "flex",
}));

  const StyledImg = styled("img")(({ theme }) => ({
   width: "80%",
    borderRadius: "50%",
    border: `1px solid ${theme.palette.primary.contrastText}`,
}));

return (
    <StyledInicio>
      <Container maxWidth="lg">
        <Grid container spacing={2}>
          <Grid size={{ xs: 12, md: 5 }}>
            <Box sx={{ position: "relative" }}>
              <Box
                sx={{
                  position: "absolute",
                  width: "150%",
                  top: -100,
                  right: 0,
                }}
              >
                <AnimatedBackground />
              </Box>
            </Box>
            <StyledImg src={Avatar} alt="Avatar" />
          </Grid>
          <Grid size={{ xs: 12, md: 7 }}>
            <Typography
              variant="h1"
              sx={{ color: "primary.contrastText", textAlign: "center" }}
            >
              Gabriel Levi
            </Typography>
            <Typography
              variant="h2"
              sx={{ color: "primary.contrastText", textAlign: "center" }}
            >
              Dev em formação
            </Typography>
            <Grid
              size={{ xs: 12, md: 12 }}
              sx={{ display: "flex", justifyContent: "center", marginTop: "20px" }}
            >
              <Button
                variant="outlined"
                startIcon={<EmailIcon />}
                sx={{
                  color: "primary.contrastText",
                  borderColor: "primary.contrastText",
                }}
              >
                Me Contate
              </Button>
            </Grid>
          </Grid>
        </Grid>
      </Container>
    </StyledInicio>
  );
};

export default Inicio;