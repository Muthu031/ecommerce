import { lazy } from "react";
import type { RouteObject } from "react-router-dom";
import { RouterErrorPage } from "./RouteLoader";
import withSuspense from "./CommonSuspense";


// Central Suspense wrapper

// Lazy-loaded pages
const Login = lazy(() => import("../pages/Auth/Login"));
const SignUp = lazy(() => import("../pages/Auth/SignUp"));
const WelcomePage = lazy(() => import("../componets/common/WelcomePage"));

const authRoutes: RouteObject[] = [
  {
    path: "/",
    errorElement: <RouterErrorPage />,
    children: [
      { path: "/", element: withSuspense(WelcomePage) },
      { path: "/sign-up", element: withSuspense(SignUp) },
      { path: "/login", element: withSuspense(Login) },
    ],
  },
];

export default authRoutes;
