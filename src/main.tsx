import { StrictMode } from 'react';
import * as ReactDOM from 'react-dom/client';

import { ErrorBoundary } from './componets/ErrorBoundary';
import App from './app';


const root = ReactDOM.createRoot(
  document.getElementById('root') as HTMLElement
);

root.render(
  <StrictMode>
    <ErrorBoundary>
     <App/>
    </ErrorBoundary>
  </StrictMode>
);
