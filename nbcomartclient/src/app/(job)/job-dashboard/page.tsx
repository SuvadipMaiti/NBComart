import JobDashboardClient from './JobDashboardClient';
import { generateSeo } from '@/utils/seo';
import { textEditorToText } from '@/utils/textEditorToText';
import { JobListingType } from '@/types/job.types';
import { getJobListingsApi } from '@/services/job.api';

type Props = {
  searchParams: {
    page?: string;
    search?: string;
    listing?: string;
  };
};

export async function generateMetadata({ searchParams }: Props) {
  // ================= LOAD LISTINGS =================
  const pageParam = Number(searchParams?.page || 1);
  const searchParam = searchParams?.search || '';
  const listingParam = searchParams?.listing || '';

  // ================= LOAD =================
  try {
    const response = await getJobListingsApi({
      page: pageParam,
      limit: 1,
      search: searchParam,
    });
    const newListings = response?.data?.listings || [];
    if (newListings.length > 0) {
      const selected =
        newListings.find((t: JobListingType) => t.listingId === listingParam) ||
        newListings[0];

      const jobData = selected;
      const jobName =
        `NBComart - ${jobData?.title} - ${textEditorToText(jobData?.description)}` ||
        'NBComart';

      const jobDescription =
        `${jobData?.adTitle} - 
      ${textEditorToText(jobData?.adDescription)}` ||
        'NBComart - Nearby Community Marketplace';

      const jobImage = `${jobData?.imagelink}` || `${process.env.NEXT_PUBLIC_URL}/nbcomart-logo.png`;

      const jobUrl = `${process.env.NEXT_PUBLIC_URL}/job-dashboard?listing=${listingParam}&search=${searchParam}&page=${pageParam}`;

      return generateSeo({
        // BASIC
        title: `${jobName} | NBComart`,
        description: jobDescription,

        // URL + IMAGE
        url: jobUrl,
        image: jobImage,

        // KEYWORDS
        keywords: [
          jobName,
          jobData?.adTitle,
          'NBComart',
          'Job',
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
            name: jobName,
            url: jobUrl,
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

export default function JobDashboard() {
  return <JobDashboardClient />;
}
