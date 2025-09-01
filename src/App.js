import React from 'react';
import './App.css';
import MainLayout from './components/MainLayout';
import { ApolloProvider } from "@apollo/client/react";
import client from './apolloClient';

function App() {
  return (
    <ApolloProvider client={client}>
        <div className="App">
          <MainLayout />
        </div>
    </ApolloProvider>
  );
}

export default App;
