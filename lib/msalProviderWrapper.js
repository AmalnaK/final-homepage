
'use client';
import { useEffect, useState } from 'react';
import { MsalProvider } from '@azure/msal-react';
import { msalInstance } from './msalConfig';

export default function MsalProviderWrapper({ children }) {
  const [initialized, setInitialized] = useState(false);

  useEffect(() => {
    const initMSAL = async () => {
      try {
        await msalInstance.initialize(); //
        await msalInstance.handleRedirectPromise();
        setInitialized(true); 
      } catch (err) {
        console.error('MSAL initialization error:', err);
      }
    };
    initMSAL();
  }, []);

  if (!initialized) return null; 

  return <MsalProvider instance={msalInstance}>{children}</MsalProvider>;
}
