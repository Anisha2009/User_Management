import { Container, Typography, Box } from "@mui/material";
import UsersPage from "./pages/UsersPage";

export default function App() {
  return (
    <Box
      minHeight="100vh"
      py={6}
      sx={{
        background: "linear-gradient(135deg,#f3efff,#e9e3ff)"
      }}
    >
      <Container maxWidth="md">

        <Typography
          variant="h4"
          fontWeight={500}
          textAlign="center"
          gutterBottom
          sx={{
            letterSpacing: 0.5
          }}
        >
          User Management
        </Typography>

        <UsersPage />
      </Container>
    </Box>
  );
}
