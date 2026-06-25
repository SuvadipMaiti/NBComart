import ImageCompressorClient from './ImageCompressorClient';
import { generateSeo } from '@/utils/seo';

export async function generateMetadata() {
  try {
    const pageName =
      'Free Online Image Compressor & Resizer. We do not save your images or personal data on our servers.';
    const siteName = 'NBComart';

    const description =
      'Compress and resize JPG, PNG, and WEBP images online for free. Reduce image file size without noticeable quality loss, batch process multiple images, download as ZIP, and enjoy privacy-focused processing. We do not save your images or personal data on our servers.';

    const url = `${process.env.NEXT_PUBLIC_URL}/tool/image-compressor`;

    const image = '/nbcomart-logo.png';

    return generateSeo({
      // BASIC
      title: `${pageName} | ${siteName}`,
      description,

      // URL + IMAGE
      url,
      image,

      // KEYWORDS (SEO optimized for tool)
      keywords: [
        'image compressor',
        'image resizer',
        'compress images online',
        'resize images online',
        'jpg compressor',
        'png compressor',
        'webp compressor',
        'jpg resizer',
        'png resizer',
        'webp resizer',
        'bulk image compressor',
        'bulk image resizer',
        'batch image compression',
        'reduce image size',
        'online image optimizer',
        'photo compressor',
        'free image compressor',
        'free image resizer',
        'privacy image compressor',
        'NBComart tools',
      ],

      // AUTHORS
      authors: [
        {
          name: siteName,
          url,
        },
      ],

      creator: siteName,

      // ROBOTS
      robots: {
        index: true,
        follow: true,
      },

      // OPEN GRAPH
      type: 'website',

      siteName,

      locale: 'en_US',

      // TWITTER
      twitterCard: 'summary_large_image',
    });
  } catch (error) {
    console.log(error);

    return generateSeo({
      title: 'Free Online Image Compressor | NBComart',
      description:
        'Compress JPG, PNG, and WEBP images online for free with fast batch processing and ZIP download support.',
    });
  }
}

export default function ImageCompressor() {
  return <ImageCompressorClient />;
}
