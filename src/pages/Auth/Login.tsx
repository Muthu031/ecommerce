import React, { useState } from "react";
import {
  Box,
  Button,
  Container,
  TextField,
  Typography,
  Link,
  Paper,
} from "@mui/material";
import bgImage from "../../asset/image/puple-bg.jpg";
import LogoBase64 from "../../asset/LogBase64";
import { login } from "../../api/authServices";
import { useNavigate } from "react-router-dom";

const Login: React.FC = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    try {
      const res = await login(email, password);
      console.log("Logged in user:", res.user);
      navigate("/dashboard");
    } catch (err: any) {
      console.error("Login failed", err);
      setError("Invalid email or password");
    }
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#ffffffff",
        backgroundImage: `url(${bgImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <Container maxWidth="xs">
        <Paper elevation={3} sx={{ p: 4, borderRadius: 2 }}>
          <Box display="flex" justifyContent="center" mb={2}>
            <LogoBase64 />
          </Box>

          <Typography color="#080808ff" variant="h6" gutterBottom>
            Sign-In
          </Typography>

          {/* Form */}
          <form onSubmit={handleSubmit}>
            <TextField
              label="Email"
              type="email"
              variant="outlined"
              fullWidth
              margin="normal"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              sx={{
                "& .MuiInputBase-input": { color: "#080808ff" },
                "& .MuiInputLabel-root": { color: "#080808ff" },
                "& .MuiInputLabel-root.Mui-focused": { color: "#080808ff" },
                "& .MuiOutlinedInput-root fieldset": { borderColor: "#080808ff" },
                "& .MuiOutlinedInput-root:hover fieldset": { borderColor: "#333" },
                "& .MuiOutlinedInput-root.Mui-focused fieldset": { borderColor: "#080808ff" },
              }}
            />

            <TextField
              label="Password"
              type="password"
              variant="outlined"
              fullWidth
              margin="normal"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              sx={{
                "& .MuiInputBase-input": { color: "#080808ff" },
                "& .MuiInputLabel-root": { color: "#080808ff" },
                "& .MuiInputLabel-root.Mui-focused": { color: "#080808ff" },
                "& .MuiOutlinedInput-root fieldset": { borderColor: "#080808ff" },
                "& .MuiOutlinedInput-root:hover fieldset": { borderColor: "#333" },
                "& .MuiOutlinedInput-root.Mui-focused fieldset": { borderColor: "#080808ff" },
              }}
            />

            {error && (
              <Typography color="error" variant="body2" mt={1}>
                {error}
              </Typography>
            )}

            <Button
              fullWidth
              variant="contained"
              sx={{
                mt: 2,
                background: "linear-gradient(to bottom, #f7dfa5, #f0c14b)",
                color: "black",
                textTransform: "none",
                "&:hover": {
                  background: "linear-gradient(to bottom, #f0c14b, #ddb347)",
                },
              }}
              type="submit"
            >
              Sign-In
            </Button>
          </form>

          <Typography
            variant="caption"
            display="block"
            sx={{ mt: 2, color: "#080808ff" }}
          >
            By continuing, you agree to Cyber{" "}
            <Link href="#" sx={{ color: "#0066c0" }}>
              Conditions of Use
            </Link>{" "}
            and{" "}
            <Link href="#" sx={{ color: "#0066c0" }}>
              Privacy Notice
            </Link>
            .
          </Typography>

          <Box sx={{ mt: 3 }}>
            <Typography sx={{ color: "#080808ff" }} variant="body2">
              New to Cyber?
            </Typography>

            <Button
              fullWidth
              variant="outlined"
              sx={{
                mt: 1,
                textTransform: "none",
                color: "#080808ff",
                borderColor: "#080808ff",
                "&:hover": { borderColor: "#333" },
              }}
              href="/sign-up"
            >
              Create your Cyber account
            </Button>
          </Box>
        </Paper>
      </Container>
    </Box>
  );
};

export default Login;
