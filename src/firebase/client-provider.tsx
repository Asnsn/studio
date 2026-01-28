'use client';
import React from 'react';
import { FirebaseProvider, initializeFirebase } from '.';

// This ensures that Firebase is only initialized once on the client
const firebase = initializeFirebase();

export const FirebaseClientProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  return <FirebaseProvider value={firebase}>{children}</FirebaseProvider>;
};
