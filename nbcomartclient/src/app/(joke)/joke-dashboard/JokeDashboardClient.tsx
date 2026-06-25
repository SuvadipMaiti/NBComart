'use client';

import Image from 'next/image';
import { useEffect, useMemo, useState, KeyboardEvent, useRef } from 'react';

import toast from 'react-hot-toast';

import {
  ChevronLeft,
  ChevronRight,
  Heart,
  Send,
  DeleteIcon,
} from 'lucide-react';

import { useJoke } from '@/hooks/useJoke';

import { JokeTopicType, JokeType } from '@/types/joke.types';

import { getAvatarUrl } from '@/utils/getAvatarUrl';
import { useAuthRole } from '@/hooks/useAuthRole';
import { useSearchParams } from 'next/navigation';
import { useUpdateJokeURL } from '@/utils/updateUrl';
import { JokeShare } from '@/components/ui/JokeShare';
import 'react-quill/dist/quill.snow.css';
import dynamic from 'next/dynamic';
const ReactQuill = dynamic(() => import('react-quill'), { ssr: false });

export default function JokeDashboardClient() {
  const searchParams = useSearchParams();
  const { updateJokeURL } = useUpdateJokeURL();
  const { user, isSeller } = useAuthRole();
  const {
    getJokeTopic,
    getJokeTopics,
    getJokesTopicwise,
    createJoke,
    createJokeTopic,
    updateJokeTopic,
    jokeLike,
    deleteJoke,
    deleteJokeTopic,
  } = useJoke();

  // ================= STATES =================

  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedTopic, setSelectedTopic] = useState<JokeTopicType | null>(
    null,
  );

  const [jokeText, setJokeText] = useState('');

  const [topicTitle, setTopicTitle] = useState('');
  const [topicDescription, setTopicDescription] = useState('');
  const [imagelink, setImagelink] = useState('');

  const [adTitle, setAdTitle] = useState('NBComart Products');

  const [adDescription, setAdDescription] = useState(
    'Discover nearest products and local delivery options',
  );

  const [adLink, setAdLink] = useState('https://nbcomart.com');
  const [topicPage, setTopicPage] = useState(0);
  const [topics, setTopics] = useState<JokeTopicType[]>([]);
  const [pageJoke, setPageJoke] = useState(1);
  const [searchInput, setSearchInput] = useState('');
  const [isEditing, setIsEditing] = useState(false);
  const [editingTopicId, setEditingTopicId] = useState<string | null>(null);

  const [paginationJoke, setPaginationJoke] = useState({
    total: 0,
    page: 1,
    limit: 10,
    pages: 1,
  });
  const listRef = useRef<HTMLDivElement>(null);

  const modules = {
    toolbar: {
      container: [
        ['bold', 'italic', 'underline'],
        ['link', 'image'],
      ],
    },
  };

  // ================= LOAD TOPICS =================
  const searchParam = searchParams.get('search') || '';
  const topicParam = searchParams.get('topic');

  const jokeUrl = `${process.env.NEXT_PUBLIC_URL}/joke-dashboard?topic=${topicParam}&search=${searchParam}`;

  useEffect(() => {
    if (topicParam && topicPage === 0) {
      loadTopic({
        topicId: topicParam,
      });
    }
    if (!topicParam && topicPage === 0) {
      loadTopics({
        currentPage: 1,
        currentSearch: searchParam,
      });
    }
  }, [topicParam, searchParam, topicPage]);

  // ================= LOAD =================
  const loadTopics = async ({
    currentPage = 1,
    currentSearch = '',
  }: {
    currentPage?: number;
    currentSearch?: string;
  }) => {
    try {
      const res = await getJokeTopics({
        page: currentPage,
        limit: 3,
        search: currentSearch,
      });

      const newTopics = res?.data?.topics || [];

      setTopics(newTopics);
      setTopicPage(currentPage);
      setSearchInput(searchParam);

      if (newTopics.length > 0) {
        const firstTopic = newTopics[0];
        setCurrentIndex(0);
        setSelectedTopic(firstTopic);
        await loadTopicJokes(firstTopic._id, 1);
      }
      return '';
    } catch (err) {
      console.log(err);
      toast.error('Failed to load topics');
    }
  };

  const loadTopic = async ({ topicId }: { topicId?: string }) => {
    try {
      if (!topicId) return;

      const topicRes = await getJokeTopic({ topicId });
      const topic = topicRes?.data?.topic;

      if (!topic) {
        toast.error('Topic not found');
        return;
      }
      setTopics([topic]);
      setCurrentIndex(0);
      setSelectedTopic(topic);
      setTopicPage(0);
      await loadTopicJokes(topic._id, 1);
    } catch (err) {
      console.log(err);
      toast.error('Failed to load topic');
    }
  };

  // ================= LOAD TOPIC JOKES =================

  const loadTopicJokes = async (_id: string, currentPage: number) => {
    try {
      const response = await getJokesTopicwise({
        _id,
        page: currentPage,
        limit: paginationJoke.limit,
      });
      const newJokes = response?.data?.jokes || [];
      const newPaginationJoke = response?.data?.pagination;
      setSelectedTopic((prev) =>
        prev
          ? {
              ...prev,
              jokes: newJokes,
            }
          : null,
      );
      setPageJoke(currentPage);
      setPaginationJoke(newPaginationJoke);
    } catch {
      toast.error('Failed to load jokes');
    }
  };

  // ================= SORTED JOKES =================

  const sortedJokes = useMemo(() => {
    return [...(selectedTopic?.jokes || [])].sort(
      (a, b) => (b?.likes?.length || 0) - (a?.likes?.length || 0),
    );
  }, [selectedTopic]);

  // ================= PAGINATION =================
  const nextTopic = async () => {
    const isLastInPage = currentIndex >= topics.length - 1;

    if (isLastInPage) {
      const nextPage = topicPage + 1;

      const res = await getJokeTopics({
        page: nextPage,
        limit: 3,
        search: searchParam,
      });

      const newTopics = res?.data?.topics || [];

      if (newTopics.length === 0) return;

      setTopics(newTopics);
      setTopicPage(nextPage);
      setCurrentIndex(0);

      const firstTopic = newTopics[0];
      setSelectedTopic(firstTopic);

      await loadTopicJokes(firstTopic._id, 1);
      updateJokeURL(searchParam, firstTopic.topicId);
      return;
    }

    const nextIndex = currentIndex + 1;
    const topic = topics[nextIndex];
    setCurrentIndex(nextIndex);
    setSelectedTopic(topic);

    await loadTopicJokes(topic._id, 1);
    updateJokeURL(searchParam, topic?.topicId || '');
  };

  const prevTopic = async () => {
    const isFirstInPage = currentIndex === 0;

    if (isFirstInPage && topicPage > 1) {
      const prevPage = topicPage - 1;

      const res = await getJokeTopics({
        page: prevPage,
        limit: 3,
        search: searchParam,
      });

      const newTopics = res?.data?.topics || [];
      if (newTopics.length === 0) return;

      setTopics(newTopics);
      setTopicPage(prevPage);
      setCurrentIndex(newTopics.length - 1);

      const lastTopic = newTopics[newTopics.length - 1];
      setSelectedTopic(lastTopic);

      await loadTopicJokes(lastTopic._id, 1);
      updateJokeURL(searchParam, lastTopic.topicId);
      return;
    }

    if (currentIndex <= 0) return;

    const prevIndex = currentIndex - 1;
    const topic = topics[prevIndex];

    setCurrentIndex(prevIndex);
    setSelectedTopic(topic);

    await loadTopicJokes(topic._id, 1);
    updateJokeURL(searchParam, topic?.topicId || '');
  };

  // ================= PAGINATION JOKE =================

  const nextPageJoke = async () => {
    if (pageJoke >= paginationJoke.pages) return;
    const newPageJoke = pageJoke + 1;
    if (!selectedTopic?._id) return;
    await loadTopicJokes(selectedTopic._id, newPageJoke);
  };

  const prevPageJoke = async () => {
    if (pageJoke <= 1) return;
    const newPageJoke = pageJoke - 1;
    if (!selectedTopic?._id) return;
    await loadTopicJokes(selectedTopic._id, newPageJoke);
  };

  // ================= SEARCH =================

  const handleSearch = async () => {
    const res = await getJokeTopics({
      page: 1,
      limit: 3,
      search: searchInput.trim(),
    });
    const newTopics = res?.data?.topics || [];
    let firstTopic: JokeTopicType | null = null;
    if (newTopics.length > 0) {
      firstTopic = newTopics[0];
    }
    setTopics(newTopics);
    setTopicPage(1);
    setCurrentIndex(0);
    setSelectedTopic(firstTopic);
    if (firstTopic && firstTopic?._id) {
      await loadTopicJokes(firstTopic._id, 1);
      updateJokeURL(searchInput, firstTopic.topicId || '');
    } else {
      updateJokeURL(searchInput, '');
    }
  };

  // ================= ENTER SEARCH =================

  const handleSearchEnter = async (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();

      await handleSearch();
    }
  };

  // ================= CREATE OR UPDATE TOPIC =================

  const handleCreateOrUpdateTopic = async () => {
    if (!user) {
      toast.error('Please login');
      return;
    }
    if (!isSeller) {
      toast.error('You are not a seller');
      return;
    }

    if (!topicTitle.trim()) {
      toast.error('Topic title required');
      return;
    }

    if (!topicDescription.trim()) {
      toast.error('Topic description required');
      return;
    }

    if (!adTitle.trim()) {
      toast.error('Ads title required');
      return;
    }

    if (!adDescription.trim()) {
      toast.error('Ads description required');
      return;
    }

    if (!adLink.trim()) {
      toast.error('Ads full link required');
      return;
    }

    try {
      if (isEditing && editingTopicId) {
        // UPDATE
        await updateJokeTopic({
          _id: editingTopicId,
          title: topicTitle,
          description: topicDescription,
          imagelink: imagelink,
          adTitle,
          adDescription,
          adLink,
        });

        toast.success('Topic updated');
      } else {
        // CREATE
        await createJokeTopic({
          title: topicTitle,
          description: topicDescription,
          imagelink: imagelink,
          adTitle,
          adDescription,
          adLink,
        });

        toast.success('Topic created');
      }

      // RESET
      setIsEditing(false);
      setEditingTopicId(null);

      setTopicTitle('');
      setTopicDescription('');
      setImagelink('');
      setAdTitle('');
      setAdDescription('');
      setAdLink('');

      await loadTopics({
        currentPage: 1,
        currentSearch: searchParam,
      });
    } catch (err: unknown) {
      const error = err as {
        message?: string;
      };

      toast.error(error.message ?? 'Error');
    }
  };

  // ================= EDIT TOPIC =================

  const handleEditTopic = (topic: JokeTopicType) => {
    setIsEditing(true);
    setEditingTopicId(topic._id);

    setTopicTitle(topic.title || '');
    setTopicDescription(topic.description || '');
    setImagelink(topic.imagelink || '');
    setAdTitle(topic.adTitle || '');
    setAdDescription(topic.adDescription || '');
    setAdLink(topic.adLink || '');

    listRef.current?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
  };

  // ================= CREATE JOKE =================

  const handleCreateJoke = async () => {
    if (!user) {
      toast.error('Login first');
      return;
    }
    if (!jokeText.trim() || !selectedTopic) return;

    try {
      await createJoke({
        _id: selectedTopic._id,
        joke: jokeText,
      });

      setJokeText('');

      await loadTopicJokes(selectedTopic._id, 1);

      toast.success('Joke posted successfully');
    } catch {
      toast.error('Failed to post joke');
    }
  };

  // ================= LIKE JOKE =================

  const handleLikeJoke = async (jokeId: string) => {
    if (!user) {
      toast.error('Please login first');
      return;
    }
    try {
      await jokeLike(jokeId);

      if (selectedTopic) {
        await loadTopicJokes(selectedTopic._id, 1);
      }
    } catch {
      toast.error('Failed to like joke');
    }
  };

  // ================= DELETE TOPIC =================

  const handleDeleteTopic = async (id: string) => {
    try {
      await deleteJokeTopic(id);

      toast.success('Topic deleted');

      await loadTopics({
        currentPage: 1,
        currentSearch: searchParam,
      });
    } catch {
      toast.error('Failed to delete topic');
    }
  };

  // ================= DELETE JOKE =================

  const handleDeleteJoke = async (jokeId: string) => {
    if (!user) {
      toast.error('Please login first');
      return;
    }
    try {
      await deleteJoke(jokeId);

      if (selectedTopic) {
        await loadTopicJokes(selectedTopic._id, 1);
      }

      toast.success('Joke deleted successfully');
    } catch {
      toast.error('Failed to delete joke');
    }
  };

  return (
    <section className="min-h-screen bg-black px-3 py-4 text-white sm:px-4 sm:py-6">
      <div className="mx-auto max-w-5xl space-y-6">
        {/* ================= HEADER ================= */}

        <div className="sticky top-0 z-50 rounded-2xl border border-white/10 bg-black/90 backdrop-blur">
          <div className="flex items-center justify-center px-4 py-5">
            <div className="text-center">
              <h1 className="text-2xl font-black text-orange-400 sm:text-3xl">
                NBComart
              </h1>

              <p className="text-xs text-white/70 sm:text-sm">
                Jokes Community
              </p>
            </div>
          </div>
        </div>
        {/* SEARCH */}
        <div className="sticky top-0 z-10 border-b border-white/10 bg-black/70 p-3 backdrop-blur">
          <div className="flex gap-2">
            <input
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              onKeyDown={handleSearchEnter}
              placeholder="Search topics..."
              className="w-full rounded bg-white/10 p-2 text-sm text-white outline-none"
            />

            <button
              onClick={handleSearch}
              className="rounded bg-orange-500 px-4 text-sm font-semibold text-black transition hover:bg-orange-400"
            >
              Search
            </button>
          </div>
        </div>
        {/* ================= TOPIC SECTION ================= */}

        <div className="overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03]">
          <div className="space-y-5 p-4 sm:p-6 md:p-8">
            {/* TITLE */}

            <div className="space-y-3 text-center">
              <h2 className="text-2xl font-bold sm:text-4xl md:text-5xl">
                {selectedTopic?.title}
              </h2>
              {selectedTopic?.description && (
                <div
                  className="reactquill-description mx-auto mt-4 max-w-3xl text-start text-white/80"
                  dangerouslySetInnerHTML={{
                    __html: selectedTopic.description,
                  }}
                />
              )}

              {selectedTopic?.imagelink && (
                <div className="relative mx-auto mt-4 w-full max-w-3xl overflow-hidden rounded-3xl border border-orange-400/20 bg-black">
                  <Image
                    src={selectedTopic?.imagelink || '/nbcomart-logo.png'}
                    alt="topic image"
                    width={1200}
                    height={1200}
                    className="block w-full h-auto object-cover"
                    sizes="(max-width: 768px) 100vw, 768px"
                  />
                </div>
              )}
              {user &&
                isSeller &&
                selectedTopic &&
                selectedTopic?.createdBy?._id === user._id && (
                  <div className="flex justify-center gap-3 mt-3">
                    <button
                      onClick={() => handleEditTopic(selectedTopic)}
                      className="px-4 py-2 rounded-lg bg-blue-500 text-black font-semibold hover:bg-blue-400"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => handleDeleteTopic(selectedTopic._id)}
                      className="px-4 py-2 rounded-lg bg-red-500 text-black font-semibold hover:bg-red-400"
                    >
                      Delete
                    </button>
                  </div>
                )}
              <p className="text-xs text-white/60 sm:text-sm md:text-base">
                Swipe left / right or use buttons to change topics
              </p>
            </div>

            {/* TOPIC BUTTONS */}

            {/* FLOATING TOPIC NAVIGATION */}

            <button
              onClick={prevTopic}
              // disabled={currentIndex === 0}
              className="
    fixed left-3 top-1/2 z-[100]
    -translate-y-1/2
    h-14 w-14
    rounded-full
    bg-black/80 backdrop-blur
    border border-orange-500/30
    flex items-center justify-center
    hover:bg-orange-500 hover:text-black
    transition-all
    disabled:opacity-30
  "
            >
              <ChevronLeft className="h-7 w-7" />
            </button>

            <button
              onClick={nextTopic}
              // disabled={currentIndex === topics.length - 1}
              className="
    fixed right-3 top-1/2 z-[100]
    -translate-y-1/2
    h-14 w-14
    rounded-full
    bg-black/80 backdrop-blur
    border border-orange-500/30
    flex items-center justify-center
    hover:bg-orange-500 hover:text-black
    transition-all
    disabled:opacity-30
  "
            >
              <ChevronRight className="h-7 w-7" />
            </button>
          </div>
        </div>

        {/* ================= CREATE TOPIC ================= */}
        {user && isSeller && (
          <div
            ref={listRef}
            className="rounded-3xl border border-white/10 bg-black/40 p-4 md:p-6"
          >
            <div className="mb-5 flex items-center justify-between gap-3">
              <div>
                {isEditing ? (
                  <h3 className="text-2xl font-bold text-orange-400">
                    Editing Joke Topic
                  </h3>
                ) : (
                  <h3 className="text-2xl font-bold text-orange-400">
                    Create Joke Topic
                  </h3>
                )}
                <p className="mt-1 text-sm text-white/60">
                  Create topic, upload advertisement and promote products.
                </p>
              </div>
            </div>

            <div className="space-y-4">
              {/* TOPIC TITLE */}

              <div>
                <label className="mb-2 block text-sm font-medium text-white/70">
                  Topic Title
                </label>

                <input
                  type="text"
                  value={topicTitle}
                  onChange={(e) => setTopicTitle(e.target.value)}
                  placeholder="Funny Delivery Jokes 😂"
                  className="h-14 w-full rounded-2xl border border-white/10 bg-black/50 px-5 text-sm text-white outline-none transition placeholder:text-white/30 focus:border-orange-400"
                />
              </div>
              <div>
                <label className="mb-2 block text-sm font-medium text-white/70">
                  Topic Description
                </label>

                <ReactQuill
                  theme="snow"
                  value={topicDescription}
                  onChange={(value) => setTopicDescription(value)}
                  modules={modules}
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-white/70">
                  Topic Image Link
                </label>

                <input
                  type="text"
                  value={imagelink}
                  onChange={(e) => setImagelink(e.target.value)}
                  placeholder="Topic Image full link"
                  className="h-14 w-full rounded-2xl border border-white/10 bg-black/50 px-5 text-sm text-white outline-none transition placeholder:text-white/30 focus:border-orange-400"
                />
              </div>

              {/* AD TITLE */}

              <div>
                <label className="mb-2 block text-sm font-medium text-white/70">
                  Advertisement Title
                </label>

                <input
                  type="text"
                  value={adTitle}
                  onChange={(e) => setAdTitle(e.target.value)}
                  placeholder="NB Store Mega Sale"
                  className="h-14 w-full rounded-2xl border border-white/10 bg-black/50 px-5 text-sm text-white outline-none transition placeholder:text-white/30 focus:border-orange-400"
                />
              </div>

              {/* AD DESCRIPTION */}

              <div>
                <label className="mb-2 block text-sm font-medium text-white/70">
                  Advertisement Description
                </label>

                <textarea
                  value={adDescription}
                  onChange={(e) => setAdDescription(e.target.value)}
                  placeholder="Write advertisement details..."
                  rows={4}
                  className="w-full rounded-2xl border border-white/10 bg-black/50 p-5 text-sm text-white outline-none transition placeholder:text-white/30 focus:border-orange-400"
                />
              </div>

              {/* AD LINK */}

              <div>
                <label className="mb-2 block text-sm font-medium text-white/70">
                  Advertisement Link
                </label>

                <input
                  type="url"
                  value={adLink}
                  onChange={(e) => setAdLink(e.target.value)}
                  placeholder="https://nbcomart.com"
                  className="h-14 w-full rounded-2xl border border-white/10 bg-black/50 px-5 text-sm text-white outline-none transition placeholder:text-white/30 focus:border-orange-400"
                />
              </div>

              {/* BUTTON */}

              <div className="flex justify-end pt-2">
                <button
                  onClick={handleCreateOrUpdateTopic}
                  className="rounded-xl bg-orange-500 px-6 py-3 text-sm font-semibold text-black transition hover:bg-orange-400"
                >
                  {isEditing ? 'Update Topic' : 'Create Topic'}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ================= POST JOKE ================= */}

        <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-4 sm:p-5">
          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full border border-white/10">
              <Image
                src={
                  user?.avatar
                    ? getAvatarUrl(user.avatar)
                    : '/nbcomart-logo.png'
                }
                alt="user"
                fill
                className="object-cover"
              />
            </div>
            <div className="min-w-0 flex-1">
              <ReactQuill
                theme="snow"
                value={jokeText}
                onChange={setJokeText}
                modules={modules}
                placeholder="Share your funny joke... 😄"
                className="reactquill-editor"
              />
            </div>
            <button
              onClick={handleCreateJoke}
              className="flex h-12 items-center justify-center gap-2 rounded-xl bg-orange-500 px-5 text-sm font-semibold text-black transition hover:bg-orange-400"
            >
              <Send className="h-4 w-4" />
              Post
            </button>
          </div>
        </div>

        {/* ================= JOKES BOX ================= */}

        <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-3 sm:p-4">
          <div className="h-[650px] overflow-hidden rounded-2xl border border-white/10 bg-black/30">
            {/* HEADER */}

            <div className="sticky top-0 z-20 flex items-center justify-center border-b border-white/10 bg-black/90 px-4 py-4 backdrop-blur">
              <div>
                <h3 className="text-lg font-bold text-orange-400 sm:text-xl">
                  🔥 Most Liked Jokes
                </h3>

                <p className="text-xs text-white/50 sm:text-sm">
                  Scroll jokes inside this section
                </p>
              </div>
            </div>

            {/* JOKES */}

            <div className="h-[calc(650px-78px)] space-y-4 overflow-y-auto p-3 sm:p-4">
              {sortedJokes.map((joke: JokeType, index) => (
                <div
                  key={joke._id}
                  className="overflow-hidden rounded-3xl border border-white/10 bg-black/50 transition hover:border-orange-400/40"
                >
                  <div className="space-y-5 p-4 sm:p-5 md:p-6">
                    {/* TOP */}

                    <div className="flex items-start justify-between gap-3">
                      <div className="flex min-w-0 items-center gap-3">
                        <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full border border-white/10 sm:h-14 sm:w-14">
                          <Image
                            src={
                              joke?.user?.avatar
                                ? getAvatarUrl(joke.user.avatar)
                                : '/nbcomart-logo.png'
                            }
                            alt={joke?.user?.name || 'User'}
                            fill
                            className="object-cover"
                          />
                        </div>

                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            <h4 className="truncate text-sm font-semibold sm:text-lg">
                              {joke?.user?.name}
                            </h4>

                            <span className="rounded-full bg-orange-500/10 px-2 py-1 text-[10px] font-semibold text-orange-300">
                              #{index + 1}
                            </span>
                          </div>

                          <p className="text-xs text-white/50 sm:text-sm">
                            {joke?.createdAt
                              ? new Date(joke.createdAt).toLocaleString()
                              : ''}
                          </p>
                        </div>
                      </div>
                      {user && joke && user._id === joke?.user?._id && (
                        <button
                          onClick={() => handleDeleteJoke(joke._id)}
                          className="rounded-lg border border-white/10 p-2 transition hover:border-red-400 hover:text-red-400"
                        >
                          <DeleteIcon className="h-4 w-4 sm:h-5 sm:w-5" />
                        </button>
                      )}
                    </div>

                    {/* JOKE */}

                    <div className="rounded-2xl border border-white/5 bg-black/40 p-4 sm:p-5">
                      {joke?.joke && (
                        <div
                          className="whitespace-pre-line break-words text-sm leading-7 text-white/90 sm:text-lg sm:leading-8 md:text-2xl md:leading-[1.8]"
                          dangerouslySetInnerHTML={{
                            __html: joke.joke,
                          }}
                        />
                      )}
                    </div>

                    {/* ACTIONS */}

                    <div className="flex flex-wrap items-center justify-between gap-4">
                      <div className="flex items-center gap-3 sm:gap-5">
                        <button
                          onClick={() => handleLikeJoke(joke._id)}
                          className="flex items-center gap-2 rounded-xl border border-orange-400/20 bg-orange-500/10 px-4 py-2 text-orange-400 transition hover:bg-orange-500/20"
                        >
                          {joke?.likes?.length > 0 ? (
                            <Heart className="h-5 w-5 sm:h-6 sm:w-6 text-red-500" />
                          ) : (
                            <Heart className="h-5 w-5 sm:h-6 sm:w-6" />
                          )}
                          <span className="text-sm font-semibold sm:text-lg">
                            {joke?.likes?.length || 0}
                          </span>
                        </button>

                        <JokeShare
                          jokeUrl={jokeUrl}
                          joke={joke}
                          topic={selectedTopic}
                        />
                      </div>

                      <span className="text-xs text-white/40 sm:text-sm">
                        Community Joke
                      </span>
                    </div>
                  </div>
                </div>
              ))}

              {sortedJokes.length === 0 && (
                <div className="flex h-full items-center justify-center text-center text-sm text-white/40">
                  No jokes found
                </div>
              )}
            </div>
          </div>

          {/* PAGINATION */}

          <div className="mt-5 flex flex-wrap items-center justify-center gap-3 rounded-2xl border border-white/10 bg-black/40 px-4 py-4">
            <button
              onClick={prevPageJoke}
              disabled={pageJoke === 1}
              className="flex items-center gap-2 rounded-xl border border-white/10 bg-black/40 px-5 py-3 text-sm transition hover:border-orange-400 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronLeft className="h-5 w-5" />
              Prev
            </button>
            <button
              onClick={nextPageJoke}
              disabled={pageJoke === paginationJoke.pages}
              className="flex items-center gap-2 rounded-xl border border-white/10 bg-black/40 px-5 py-3 text-sm transition hover:border-orange-400 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Next
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* ================= ADVERTISEMENT ================= */}

        {selectedTopic &&
          (selectedTopic?.adTitle ||
            selectedTopic?.adDescription ||
            selectedTopic?.adLink) && (
            <div className="overflow-hidden rounded-3xl border border-orange-500/20 bg-orange-500/10">
              <div className="grid gap-0 lg:grid-cols-2">
                {/* LEFT CONTENT */}

                <div className="flex flex-col justify-between space-y-6 p-5 md:p-8">
                  <div className="space-y-4">
                    <span className="inline-flex w-fit rounded-full border border-orange-400/30 bg-orange-500/10 px-3 py-1 text-xs font-semibold text-orange-400">
                      Sponsored
                    </span>

                    <h3 className="text-2xl font-bold md:text-4xl">
                      {selectedTopic?.adTitle || 'Promote Your Shop & Products'}
                    </h3>

                    <p className="text-sm leading-7 text-white/70 md:text-base">
                      {selectedTopic?.adDescription ||
                        'Advertise your local business, products and services to nearby community users.'}
                    </p>
                  </div>

                  {/* BUTTON */}

                  {selectedTopic?.adLink && (
                    <div className="flex flex-wrap gap-3">
                      <a
                        href={selectedTopic.adLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-xl bg-orange-500 px-5 py-3 text-sm font-semibold text-black transition hover:bg-orange-400"
                      >
                        Visit Sponsored Link
                        <ChevronRight className="h-4 w-4" />
                      </a>
                    </div>
                  )}
                </div>

                {/* RIGHT PREVIEW */}

                <div className="relative min-h-[280px] border-t border-white/10 lg:border-l lg:border-t-0">
                  {selectedTopic?.adLink ? (
                    <iframe
                      src={selectedTopic.adLink}
                      title="Sponsored Content"
                      className="h-full min-h-[280px] w-full bg-white"
                    />
                  ) : (
                    <div className="flex h-full min-h-[280px] items-center justify-center bg-black/30 text-sm text-white/40">
                      No Advertisement Preview
                    </div>
                  )}

                  {/* OVERLAY */}

                  <div className="absolute left-4 top-4 rounded-full bg-black/80 px-3 py-1 text-xs font-semibold text-orange-400 backdrop-blur">
                    Sponsored Preview
                  </div>
                </div>
              </div>
            </div>
          )}
      </div>
    </section>
  );
}
