import { createBrowserRouter } from 'react-router-dom';
import authRoutes from './authRoutes';
import animationRoutes from './animationRoutes';
import landingScreenRoutes from './landingRoutes';

export const additionalRoutes = createBrowserRouter([
  ...authRoutes,
  ...animationRoutes,
  ...landingScreenRoutes,
]);