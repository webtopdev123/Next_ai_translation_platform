'use client';

import * as React from 'react';
// Removed invalid import: NextUIProvider is not exported from '@heroui/react'
// Removed invalid import: next-themes module not found
import { AuthProvider } from '@/contexts/AuthContext';
import { ProjectProvider } from '@/contexts/ProjectContext';

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <AuthProvider>
      <ProjectProvider>
        {children}
      </ProjectProvider>
    </AuthProvider>
  )
}
