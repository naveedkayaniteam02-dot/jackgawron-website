export type WordPressPage = {
  id: string;
  databaseId: number;
  title: string;
  slug: string;
  uri: string;
};

export type SiteInfoQuery = {
  generalSettings: {
    title: string;
    description: string;
    url: string;
  };
  pages: {
    nodes: WordPressPage[];
  };
};