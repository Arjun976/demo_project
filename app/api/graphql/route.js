import { createSchema, createYoga } from 'graphql-yoga'

// This mimics WordPress GraphQL schema and data
const schema = createSchema({
  typeDefs: `
    type Query {
      page(id: String!, idType: String): Page
      services: [Service]
    }

    type Page {
      title: String
      content: String
      homepageFields: HomepageFields
      featuredImage: FeaturedImage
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
      page: (_, { id }) => {
        if (id === 'about') {
          return {
            title: 'About Our Company',
            content: `
              <p>Welcome to our company. We have been providing top-notch services since 2010. Our mission is to empower businesses with innovative technology solutions that drive growth and efficiency.</p>
              <p>Our team consists of industry veterans and creative minds dedicated to excellence. We believe in transparency, integrity, and long-term partnerships with our clients.</p>
              <h3>Our Vision</h3>
              <p>To be the leading provider of digital transformation services globally, recognized for our commitment to quality and customer success.</p>
            `,
            featuredImage: {
              node: {
                sourceUrl: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=1200&h=600',
                altText: 'Our Team Working Together',
              },
            },
          }
        }

        return {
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
        }
      },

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