import { JobResponseType, JobListingType } from '@/types/job.types';
import { textEditorToText } from '@/utils/textEditorToText';
import toast from 'react-hot-toast';
import {
  WhatsappShareButton,
  TwitterShareButton,
  WhatsappIcon,
  TwitterIcon,
} from 'react-share';

export const JobShare = ({
  jobResponseUrl,
  jobResponse,
  listing,
}: {
  jobResponseUrl: string;
  jobResponse: JobResponseType;
  listing: JobListingType | null;
}) => {
  const shareUrl = jobResponseUrl;

  const emojis = ['😊', '🙂'];
  const randomEmoji = emojis[Math.floor(Math.random() * emojis.length)];

  const title = `${randomEmoji} ${textEditorToText(jobResponse.jobResponse)}

🔥 ${listing?.title}

🔥 ${textEditorToText(listing?.description)}

👉 Tap to read more:
${shareUrl}

🙂 NBComart
`;

  const copyJob = async () => {
    try {
      await navigator.clipboard.writeText(title);
      toast.success('Copied');
    } catch {
      toast.error('Failed to copy');
    }
  };

  return (
    <div className="flex items-center gap-2">
      <WhatsappShareButton url={shareUrl} title={title}>
        <WhatsappIcon size={32} round />
      </WhatsappShareButton>

      <TwitterShareButton url={shareUrl} title={title}>
        <TwitterIcon size={32} round />
      </TwitterShareButton>
      <button
        onClick={copyJob}
        className="flex items-center justify-center h-8 px-3 rounded-full bg-orange-500 text-black text-xs font-semibold hover:bg-orange-400 transition"
      >
        Copy
      </button>
    </div>
  );
};
