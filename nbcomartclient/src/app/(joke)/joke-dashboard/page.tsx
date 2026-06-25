import JokeDashboardClient from './JokeDashboardClient';
import { generateSeo } from '@/utils/seo';
import { textEditorToText } from '@/utils/textEditorToText';
import { JokeTopicType } from '@/types/joke.types';
import { getJokeTopicsApi } from '@/services/joke.api';

type Props = {
  searchParams: {
    page?: string;
    search?: string;
    topic?: string;
  };
};

export async function generateMetadata({ searchParams }: Props) {
  // ================= LOAD TOPICS =================
  const pageParam = Number(searchParams?.page || 1);
  const searchParam = searchParams?.search || '';
  const topicParam = searchParams?.topic || '';

  // ================= LOAD =================
  try {
    const response = await getJokeTopicsApi({
      page: pageParam,
      limit: 1,
      search: searchParam,
    });
    const newTopics = response?.data?.topics || [];
    if (newTopics.length > 0) {
      const selected =
        newTopics.find((t: JokeTopicType) => t.topicId === topicParam) ||
        newTopics[0];

      const jokeData = selected;
      const jokeName =
        `NBComart - ${jokeData?.title} - ${textEditorToText(jokeData?.description)}` ||
        'NBComart';

      const jokeDescription =
        `${jokeData?.adTitle} - 
      ${textEditorToText(jokeData?.adDescription)}` ||
        'NBComart - Nearby Community Marketplace';

      const jokeImage = `${jokeData?.imagelink}` || `${process.env.NEXT_PUBLIC_URL}/nbcomart-logo.png`;

      const jokeUrl = `${process.env.NEXT_PUBLIC_URL}/joke-dashboard?topic=${topicParam}&search=${searchParam}&page=${pageParam}`;

      return generateSeo({
        // BASIC
        title: `${jokeName} | NBComart`,
        description: jokeDescription,

        // URL + IMAGE
        url: jokeUrl,
        image: jokeImage,

        // KEYWORDS
        keywords: [
          jokeName,
          jokeData?.adTitle,
          'NBComart',
          'Joke',
          'Ads',
          'Advertisement',
          'promote shop',
          'promote product',
          'online shop',
          'local marketplace',
          'multivendor ecommerce',
          'buy online',
          'seller store',
          'community marketplace',
        ],

        // AUTHORS
        authors: [
          {
            name: jokeName,
            url: jokeUrl,
          },
        ],

        creator: 'NBComart',

        // ROBOTS
        robots: {
          index: true,
          follow: true,
        },

        // OPEN GRAPH TYPE
        type: 'website',

        // SITE
        siteName: 'NBComart',

        locale: 'en_US',

        // TWITTER
        twitterCard: 'summary_large_image',
      });
    }
  } catch (error) {
    console.log(error);
    return generateSeo({
      title:
        'NBComart – Nearby Marketplace Community & Smart Stock Management Platform',

      description:
        'NBComart is a nearby marketplace community platform with smart stock management, multivendor support, local buying and selling, inventory tracking, and community engagement tools.',
    });
  }
}

export default function JokeDashboard() {
  return <JokeDashboardClient />;
}
