import 'react-native-gesture-handler';
import { StatusBar } from 'expo-status-bar';
import React from 'react';
import AppNavigator from './src/navigation/AppNavigator';
import { ApolloProvider } from '@apollo/client/react';
import { client } from './src/apollo/client';
import { ThemeProvider } from './src/context/ThemeContext';
export default function App() {
  return (
    <ApolloProvider client={client}>
      <ThemeProvider>
        <AppNavigator />
        <StatusBar style="auto" />
      </ThemeProvider>
    </ApolloProvider>
  );
}

