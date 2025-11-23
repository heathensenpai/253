// Client-side layout wrapper with providers
'use client';

import React from 'react';
import { Toaster } from 'react-hot-toast';
import { LanguageProvider } from '@/contexts/LanguageContext';
import { AuthProvider } from '@/contexts/AuthContext';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

interface ClientLayoutProps {
  children: React.ReactNode;
  initialContent: any;
}

export default function ClientLayout({ children, initialContent }: ClientLayoutProps) {
  return (
    <AuthProvider>
      <LanguageProvider initialContent={initialContent}>
        <div className="flex flex-col min-h-screen">
          <Navbar />
          <main className="flex-grow">{children}</main>
          <Footer />
        </div>
        <Toaster position="top-right" />
      </LanguageProvider>
    </AuthProvider>
  );
}

