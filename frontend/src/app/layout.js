"use client";

import React, {useEffect} from 'react';
import { Inter } from 'next/font/google';
import { useRouter } from 'next/navigation';
import { usePathname } from 'next/navigation';
import Sidebar from './(sidebar)/sidebar';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export default function RootLayout({ children }) {
  const pathName = usePathname();
  const router = useRouter();

  // // Vérification du token et redirection si absent
  useEffect(() => {
    const token = localStorage.getItem('app_token');
      if (!token) {
        router.push('/');
      }
  }, [router]);

  return (
    <html lang="fr">
      <body>
        <header>
          <title>Astra-Planner</title>
        </header>

        {pathName === '/' ||  pathName === '/register' ||  pathName === '/reset-password' ? (
            <React.Fragment>{children}</React.Fragment>
          ) : (
            <Sidebar>{children}</Sidebar>
        )}
      </body>
    </html>
  ) 
}
