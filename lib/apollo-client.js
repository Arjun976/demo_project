import { ApolloClient, InMemoryCache, HttpLink } from '@apollo/client'

// When you move to real WordPress, just change this URL to:
// https://your-wordpress-site.com/graphql
const client = new ApolloClient({
  link: new HttpLink({
    uri: 'http://localhost:3000/api/graphql',
  }),
  cache: new InMemoryCache(),
})

export default client