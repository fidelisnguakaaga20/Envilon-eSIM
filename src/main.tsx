// Theme detection (keep your existing code)
const storedTheme = localStorage.getItem('theme');
const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

if (storedTheme === 'dark' || (!storedTheme && prefersDark)) {
  document.documentElement.classList.add('dark');
} else {
  document.documentElement.classList.remove('dark');
}

// Imports
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.tsx';

// Redux imports
import { Provider } from 'react-redux';
import { store, persistor } from './store'; // your store file
import { PersistGate } from 'redux-persist/integration/react';
import { SettingsProvider } from './context/SettingsProvider.tsx';
import MainLoader from './components/MainLoader.tsx';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Provider store={store}>
      <PersistGate loading={<MainLoader />} persistor={persistor}>
        <SettingsProvider>
          <App />
        </SettingsProvider>
      </PersistGate>
    </Provider>
  </StrictMode>
);
