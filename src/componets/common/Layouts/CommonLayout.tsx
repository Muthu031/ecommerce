import type { ReactNode, FC } from "react";
import Footer from "../Footer/Footer";
import Navbar from "../Navbar/Navbar";

interface LayoutProps {
  children: ReactNode;
}

const Layout: FC<LayoutProps> = ({ children }) => {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        minHeight: "100vh",
      }}
    >
      {/* Navbar always at top */}
      <Navbar />

      {/* Page content */}
      <main
        style={{
          flexGrow: 1,
          maxWidth: "1280px",
          margin: "0 auto",
          padding: "1.5rem 1rem",
          width: "100%",
        }}
      >
        {children}
      </main>

      {/* Footer always at bottom */}
      <Footer />
    </div>
  );
};

export default Layout;
