import { Metadata } from "next";

type SeoProps = {
  title: string;
  description: string;

  image?: string;
  url?: string;

  keywords?: string[];

  authors?: {
    name: string;
    url?: string;
  }[];

  creator?: string;

  robots?: {
    index?: boolean;
    follow?: boolean;
  };

  type?: "website" | "article";

  siteName?: string;

  locale?: string;

  twitterCard?:
    | "summary"
    | "summary_large_image";
};

export const generateSeo = ({
  title = 'NBComart – Nearby Marketplace Community & Smart Stock Management Platform',
  description = 'NBComart is a nearby marketplace community platform with smart stock management, multivendor support, local buying and selling, inventory tracking, and community engagement tools.',

  image = "/nbcomart-logo.png",

  url = `${process.env.NEXT_PUBLIC_URL}`,

  keywords = [
    "NBComart",
    "nearby marketplace",
    "community marketplace",
    "smart stock management",
    "inventory management",
    "multivendor ecommerce",
    "online shopping",
    "marketplace platform",
    "local marketplace",
    "seller platform",
    "stock tracking",
    "inventory system",
    "community commerce",
    "buy and sell online",
    "digital marketplace",
    "local shopping",
    "ecommerce platform",
    "warehouse management",
    "retail inventory",
    "business marketplace",
  ],

  authors = [
    {
      name: "NBComart",
    },
  ],

  creator = "NBComart",

  robots = {
    index: true,
    follow: true,
  },

  type = "website",

  siteName = "NBComart",

  locale = "en_US",

  twitterCard = "summary_large_image",
}: SeoProps): Metadata => {

  return {

    // BASIC SEO
    title,
    description,
    keywords,

    authors,
    creator,

    robots,

    metadataBase: new URL(
      `${process.env.NEXT_PUBLIC_URL}`
    ),

    alternates: {
      canonical: url,
    },

    // OPEN GRAPH
    openGraph: {
      title,
      description,

      url,

      siteName,

      locale,

      type,

      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },

    // TWITTER
    twitter: {
      card: twitterCard,

      title,

      description,

      images: [image],

      creator: "@NBComart",
    },

    // EXTRA SEO
    category: "ecommerce",

    applicationName: "NBComart",

    appleWebApp: {
      capable: true,
      title: "NBComart",
      statusBarStyle: "default",
    },

    formatDetection: {
      email: false,
      address: false,
      telephone: false,
    },
  };
};