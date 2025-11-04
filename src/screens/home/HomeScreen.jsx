import style from "./style.module.css";
import {
  Box,
  Grid,
  Button,
  Container,
  IconButton,
  Typography,
} from "@mui/material";

export default function HomeScreen() {
  const colors = ["#dff5ff", "#e6e1ff", "#fde8cf", "#fde5f4"];

  return (
    <>
      <Container
        maxWidth="xl"
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <img alt="Logo" src="/logo.png" style={{ height: "5rem" }} />
        <Box>
          <Button variant="contained" color="primary">
            <i className="fa-solid fa-plus"></i> &nbsp; &nbsp; Create New
          </Button>
        </Box>
      </Container>
      <Container sx={{ my: 5 }}>
        <Grid container spacing={4}>
          {Array.from({ length: 12 }, (_, index) => {
            return (
              <Grid size={{ md: 4 }} key={index}>
                <Box className={style.card} bgcolor={colors[index % 4]}>
                  <IconButton
                    onClick={() => {}}
                    sx={{ position: "absolute", top: 20, right: 10 }}
                  >
                    <i className="fa-solid fa-ellipsis-vertical"></i>
                  </IconButton>
                  <Typography variant="h1">🚗</Typography>
                  <br />
                  <Typography variant="h5">
                    Technical Analysis of the Financial Markets
                  </Typography>
                  <Typography color="grey">28 Aug 2025 . 2 Sources</Typography>
                </Box>
              </Grid>
            );
          })}
        </Grid>
      </Container>
    </>
  );
}
