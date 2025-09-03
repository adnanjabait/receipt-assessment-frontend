// src/apolloClient.js
import { ApolloClient, InMemoryCache, HttpLink  } from "@apollo/client";

const link = new HttpLink({
  uri: 'http://localhost:4000', // GraphQL endpoint
  // uri: 'http://receipt-alb-graphql-122417130.eu-north-1.elb.amazonaws.com',
  // credentials: 'include',  // if you need cookies/sessions
  // headers: { authorization: `Bearer ${token}` } // if auth needed
});

const client = new ApolloClient({
  link,                       // <--- required
  cache: new InMemoryCache(),
});

export default client;
