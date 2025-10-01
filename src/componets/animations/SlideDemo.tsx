import { Slide, Button } from "@mui/material";
import { useState } from "react";

export default function Demo() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button  variant="contained" onClick={() => setOpen(!open)} sx={{ mb: 2 }} >Toggle</Button>
      <Slide direction="up" in={open} mountOnEnter unmountOnExit>
        <div style={{ background: "#c4882fff", padding: 20, color: "black" }}>
          Sliding Content 🛹
        </div>
      </Slide>
    </>
  );
}
