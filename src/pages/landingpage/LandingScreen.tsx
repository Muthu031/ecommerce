import React from "react";
import { Box, Container, Typography, Button } from "@mui/material";
import Layout from "../../componets/common/Layouts/CommonLayout";
import bgImage from "../../asset/image/lense_iphone2k.jpg";
const LandingScreen: React.FC = () => {
  return (
    <Layout >
      <Box
        component="section"
        sx={{
          minHeight: "150vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        //   background: "linear-gradient(to right, #6a11cb, #2575fc)", // gradient background
          color: "#fff",
          textAlign: "center",
          px: 2,
          backgroundImage: `url(${bgImage})`,
        }}
      >
        <Container maxWidth="md" >
          <Typography variant="h2" sx={{ fontWeight: "bold", mb: 2 }}>
            Welcome to Cyber
          </Typography>
          <Typography variant="h6" sx={{ mb: 4 }}>
            Your one-stop solution for secure and efficient workflows.
          </Typography>
          <Button
            variant="contained"
            sx={{
              background: "#fff",
              color: "#2575fc",
              fontWeight: "bold",
              px: 4,
              py: 1.5,
              "&:hover": { background: "#f0f0f0" },
              backgroundImage: `url(${bgImage})`,
            }}
            href="/products"
          >
            Get Started
          </Button>
        </Container>
      </Box>
    </Layout>
  );
};

export default LandingScreen;
