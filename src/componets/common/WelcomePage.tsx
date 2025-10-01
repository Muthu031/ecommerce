import { Box, Paper, Typography, Button } from "@mui/material";
import { Loader } from "../Loader/Loader";
// import GlobeScene from "./GlobeScence";
// import Layout from "./Layouts/CommonLayout";
import { useNavigate } from "react-router-dom";
import bgImage from "../../asset/image/puple-bg.jpg";

const WelcomePage = () => {
  const navigate = useNavigate();

  const handleNavigate = () => {
    navigate("/login");
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        bgcolor: "background.default",
        p: { xs: 2, md: 6 },
        gap: 4,
        backgroundImage: `url(${bgImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* --- Left: Content --- */}
      <Box
        sx={{
          flex: 1,
          display: "flex",
          justifyContent: "center",
        }}
      >
        <Paper
          elevation={6}
          sx={{
            p: { xs: 3, md: 5 },
            borderRadius: 4,
            textAlign: "center",
            maxWidth: 500,
            width: "100%",
            color: "black",
          }}
        >
          <Typography variant="h4" gutterBottom>
            Welcome to Cyber
          </Typography>
          <Typography variant="body1" sx={{ mb: 3 }}>
            Your Destination for Premium Mobile Devices <br />
            <strong>
              Discover the newest smartphones and accessories with confidence.
              Quality, reliability, and customer satisfaction are at the heart
              of everything we do.
            </strong>
          </Typography>

          {/* Loader Section */}
          <Box sx={{ my: 3 , color : "black"}}>
            <Loader message={false} loaderMeg="Loading your journey..." />
          </Box>

          {/* CTA Button */}
          <Button
            variant="contained"
            color="primary"
            size="large"
            onClick={handleNavigate}
          >
            Get Started
          </Button>
        </Paper>
      </Box>

      {/* --- Right: Globe Animation --- */}
      {/* <Box
          sx={{
            flex: 1,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            height: "70vh",
          }}
        >
          <GlobeScene />  
        </Box> */}
    </Box>
  );
};

export default WelcomePage;
