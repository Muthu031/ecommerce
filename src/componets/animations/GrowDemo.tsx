import { Grow, Button } from "@mui/material";
import { useState } from "react";

export default function Demo() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button variant="contained" onClick={() => setOpen(!open)}>Toggle</Button>
      <Grow in={open}>
        <div style={{ background: "#d32f2f", padding: 20, color: "black" }}>
          Growing Content 🌱
        </div>
      </Grow>
    </>
  );
}
