import { Collapse, Button } from "@mui/material";
import { useState } from "react";

const CollapseDemo: React.FC = () => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button variant="contained" onClick={() => setOpen(!open)}>
        Toggle Collapse
      </Button>
      <Collapse in={open}>
        <div style={{ background: "#1976d2", padding: 20, color: "white" }}>
          This is collapsible content 🚀
        </div>
      </Collapse>
    </>
  );
};

export default CollapseDemo;
