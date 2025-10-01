import { lazy } from "react";
import type { RouteObject } from "react-router-dom";
import { RouterErrorPage } from "./RouteLoader";
import withSuspense from "./CommonSuspense";


// Lazy-loaded animation page(s)
const AnimationsPage = lazy(() => import("../pages/AnimationPage"));

const animationRoutes: RouteObject[] = [
  {
    path: "/animations",
    errorElement: <RouterErrorPage />,
    element: withSuspense(AnimationsPage),
  },
];

export default animationRoutes;
