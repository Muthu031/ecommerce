import { useRouteError, isRouteErrorResponse } from "react-router-dom";
import { Container, Typography, Button, Box, Paper } from "@mui/material";

export function RouterErrorPage() {
  const error = useRouteError();
  console.error("Router error caught:", error);

  let status: number | undefined;
  let statusText = "Unexpected Error";
  let message = "Something went wrong";
  let color: "error" | "warning" | "secondary" | "primary" = "primary";

  if (isRouteErrorResponse(error)) {
    status = error.status;
    statusText = error.statusText;
    message = error.data || "Something went wrong with routing.";

    if (status === 404) color = "error";
    else if (status === 401) color = "warning";
    else if (status >= 500) color = "secondary";
  } else if (error instanceof Error) {
    message = error.message;
  }

  return (
    <Container
      maxWidth="md"
      sx={{
        textAlign: "center",
        py: 10,
      }}
    >
      <Box>
        <Typography variant="h2" color={color} gutterBottom>
          {status ? `${status} - ${statusText}` : "Unexpected Error"}
        </Typography>
        <Typography variant="body1" sx={{ mb: 4, color: "black" }}>
          {message}
        </Typography>
        <Button
          variant="contained"
          color={color}
          onClick={() => (window.location.href = "/")}
        >
          Go Home
        </Button>
      </Box>

  
      <Paper
        elevation={3}
        sx={{
          mt: 6,
          p: 3,
          textAlign: "left",
          backgroundColor: "#f8f8f8",
          fontFamily: "monospace",
          whiteSpace: "pre-wrap",
        }}
      >
        <Typography variant="h6" color="black" gutterBottom>
          🔎 Debug Info (Dev Only)
        </Typography>
        <Typography variant="body2" sx={{ color: "black" }}>
          {JSON.stringify(error, Object.getOwnPropertyNames(error), 2)}
        </Typography>
      </Paper>
    </Container>
  );
}
