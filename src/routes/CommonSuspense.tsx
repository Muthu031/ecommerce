import React, { Suspense } from "react";
import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import CircularProgress, { circularProgressClasses } from "@mui/material/CircularProgress";
import LinearProgress, { linearProgressClasses } from "@mui/material/LinearProgress";
import { styled } from "@mui/material/styles";
import type { CircularProgressProps } from "@mui/material/CircularProgress";

// Custom Linear Progress
// @ts-ignore
const BorderLinearProgress = styled(LinearProgress)(({ theme }) => ({
  height: 10,
  borderRadius: 5,
  [`&.${linearProgressClasses.colorPrimary}`]: {
    backgroundColor: theme.palette.grey[200],
    ...theme.applyStyles?.('dark', {
      backgroundColor: theme.palette.grey[800],
    }),
  },
  [`& .${linearProgressClasses.bar}`]: {
    borderRadius: 5,
    backgroundColor: "#1a90ff",
    ...theme.applyStyles?.('dark', {
      backgroundColor: "#308fe8",
    }),
  },
}));

// Facebook style Circular Progress
function FacebookCircularProgress(props: CircularProgressProps) {
  return (
    <CircularProgress
      variant="indeterminate"
      disableShrink
      sx={{
        color: "#1a90ff",
        animationDuration: "550ms",
        [`& .${circularProgressClasses.circle}`]: {
          strokeLinecap: "round",
          stroke: "#1a90ff", // spinner color
          opacity: 0.3, // optional for track-like effect
        },
      }}
      size={40}
      thickness={4}
      {...props}
    />
  );
}


// Gradient Circular Progress
// @ts-ignore
function GradientCircularProgress() {
  return (
    <>
      <svg width={0} height={0}>
        <defs>
          <linearGradient id="my_gradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#e01cd5" />
            <stop offset="100%" stopColor="#1CB5E0" />
          </linearGradient>
        </defs>
      </svg>
      <CircularProgress sx={{ "svg circle": { stroke: "url(#my_gradient)" } }} />
    </>
  );
}

// Full-page fallback loader
function SuspenseLoader() {
  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "100vh",
        width: "100%",
        flexDirection: "column",
        gap: 2,
        background: "linear-gradient(135deg, #ece9e6, #ffffff)",
      }}
    >
      <Stack spacing={2} sx={{ alignItems: "center" }}>
        <FacebookCircularProgress />
        {/* <GradientCircularProgress /> */}
        {/* <BorderLinearProgress variant="determinate" value={50} sx={{ width: 200 }} /> */}
      </Stack>
      <span style={{ fontSize: 18, fontWeight: 500, color: "#555" }}>
        Loading, please wait...
      </span>
    </Box>
  );
}

// HOC with Suspense using custom loader
const withSuspense = (Component: React.LazyExoticComponent<any>) => (
  <Suspense fallback={<SuspenseLoader />}>
    <Component />
  </Suspense>
);

export default withSuspense;

