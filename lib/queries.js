import { gql } from '@apollo/client'

// This is exactly how you'd query real WordPress WPGraphQL
export const GET_HOMEPAGE_DATA = gql`
  query GetHomepageData {
    page(id: "home") {
      title
      homepageFields {
        bannerTitle
        bannerDescription
        bannerButtonText
        bannerButtonLink
        aboutTitle
        aboutDescription
      }
    }
    services {
      id
      title
      excerpt
      featuredImage {
        node {
          sourceUrl
          altText
        }
      }
    }
  }
`

export const GET_ABOUT_PAGE_DATA = gql`
  query GetAboutPageData {
    page(id: "about", idType: "URI") {
      title
      content
      featuredImage {
        node {
          sourceUrl
          altText
        }
      }
    }
  }
`