import React from "react";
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
const SignUp: React.FC = () => {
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
           <LogoBase64/>
          </Box>

          <Typography color="#080808ff" variant="h6" gutterBottom>
            Create Account
          </Typography>

          <TextField
            label="Your name"
            variant="outlined"
            fullWidth
            margin="normal"
            sx={{
              "& .MuiInputBase-input": { color: "#080808ff" },
              "& .MuiInputLabel-root": { color: "#080808ff" },
              "& .MuiInputLabel-root.Mui-focused": { color: "#080808ff" },
              "& .MuiOutlinedInput-root fieldset": { borderColor: "#080808ff" },
              "& .MuiOutlinedInput-root:hover fieldset": { borderColor: "#333" },
              "& .MuiOutlinedInput-root.Mui-focused fieldset": {
                borderColor: "#080808ff",
              },
            }}
          />

          <TextField
            label="Email"
            variant="outlined"
            fullWidth
            margin="normal"
            sx={{
              "& .MuiInputBase-input": { color: "#080808ff" },
              "& .MuiInputLabel-root": { color: "#080808ff" },
              "& .MuiInputLabel-root.Mui-focused": { color: "#080808ff" },
              "& .MuiOutlinedInput-root fieldset": { borderColor: "#080808ff" },
              "& .MuiOutlinedInput-root:hover fieldset": { borderColor: "#333" },
              "& .MuiOutlinedInput-root.Mui-focused fieldset": {
                borderColor: "#080808ff",
              },
            }}
          />

          <TextField
            label="Mobile number"
            variant="outlined"
            fullWidth
            margin="normal"
            sx={{
              "& .MuiInputBase-input": { color: "#080808ff" },
              "& .MuiInputLabel-root": { color: "#080808ff" },
              "& .MuiInputLabel-root.Mui-focused": { color: "#080808ff" },
              "& .MuiOutlinedInput-root fieldset": { borderColor: "#080808ff" },
              "& .MuiOutlinedInput-root:hover fieldset": { borderColor: "#333" },
              "& .MuiOutlinedInput-root.Mui-focused fieldset": {
                borderColor: "#080808ff",
              },
            }}
          />

          <TextField
            label="Password"
            type="password"
            variant="outlined"
            fullWidth
            margin="normal"
            helperText="Passwords must be at least 6 characters."
            sx={{
              "& .MuiInputBase-input": { color: "#080808ff" },
              "& .MuiInputLabel-root": { color: "#080808ff" },
              "& .MuiInputLabel-root.Mui-focused": { color: "#080808ff" },
              "& .MuiOutlinedInput-root fieldset": { borderColor: "#080808ff" },
              "& .MuiOutlinedInput-root:hover fieldset": { borderColor: "#333" },
              "& .MuiOutlinedInput-root.Mui-focused fieldset": {
                borderColor: "#080808ff",
              },
              "& .MuiFormHelperText-root": { color: "#000000" }, // This makes the helper text black
            }}
          />

          <TextField
            label="Re-enter password"
            type="password"
            variant="outlined"
            fullWidth
            margin="normal"
            sx={{
              "& .MuiInputBase-input": { color: "#080808ff" },
              "& .MuiInputLabel-root": { color: "#080808ff" },
              "& .MuiInputLabel-root.Mui-focused": { color: "#080808ff" },
              "& .MuiOutlinedInput-root fieldset": { borderColor: "#080808ff" },
              "& .MuiOutlinedInput-root:hover fieldset": { borderColor: "#333" },
              "& .MuiOutlinedInput-root.Mui-focused fieldset": {
                borderColor: "#080808ff",
              },
            }}
          />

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
          >
            Create your Cyber account
          </Button>

          <Typography
            variant="caption"
            display="block"
            sx={{ mt: 2, color: "#080808ff" }}
          >
            By creating an account, you agree to Cyber{" "}
            <Link href="#" sx={{ color: "#0066c0" }}>
              Conditions of Use
            </Link>{" "}
            and{" "}
            <Link href="#" sx={{ color: "#0066c0" }}>
              Privacy Notice
            </Link>.
          </Typography>

          <Box sx={{ mt: 3 }}>
            <Typography sx={{ color: "#080808ff" }} variant="body2">
              Already have an account?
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
              href="/login"
            >
              Sign-In
            </Button>
          </Box>
        </Paper>
      </Container>
    </Box>
  );
};

export default SignUp;
