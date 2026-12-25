import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { AetherFintechDemo } from './components/AetherFintechApp';
import './styles/global.scss';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AetherFintechDemo />
  </StrictMode>
);
