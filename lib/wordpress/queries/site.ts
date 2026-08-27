export const GET_SITE_INFO = `
  query GetSiteInfo {
    generalSettings {
      title
      description
      url
    }

    pages(first: 20) {
      nodes {
        id
        databaseId
        title
        slug
        uri
      }
    }
  }
`;