// AboutScreen.tsx
import React from "react";
import { Box, Container, Typography, Button } from "@mui/material";
import ShoppingBagIcon from "@mui/icons-material/ShoppingBag";
import LocalShippingIcon from "@mui/icons-material/LocalShipping";
import SupportAgentIcon from "@mui/icons-material/SupportAgent";
import Layout from "../../componets/common/Layouts/CommonLayout";

const features = [
  {
    Icon: ShoppingBagIcon,
    title: "Wide Product Range",
    desc: "From electronics to fashion, we’ve got everything you need in one place.",
  },
  {
    Icon: LocalShippingIcon,
    title: "Fast Delivery",
    desc: "Enjoy quick and reliable shipping right to your doorstep.",
  },
  {
    Icon: SupportAgentIcon,
    title: "24/7 Support",
    desc: "Our team is always here to help with any questions or issues.",
  },
];

const AboutScreen: React.FC = () => {
  return (
    <Layout>
    <Box
      component="section"
      style={{
        backgroundColor: "#f7f7f7ff",
        paddingTop: 64,
        paddingBottom: 64,
      }}
    >
      <Container maxWidth="lg">
        <Typography
          variant="h3"
          align="center"
          style={{ marginBottom: 32, fontWeight: "bold", color: "#000000" }}
        >
          <span>About</span>{" "}
          <span style={{ color: "#1976d2" }}>Cyber Shop</span>
        </Typography>

        <Typography
          variant="body1"
          align="center"
          style={{
            marginBottom: 48,
            color: "#000000",
            maxWidth: 800,
            marginLeft: "auto",
            marginRight: "auto",
          }}
        >
          Welcome to Cyber Shop, your trusted online shopping destination. We
          bring you the latest trends, high-quality products, and a seamless
          shopping experience. Our mission is to make online shopping effortless
          and enjoyable with fast delivery, easy returns, and 24/7 customer
          support.
        </Typography>

        <Box
          style={{
            display: "grid",
            gap: 24,
            gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
            alignItems: "stretch",
          }}
        >
          {features.map((f, idx) => {
            const Icon = f.Icon;
            return (
              <Box
                key={idx}
                style={{
                  textAlign: "center",
                  padding: 24,
                  borderRadius: 16,
                  backgroundColor: "#fcfafaff",
                  boxShadow: "0px 4px 6px rgba(0,0,0,0.1)",
                  height: "100%",
                }}
              >
                <Icon
                  style={{
                    fontSize: 50,
                    color: "#1976d2",
                    marginBottom: 16,
                  }}
                />
                <Typography
                  variant="h6"
                  style={{
                    fontWeight: "bold",
                    marginBottom: 8,
                    color: "#000000",
                  }}
                >
                  {f.title}
                </Typography>
                <Typography variant="body2" style={{ color: "#000000" }}>
                  {f.desc}
                </Typography>
              </Box>
            );
          })}
        </Box>

        <Box style={{ textAlign: "center", marginTop: 48 }}>
          <Button
            variant="contained"
            size="large"
            style={{
              background: "linear-gradient(to right, #1976d2, #42a5f5)",
              paddingLeft: 40,
              paddingRight: 40,
              paddingTop: 12,
              paddingBottom: 12,
              fontSize: "1rem",
              textTransform: "none",
              borderRadius: 30,
              color: "#ffffff", // button text color
            }}
          >
            Start Shopping
          </Button>
        </Box>
      </Container>
    </Box>
    </Layout>
  );
};

export default AboutScreen;
