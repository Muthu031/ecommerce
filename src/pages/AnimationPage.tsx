import { Box, Typography, Divider } from "@mui/material";
import CollapseDemo from "../componets/animations/CollapseDemo";
import FadeDemo from "../componets/animations/FadeDemo";
import GrowDemo from "../componets/animations/GrowDemo";
import SlideDemo from "../componets/animations/SlideDemo";

const AnimationsPage: React.FC = () => {
  return (
    <Box sx={{ p: 4, maxWidth: 600, mx: "auto" }}>
      <Typography variant="h4" gutterBottom>
        Material UI Animations 🚀
      </Typography>

      {/* Collapse Demo */}
      <Typography variant="h6" gutterBottom>
        Collapse
      </Typography>
      <CollapseDemo />
      <Divider sx={{ my: 3 }} />

      {/* Fade Demo */}
      <Typography variant="h6" gutterBottom>
        Fade
      </Typography>
      <FadeDemo />
      <Divider sx={{ my: 3 }} />

      {/* Grow Demo */}
      <Typography variant="h6" gutterBottom>
        Grow
      </Typography>
      <GrowDemo />
      <Divider sx={{ my: 3 }} />

      {/* Slide Demo */}
      <Typography variant="h6" gutterBottom>
        Slide
      </Typography>
      <SlideDemo />
    </Box>
  );
};

export default AnimationsPage;
