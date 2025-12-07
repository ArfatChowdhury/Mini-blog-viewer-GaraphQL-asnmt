import 'react-native-gesture-handler';
import { StatusBar } from 'expo-status-bar';
import React from 'react';
import AppNavigation from './src/navigation/AppNavigation';
import { ApolloProvider } from '@apollo/client';
import { client } from './src/apollo/client';
import { ThemeProvider } from './src/context/ThemeContext';

export default function App() {
  return (
    <ApolloProvider client={client}>
      <ThemeProvider>
        <AppNavigation />
        <StatusBar style="auto" />
      </ThemeProvider>
    </ApolloProvider>
  );
}

