// ContactScreen.tsx
import React, { useState } from "react";
import {
  Box,
  Typography,
  TextField,
  Button,
} from "@mui/material";
import Layout from "../../componets/common/Layouts/CommonLayout";
import bgImage from "../../asset/image/hero__bdntboqignj6_large_2x.jpg";


const ContactScreen: React.FC = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log(form);
  };

  const fields = [
    { name: "name", label: "Name" },
    { name: "email", label: "Email" },
    { name: "subject", label: "Subject" },
    { name: "message", label: "Message", multiline: true, rows: 5 },
  ];

  const inputStyles = {
    "& .MuiOutlinedInput-root": {
      "& fieldset": {
        borderColor: "rgba(255, 255, 255, 0.7)",
        borderWidth: "2px",
      },
      "&:hover fieldset": {
        borderColor: "rgba(255, 255, 255, 0.9)",
        borderWidth: "2px",
      },
      "&.Mui-focused fieldset": {
        borderColor: "rgba(255, 255, 255, 1)",
        borderWidth: "2px",
      },
      "& .MuiInputBase-input": {
        color: "white",
        "&::placeholder": {
          color: "rgba(255, 255, 255, 0.7)",
        },
      },
      backgroundColor: "rgba(0, 0, 0, 0.3)", // Semi-transparent input background
      borderRadius: 2,
    },
    "& .MuiInputLabel-root": {
      color: "rgba(255, 255, 255, 0.8)",
      "&.Mui-focused": {
        color: "rgba(255, 255, 255, 1)",
      },
    },
    width: { xs: "100%", sm: "90%", md: 500 },
    alignSelf: "center",
  };

  return (
    <Layout>
      <Box
        sx={{
          backgroundImage: `url(${bgImage})`,
          bgcolor: "black",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundAttachment: "fixed",
          minHeight: "100vh",
          padding: "64px 0",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >

        <Box
          sx={{
            width: "100%",
            maxWidth: {
              xs: "95%",
              sm: "90%", 
              md: "800px",
              lg: "1000px",
            },
            margin: "0 auto",
            padding: { xs: 2, sm: 3 },
          }}
        >
          <Typography
            variant="h3"
            align="center"
            sx={{
              marginBottom: 4,
              fontWeight: "bold",
              textShadow: "2px 2px 4px rgba(0,0,0,0.5)",
              color: "white",
              fontSize: { xs: "2rem", sm: "2.5rem", md: "3rem" }
            }}
          >
            Contact Us
          </Typography>

          <Typography
            variant="body1"
            align="center"
            sx={{
              marginBottom: 6,
              color: "rgba(255, 255, 255, 0.9)",
              maxWidth: 700,
              margin: "0 auto 48px",
              textShadow: "1px 1px 2px rgba(0,0,0,0.5)",
              fontSize: "1.1rem",
            }}
          >
            Have questions or need help? Fill out the form below or reach us
            using the contact details.
          </Typography>

          {/* Form without Paper container - directly on background */}
          <Box
            component="form"
            onSubmit={handleSubmit}
            sx={{
              display: "flex",
              flexDirection: "column",
              gap: 3,
              alignItems: "center",
            }}
          >
            {fields.map((field) => (
              <TextField
                key={field.name}
                label={field.label}
                name={field.name}
                variant="outlined"
                value={(form as any)[field.name]}
                onChange={handleChange}
                multiline={field.multiline}
                rows={field.rows}
                sx={inputStyles}
                required
                fullWidth={false}
              />
            ))}

            <Button
              type="submit"
              variant="contained"
              sx={{
                marginTop: 2,
                background:
                  "linear-gradient(45deg, rgba(25, 118, 210, 0.9), rgba(66, 165, 245, 0.9))",
                color: "#fff",
                padding: "12px 40px",
                fontSize: "1rem",
                textTransform: "none",
                borderRadius: 8,
                alignSelf: "center",
                border: "1px solid rgba(255, 255, 255, 0.3)",
                "&:hover": {
                  background:
                    "linear-gradient(45deg, rgba(25, 118, 210, 1), rgba(66, 165, 245, 1))",
                  transform: "translateY(-2px)",
                  boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
                },
                transition: "all 0.3s ease",
              }}
            >
              Submit
            </Button>
          </Box>
        </Box>
      </Box>
    </Layout>
  );
};

export default ContactScreen;