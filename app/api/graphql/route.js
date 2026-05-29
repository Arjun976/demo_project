import { createSchema, createYoga } from 'graphql-yoga'

// This mimics WordPress GraphQL schema and data
const schema = createSchema({
  typeDefs: `
    type Query {
      page(id: String!): Page
      services: [Service]
    }

    type Page {
      title: String
      homepageFields: HomepageFields
    }

    type HomepageFields {
      bannerTitle: String
      bannerDescription: String
      bannerButtonText: String
      bannerButtonLink: String
      aboutTitle: String
      aboutDescription: String
    }

    type Service {
      id: ID
      title: String
      excerpt: String
      featuredImage: FeaturedImage
    }

    type FeaturedImage {
      node: ImageNode
    }

    type ImageNode {
      sourceUrl: String
      altText: String
    }
  `,

  resolvers: {
    Query: {
      // Mimics: query { page(id: "home") { title } }
      page: () => ({
        title: 'Home',
        homepageFields: {
          bannerTitle: 'Professional Services You Can Trust',
          bannerDescription:
            'We deliver high quality solutions tailored to your business needs with years of experience and a dedicated team.',
          bannerButtonText: 'Get a Quote',
          bannerButtonLink: '/contact',
          aboutTitle: 'About Our Company',
          aboutDescription:
            'Founded in 2010, we have been delivering excellence across multiple industries. Our team of experts brings together decades of combined experience to solve complex challenges.',
        },
      }),

      // Mimics: query { services { title excerpt } }
      services: () => [
        {
          id: '1',
          title: 'Web Development',
          excerpt: 'Custom websites and web applications built with modern technologies.',
          featuredImage: {
            node: {
              sourceUrl: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=600&h=400',
              altText: 'Web Development',
            },
          },
        },
        {
          id: '2',
          title: 'Digital Marketing',
          excerpt: 'Strategic marketing campaigns that drive real results for your business.',
          featuredImage: {
            node: {
              sourceUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=600&h=400',
              altText: 'Digital Marketing',
            },
          },
        },
        {
          id: '3',
          title: 'UI/UX Design',
          excerpt: 'Beautiful and intuitive designs that create amazing user experiences.',
          featuredImage: {
            node: {
              sourceUrl: 'https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&q=80&w=600&h=400',
              altText: 'UI UX Design',
            },
          },
        },
      ],
    },
  },
})

const yoga = createYoga({
  schema,
  graphqlEndpoint: '/api/graphql',
})

export async function GET(request) {
  return yoga.handleRequest(request, {})
}

export async function POST(request) {
  return yoga.handleRequest(request, {})
}