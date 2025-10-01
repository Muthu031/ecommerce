// BlogScreen.tsx
import React from "react";
import {
  Box,
  Container,
  Typography,
  Card,
  CardMedia,
  CardContent,
  Button,
} from "@mui/material";
import Layout from "../../componets/common/Layouts/CommonLayout";

// Dummy blog data with updated image URLs
const blogs = [
  {
    title: "Top 10 Gadgets for 2025",
    desc: "Discover the latest gadgets that are trending this year and how they can simplify your life.",
    image:
      "https://fastly.picsum.photos/id/20/3670/2462.jpg?hmac=CmQ0ln-k5ZqkdtLvVO23LjVAEabZQx2wOaT4pyeG10I",
  },
  {
    title: "Fashion Trends to Follow",
    desc: "Stay ahead in style with the latest fashion trends for every season.",
    image:
      "https://fastly.picsum.photos/id/26/4209/2769.jpg?hmac=vcInmowFvPCyKGtV7Vfh7zWcA_Z0kStrPDW3ppP0iGI",
  },
  {
    title: "Smart Home Essentials",
    desc: "Upgrade your home with smart devices that make life easier and more efficient.",
    image:
      "https://fastly.picsum.photos/id/57/2448/3264.jpg?hmac=ewraXYesC6HuSEAJsg3Q80bXd1GyJTxekI05Xt9YjfQ",
  },
  {
    title: "Eco-Friendly Shopping Tips",
    desc: "Learn how to shop responsibly and make environmentally friendly choices.",
    image:
      "https://fastly.picsum.photos/id/58/1280/853.jpg?hmac=YO3QnOm9TpyM5DqsJjoM4CHg8oIq4cMWLpd9ALoP908",
  },
];

const BlogScreen: React.FC = () => {
  return (
    <Layout>
    <Box
      component="section"
      style={{ backgroundColor: "#f7f7f7", paddingTop: 64, paddingBottom: 64 }}
    >
      <Container maxWidth="lg">
        {/* Heading */}
        <Typography
          variant="h3"
          align="center"
          style={{ marginBottom: 32, fontWeight: "bold", color: "#000" }}
        >
          Our <span style={{ color: "#1976d2" }}>Blog</span>
        </Typography>

        <Typography
          variant="body1"
          align="center"
          style={{
            marginBottom: 48,
            color: "#000",
            maxWidth: 800,
            marginLeft: "auto",
            marginRight: "auto",
          }}
        >
          Stay updated with the latest news, tips, and trends in technology,
          fashion, and lifestyle.
        </Typography>

        {/* Blog Grid */}
        <Box
          style={{
            display: "grid",
            gap: 24,
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          }}
        >
          {blogs.map((blog, idx) => (
            <Card
              key={idx}
              style={{
                borderRadius: 16,
                boxShadow: "0px 4px 10px rgba(0,0,0,0.1)",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                height: "100%",
              }}
            >
              <CardMedia
                component="img"
                height="180"
                image={blog.image}
                alt={blog.title}
                style={{ borderTopLeftRadius: 16, borderTopRightRadius: 16 }}
              />
              <CardContent style={{ flexGrow: 1 }}>
                <Typography
                  variant="h6"
                  style={{ fontWeight: "bold", marginBottom: 8 }}
                >
                  {blog.title}
                </Typography>
                <Typography variant="body2" style={{ color: "#555" }}>
                  {blog.desc}
                </Typography>
              </CardContent>
              <Box style={{ padding: 16, textAlign: "center" }}>
                <Button
                  variant="contained"
                  style={{
                    background: "linear-gradient(to right, #1976d2, #42a5f5)",
                    color: "#fff",
                    textTransform: "none",
                    borderRadius: 30,
                    padding: "8px 24px",
                  }}
                >
                  Read More
                </Button>
              </Box>
            </Card>
          ))}
        </Box>
      </Container>
    </Box>
    </Layout>
  );
};

export default BlogScreen;
