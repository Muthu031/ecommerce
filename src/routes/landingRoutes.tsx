import { lazy } from "react";
import type { RouteObject } from "react-router-dom";
import { RouterErrorPage } from "./RouteLoader";
import withSuspense from "./CommonSuspense";


// Lazy-loaded animation page(s)
const LandingScreen = lazy(() => import("../pages/landingpage/LandingScreen"));
const AboutScreen = lazy(() => import("../pages/About/AboutScreen"));
const ContactScreen = lazy(() => import("../pages/Contact/ContactScreen"));
const BlogScreen = lazy(() => import("../pages/Blog/BlogScreen"));
const Products = lazy(() => import("../pages/Products/ProductScreen"));

const landingScreenRoutes: RouteObject[] = [
  {
    errorElement: <RouterErrorPage />,
    children: [
      { path: "/dashboard", element: withSuspense(LandingScreen) },
      { path: "/about", element: withSuspense(AboutScreen) },
      { path: "/contact-us", element: withSuspense(ContactScreen) },
      { path: "/blog", element: withSuspense(BlogScreen) },
      { path: "/products", element: withSuspense(Products) },
    ],
  },
];

export default landingScreenRoutes;
