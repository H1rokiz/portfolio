import {
  Box,
  Button,
  Card,
  CardActions,
  CardContent,
  Container,
  Grid,
  Typography,
} from "@mui/material";

interface ProjetoItem {
  id: number;
  titulo: string;
  descricao: string;
  tecnologias: string;
  linkDemo?: string;
  linkRepo?: string;
}

const projetosLista: ProjetoItem[] = [
  {
    id: 1,
    titulo: "Incolor",
    descricao: "Jogo feito para a GUILDA JAM entre as ligas acadêmicas de jogos da UFMA, UNDB e CEUMA",
    tecnologias: "Godot + Gdscript",
  },
  {
    id: 2,
    titulo: "STC - ADEQUA",
    descricao: "Sistema para a STC MA para auxiliar no controle de dados e sua transparência.",
    tecnologias: "Documentação, Dados e Prototipação",
  },
];


const Projetos = () => {
  return (
    <Box
      id="projetos"
      component="section"
      sx={{
        py: 10,
        backgroundColor: "primary.main",
        color: "primary.contrastText",
        scrollMarginTop: "72px",
      }}
    >
      <Container maxWidth="lg">
        <Typography
          variant="h2"
          sx={{ textAlign: "center", mb: 6, color: "primary.contrastText" }}
        >
          Projetos
        </Typography>

        <Grid container spacing={3}>
          {projetosLista.map((projeto) => (
            <Grid key={projeto.id} size={{ xs: 12, md: 6 }}>
              <Card
                sx={{
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <CardContent>
                  <Typography variant="h5" gutterBottom>
                    {projeto.titulo}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                    {projeto.descricao}
                  </Typography>
                  <Typography variant="caption" sx={{ fontWeight: "bold" }}>
                    {projeto.tecnologias}
                  </Typography>
                </CardContent>
                <CardActions>
                  {projeto.linkRepo && (
                    <Button
                      size="small"
                      href={projeto.linkRepo}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Código
                    </Button>
                  )}
                  {projeto.linkDemo && (
                    <Button
                      size="small"
                      href={projeto.linkDemo}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Ver projeto
                    </Button>
                  )}
                </CardActions>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};

export default Projetos;