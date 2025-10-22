import { ApolloClient, InMemoryCache, HttpLink } from "../alx-rick-and-morty-app/node_modules/@apollo/client";

const client = new ApolloClient({
  link: new HttpLink({
    uri: "https://rickandmortyapi.com/graphql",
  }),
  cache: new InMemoryCache(),
});

export default client;
