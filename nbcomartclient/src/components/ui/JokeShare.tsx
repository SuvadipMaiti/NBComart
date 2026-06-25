import { JokeType, JokeTopicType } from '@/types/joke.types';
import { textEditorToText } from '@/utils/textEditorToText';
import toast from 'react-hot-toast';
import {
  WhatsappShareButton,
  TwitterShareButton,
  WhatsappIcon,
  TwitterIcon,
} from 'react-share';

export const JokeShare = ({
  jokeUrl,
  joke,
  topic,
}: {
  jokeUrl: string;
  joke: JokeType;
  topic: JokeTopicType | null;
}) => {
  const shareUrl = jokeUrl;

  const emojis = ['😂', '🤣', '😆', '😜'];
  const randomEmoji = emojis[Math.floor(Math.random() * emojis.length)];

  const title = `${randomEmoji} ${textEditorToText(joke.joke)}

🔥 ${topic?.title}

🔥 ${textEditorToText(topic?.description)}

👉 Tap to read more:
${shareUrl}

🤣 NBComart
`;

  const copyJoke = async () => {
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
        onClick={copyJoke}
        className="flex items-center justify-center h-8 px-3 rounded-full bg-orange-500 text-black text-xs font-semibold hover:bg-orange-400 transition"
      >
        Copy
      </button>
    </div>
  );
};
