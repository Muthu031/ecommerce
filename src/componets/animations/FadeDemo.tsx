import { Fade, Button } from "@mui/material";
import { useState } from "react";

const FadeDemo: React.FC = () => {
  const [show, setShow] = useState(true);

  return (
    <>
      <Button variant="contained" onClick={() => setShow(!show)} sx={{ mb: 2 }}>
        Toggle Fade
      </Button>
      <Fade in={show}>
        <div style={{ background: "#388e3c", padding: 20, color: "white" }}>
          Fading Content ✨
        </div>
      </Fade>
    </>
  );
};

export default FadeDemo;
