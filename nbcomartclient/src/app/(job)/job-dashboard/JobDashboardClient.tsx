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

import { useJob } from '@/hooks/useJob';

import { JobListingType, JobResponseType } from '@/types/job.types';

import { getAvatarUrl } from '@/utils/getAvatarUrl';
import { useAuthRole } from '@/hooks/useAuthRole';
import { useSearchParams } from 'next/navigation';
import { useUpdateJobURL } from '@/utils/updateUrl';
import { JobShare } from '@/components/ui/JobShare';
import 'react-quill/dist/quill.snow.css';
import dynamic from 'next/dynamic';
const ReactQuill = dynamic(() => import('react-quill'), { ssr: false });

export default function JobDashboardClient() {
  const searchParams = useSearchParams();
  const { updateJobURL } = useUpdateJobURL();
  const { user, isSeller } = useAuthRole();
  const {
    getJobListing,
    getJobListings,
    getJobsListingwise,
    createJobResponse,
    createJobListing,
    updateJobListing,
    jobResponseLike,
    deleteJobResponse,
    deleteJobListing,
  } = useJob();

  // ================= STATES =================

  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedListing, setSelectedListing] = useState<JobListingType | null>(
    null,
  );

  const [jobResponseText, setJobResponseText] = useState('');

  const [listingTitle, setListingTitle] = useState('');
  const [listingDescription, setListingDescription] = useState('');
  const [imagelink, setImagelink] = useState('');

  const [adTitle, setAdTitle] = useState('NBComart Products');

  const [adDescription, setAdDescription] = useState(
    'Discover nearest products and local delivery options',
  );

  const [adLink, setAdLink] = useState('https://nbcomart.com');
  const [listingPage, setListingPage] = useState(0);
  const [listings, setListings] = useState<JobListingType[]>([]);
  const [pageJob, setPageJob] = useState(1);
  const [searchInput, setSearchInput] = useState('');
  const [isEditing, setIsEditing] = useState(false);
  const [editingListingId, setEditingListingId] = useState<string | null>(null);

  const [paginationJob, setPaginationJob] = useState({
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

  // ================= LOAD LISTINGS =================
  const searchParam = searchParams.get('search') || '';
  const listingParam = searchParams.get('listing');

  const jobResponseUrl = `${process.env.NEXT_PUBLIC_URL}/job-dashboard?listing=${listingParam}&search=${searchParam}`;

  useEffect(() => {
    if (listingParam && listingPage === 0) {
      loadListing({
        listingId: listingParam,
      });
    }
    if (!listingParam && listingPage === 0) {
      loadListings({
        currentPage: 1,
        currentSearch: searchParam,
      });
    }
  }, [listingParam, searchParam, listingPage]);

  // ================= LOAD =================
  const loadListings = async ({
    currentPage = 1,
    currentSearch = '',
  }: {
    currentPage?: number;
    currentSearch?: string;
  }) => {
    try {
      const res = await getJobListings({
        page: currentPage,
        limit: 3,
        search: currentSearch,
      });

      const newListings = res?.data?.listings || [];

      setListings(newListings);
      setListingPage(currentPage);
      setSearchInput(searchParam);

      if (newListings.length > 0) {
        const firstListing = newListings[0];
        setCurrentIndex(0);
        setSelectedListing(firstListing);
        await loadListingJobs(firstListing._id, 1);
      }
      return '';
    } catch (err) {
      console.log(err);
      toast.error('Failed to load listings');
    }
  };

  const loadListing = async ({ listingId }: { listingId?: string }) => {
    try {
      if (!listingId) return;

      const listingRes = await getJobListing({ listingId });
      const listing = listingRes?.data?.listing;

      if (!listing) {
        toast.error('Listing not found');
        return;
      }
      setListings([listing]);
      setCurrentIndex(0);
      setSelectedListing(listing);
      setListingPage(0);
      await loadListingJobs(listing._id, 1);
    } catch (err) {
      console.log(err);
      toast.error('Failed to load listing');
    }
  };

  // ================= LOAD LISTING JOBS =================

  const loadListingJobs = async (_id: string, currentPage: number) => {
    try {
      const response = await getJobsListingwise({
        _id,
        page: currentPage,
        limit: paginationJob.limit,
      });
      const newJobResponses = response?.data?.jobResponses || [];
      const newPaginationJob = response?.data?.pagination;
      setSelectedListing((prev) =>
        prev
          ? {
              ...prev,
              jobResponses: newJobResponses,
            }
          : null,
      );
      setPageJob(currentPage);
      setPaginationJob(newPaginationJob);
    } catch {
      toast.error('Failed to load job respons');
    }
  };

  // ================= SORTED JOB Responses =================

  const sortedJobResponses = useMemo(() => {
    return [...(selectedListing?.jobResponses || [])].sort(
      (a, b) => (b?.likes?.length || 0) - (a?.likes?.length || 0),
    );
  }, [selectedListing]);

  // ================= PAGINATION =================
  const nextListing = async () => {
    const isLastInPage = currentIndex >= listings.length - 1;

    if (isLastInPage) {
      const nextPage = listingPage + 1;

      const res = await getJobListings({
        page: nextPage,
        limit: 3,
        search: searchParam,
      });

      const newListings = res?.data?.listings || [];

      if (newListings.length === 0) return;

      setListings(newListings);
      setListingPage(nextPage);
      setCurrentIndex(0);

      const firstListing = newListings[0];
      setSelectedListing(firstListing);

      await loadListingJobs(firstListing._id, 1);
      updateJobURL(searchParam, firstListing.listingId);
      return;
    }

    const nextIndex = currentIndex + 1;
    const listing = listings[nextIndex];
    setCurrentIndex(nextIndex);
    setSelectedListing(listing);

    await loadListingJobs(listing._id, 1);
    updateJobURL(searchParam, listing?.listingId || '');
  };

  const prevListing = async () => {
    const isFirstInPage = currentIndex === 0;

    if (isFirstInPage && listingPage > 1) {
      const prevPage = listingPage - 1;

      const res = await getJobListings({
        page: prevPage,
        limit: 3,
        search: searchParam,
      });

      const newListings = res?.data?.listings || [];
      if (newListings.length === 0) return;

      setListings(newListings);
      setListingPage(prevPage);
      setCurrentIndex(newListings.length - 1);

      const lastListing = newListings[newListings.length - 1];
      setSelectedListing(lastListing);

      await loadListingJobs(lastListing._id, 1);
      updateJobURL(searchParam, lastListing.listingId);
      return;
    }

    if (currentIndex <= 0) return;

    const prevIndex = currentIndex - 1;
    const listing = listings[prevIndex];

    setCurrentIndex(prevIndex);
    setSelectedListing(listing);

    await loadListingJobs(listing._id, 1);
    updateJobURL(searchParam, listing?.listingId || '');
  };

  // ================= PAGINATION JOB =================

  const nextPageJob = async () => {
    if (pageJob >= paginationJob.pages) return;
    const newPageJob = pageJob + 1;
    if (!selectedListing?._id) return;
    await loadListingJobs(selectedListing._id, newPageJob);
  };

  const prevPageJob = async () => {
    if (pageJob <= 1) return;
    const newPageJob = pageJob - 1;
    if (!selectedListing?._id) return;
    await loadListingJobs(selectedListing._id, newPageJob);
  };

  // ================= SEARCH =================

  const handleSearch = async () => {
    const res = await getJobListings({
      page: 1,
      limit: 3,
      search: searchInput.trim(),
    });
    const newListings = res?.data?.listings || [];
    let firstListing: JobListingType | null = null;
    if (newListings.length > 0) {
      firstListing = newListings[0];
    }
    setListings(newListings);
    setListingPage(1);
    setCurrentIndex(0);
    setSelectedListing(firstListing);
    if (firstListing && firstListing?._id) {
      await loadListingJobs(firstListing._id, 1);
      updateJobURL(searchInput, firstListing.listingId || '');
    } else {
      updateJobURL(searchInput, '');
    }
  };

  // ================= ENTER SEARCH =================

  const handleSearchEnter = async (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();

      await handleSearch();
    }
  };

  // ================= CREATE OR UPDATE LISTING =================

  const handleCreateOrUpdateListing = async () => {
    if (!user) {
      toast.error('Please login');
      return;
    }
    if (!isSeller) {
      toast.error('You are not a seller');
      return;
    }

    if (!listingTitle.trim()) {
      toast.error('Listing title required');
      return;
    }

    if (!listingDescription.trim()) {
      toast.error('Listing description required');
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
      if (isEditing && editingListingId) {
        // UPDATE
        await updateJobListing({
          _id: editingListingId,
          title: listingTitle,
          description: listingDescription,
          imagelink: imagelink,
          adTitle,
          adDescription,
          adLink,
        });

        toast.success('Listing updated');
      } else {
        // CREATE
        await createJobListing({
          title: listingTitle,
          description: listingDescription,
          imagelink: imagelink,
          adTitle,
          adDescription,
          adLink,
        });

        toast.success('Listing created');
      }

      // RESET
      setIsEditing(false);
      setEditingListingId(null);

      setListingTitle('');
      setListingDescription('');
      setImagelink('');
      setAdTitle('');
      setAdDescription('');
      setAdLink('');

      await loadListings({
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

  // ================= EDIT LISTING =================

  const handleEditListing = (listing: JobListingType) => {
    setIsEditing(true);
    setEditingListingId(listing._id);

    setListingTitle(listing.title || '');
    setListingDescription(listing.description || '');
    setImagelink(listing.imagelink || '');
    setAdTitle(listing.adTitle || '');
    setAdDescription(listing.adDescription || '');
    setAdLink(listing.adLink || '');

    listRef.current?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
  };

  // ================= CREATE JOB RESPONSE =================

  const handleCreateJobResponse = async () => {
    if (!user) {
      toast.error('Login first');
      return;
    }
    if (!jobResponseText.trim() || !selectedListing) return;

    try {
      await createJobResponse({
        _id: selectedListing._id,
        jobResponse: jobResponseText,
      });

      setJobResponseText('');

      await loadListingJobs(selectedListing._id, 1);

      toast.success('Job response posted successfully');
    } catch {
      toast.error('Failed to post response job');
    }
  };

  // ================= LIKE JOB respons =================

  const handleLikeJobResponse = async (jobResponseId: string) => {
    if (!user) {
      toast.error('Please login first');
      return;
    }
    try {
      await jobResponseLike(jobResponseId);

      if (selectedListing) {
        await loadListingJobs(selectedListing._id, 1);
      }
    } catch {
      toast.error('Failed to like job respons');
    }
  };

  // ================= DELETE LISTING =================

  const handleDeleteListing = async (id: string) => {
    try {
      await deleteJobListing(id);

      toast.success('Listing deleted');

      await loadListings({
        currentPage: 1,
        currentSearch: searchParam,
      });
    } catch {
      toast.error('Failed to delete listing');
    }
  };

  // ================= DELETE JOB RESPONSE =================

  const handleDeleteJobResponse = async (jobId: string) => {
    if (!user) {
      toast.error('Please login first');
      return;
    }
    try {
      await deleteJobResponse(jobId);

      if (selectedListing) {
        await loadListingJobs(selectedListing._id, 1);
      }

      toast.success('Job response deleted successfully');
    } catch {
      toast.error('Failed to delete job response');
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
                Jobs Community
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
              placeholder="Search listings..."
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
        {/* ================= LISTING SECTION ================= */}

        <div className="overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03]">
          <div className="space-y-5 p-4 sm:p-6 md:p-8">
            {/* TITLE */}

            <div className="space-y-3 text-center">
              <h2 className="text-2xl font-bold sm:text-4xl md:text-5xl">
                {selectedListing?.title}
              </h2>
              {selectedListing?.description && (
                <div
                  className="reactquill-description mx-auto mt-4 max-w-3xl text-start text-white/80"
                  dangerouslySetInnerHTML={{
                    __html: selectedListing.description,
                  }}
                />
              )}

              {selectedListing?.imagelink && (
                <div className="relative mx-auto mt-4 w-full max-w-3xl overflow-hidden rounded-3xl border border-orange-400/20 bg-black">
                  <Image
                    src={selectedListing?.imagelink || '/nbcomart-logo.png'}
                    alt="listing image"
                    width={1200}
                    height={1200}
                    className="block w-full h-auto object-cover"
                    sizes="(max-width: 768px) 100vw, 768px"
                  />
                </div>
              )}
              {user &&
                isSeller &&
                selectedListing &&
                selectedListing?.createdBy?._id === user._id && (
                  <div className="flex justify-center gap-3 mt-3">
                    <button
                      onClick={() => handleEditListing(selectedListing)}
                      className="px-4 py-2 rounded-lg bg-blue-500 text-black font-semibold hover:bg-blue-400"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => handleDeleteListing(selectedListing._id)}
                      className="px-4 py-2 rounded-lg bg-red-500 text-black font-semibold hover:bg-red-400"
                    >
                      Delete
                    </button>
                  </div>
                )}
              <p className="text-xs text-white/60 sm:text-sm md:text-base">
                Swipe left / right or use buttons to change listings
              </p>
            </div>

            {/* LISTING BUTTONS */}

            {/* FLOATING LISTING NAVIGATION */}

            <button
              onClick={prevListing}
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
              onClick={nextListing}
              // disabled={currentIndex === listings.length - 1}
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

        {/* ================= CREATE LISTING ================= */}
        {user && isSeller && (
          <div
            ref={listRef}
            className="rounded-3xl border border-white/10 bg-black/40 p-4 md:p-6"
          >
            <div className="mb-5 flex items-center justify-between gap-3">
              <div>
                {isEditing ? (
                  <h3 className="text-2xl font-bold text-orange-400">
                    Editing Job Listing
                  </h3>
                ) : (
                  <h3 className="text-2xl font-bold text-orange-400">
                    Create Job Listing
                  </h3>
                )}
                <p className="mt-1 text-sm text-white/60">
                  Create listing, upload advertisement and promote products.
                </p>
              </div>
            </div>

            <div className="space-y-4">
              {/* LISTING TITLE */}

              <div>
                <label className="mb-2 block text-sm font-medium text-white/70">
                  Job Listing Title
                </label>

                <input
                  type="text"
                  value={listingTitle}
                  onChange={(e) => setListingTitle(e.target.value)}
                  placeholder="Create a job title"
                  className="h-14 w-full rounded-2xl border border-white/10 bg-black/50 px-5 text-sm text-white outline-none transition placeholder:text-white/30 focus:border-orange-400"
                />
              </div>
              <div>
                <label className="mb-2 block text-sm font-medium text-white/70">
                  Job Listing Description
                </label>

                <ReactQuill
                  theme="snow"
                  value={listingDescription}
                  onChange={(value) => setListingDescription(value)}
                  modules={modules}
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-white/70">
                  Job Listing Image Link
                </label>

                <input
                  type="text"
                  value={imagelink}
                  onChange={(e) => setImagelink(e.target.value)}
                  placeholder="Job Listing Image full link"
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
                  onClick={handleCreateOrUpdateListing}
                  className="rounded-xl bg-orange-500 px-6 py-3 text-sm font-semibold text-black transition hover:bg-orange-400"
                >
                  {isEditing ? 'Update Listing' : 'Create Listing'}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ================= POST JOB ================= */}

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
                value={jobResponseText}
                onChange={setJobResponseText}
                modules={modules}
                placeholder="Share your response... 😄"
                className="reactquill-editor"
              />
            </div>
            <button
              onClick={handleCreateJobResponse}
              className="flex h-12 items-center justify-center gap-2 rounded-xl bg-orange-500 px-5 text-sm font-semibold text-black transition hover:bg-orange-400"
            >
              <Send className="h-4 w-4" />
              Post
            </button>
          </div>
        </div>

        {/* ================= JOBS BOX ================= */}

        <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-3 sm:p-4">
          <div className="h-[650px] overflow-hidden rounded-2xl border border-white/10 bg-black/30">
            {/* HEADER */}

            <div className="sticky top-0 z-20 flex items-center justify-center border-b border-white/10 bg-black/90 px-4 py-4 backdrop-blur">
              <div>
                <h3 className="text-lg font-bold text-orange-400 sm:text-xl">
                  🔥 Most Relavant Job respons
                </h3>

                <p className="text-xs text-white/50 sm:text-sm">
                  Scroll job respons inside this section
                </p>
              </div>
            </div>

            {/* JOB Responses */}

            <div className="h-[calc(650px-78px)] space-y-4 overflow-y-auto p-3 sm:p-4">
              {sortedJobResponses.map((jobResponse: JobResponseType, index) => (
                <div
                  key={jobResponse._id}
                  className="overflow-hidden rounded-3xl border border-white/10 bg-black/50 transition hover:border-orange-400/40"
                >
                  <div className="space-y-5 p-4 sm:p-5 md:p-6">
                    {/* TOP */}

                    <div className="flex items-start justify-between gap-3">
                      <div className="flex min-w-0 items-center gap-3">
                        <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full border border-white/10 sm:h-14 sm:w-14">
                          <Image
                            src={
                              jobResponse?.user?.avatar
                                ? getAvatarUrl(jobResponse.user.avatar)
                                : '/nbcomart-logo.png'
                            }
                            alt={jobResponse?.user?.name || 'User'}
                            fill
                            className="object-cover"
                          />
                        </div>

                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            <h4 className="truncate text-sm font-semibold sm:text-lg">
                              {jobResponse?.user?.name}
                            </h4>

                            <span className="rounded-full bg-orange-500/10 px-2 py-1 text-[10px] font-semibold text-orange-300">
                              #{index + 1}
                            </span>
                          </div>

                          <p className="text-xs text-white/50 sm:text-sm">
                            {jobResponse?.createdAt
                              ? new Date(jobResponse.createdAt).toLocaleString()
                              : ''}
                          </p>
                        </div>
                      </div>
                      {user && jobResponse && user._id === jobResponse?.user?._id && (
                        <button
                          onClick={() => handleDeleteJobResponse(jobResponse._id)}
                          className="rounded-lg border border-white/10 p-2 transition hover:border-red-400 hover:text-red-400"
                        >
                          <DeleteIcon className="h-4 w-4 sm:h-5 sm:w-5" />
                        </button>
                      )}
                    </div>

                    {/* JOB */}

                    <div className="rounded-2xl border border-white/5 bg-black/40 p-4 sm:p-5">
                      {jobResponse?.jobResponse && (
                        <div
                          className="whitespace-pre-line break-words text-sm leading-7 text-white/90 sm:text-lg sm:leading-8 md:text-2xl md:leading-[1.8]"
                          dangerouslySetInnerHTML={{
                            __html: jobResponse.jobResponse,
                          }}
                        />
                      )}
                    </div>

                    {/* ACTIONS */}

                    <div className="flex flex-wrap items-center justify-between gap-4">
                      <div className="flex items-center gap-3 sm:gap-5">
                        <button
                          onClick={() => handleLikeJobResponse(jobResponse._id)}
                          className="flex items-center gap-2 rounded-xl border border-orange-400/20 bg-orange-500/10 px-4 py-2 text-orange-400 transition hover:bg-orange-500/20"
                        >
                          {jobResponse?.likes?.length > 0 ? (
                            <Heart className="h-5 w-5 sm:h-6 sm:w-6 text-red-500" />
                          ) : (
                            <Heart className="h-5 w-5 sm:h-6 sm:w-6" />
                          )}
                          <span className="text-sm font-semibold sm:text-lg">
                            {jobResponse?.likes?.length || 0}
                          </span>
                        </button>

                        <JobShare
                          jobResponseUrl={jobResponseUrl}
                          jobResponse={jobResponse}
                          listing={selectedListing}
                        />
                      </div>

                      <span className="text-xs text-white/40 sm:text-sm">
                        Community Job
                      </span>
                    </div>
                  </div>
                </div>
              ))}

              {sortedJobResponses.length === 0 && (
                <div className="flex h-full items-center justify-center text-center text-sm text-white/40">
                  No job respons found
                </div>
              )}
            </div>
          </div>

          {/* PAGINATION */}

          <div className="mt-5 flex flex-wrap items-center justify-center gap-3 rounded-2xl border border-white/10 bg-black/40 px-4 py-4">
            <button
              onClick={prevPageJob}
              disabled={pageJob === 1}
              className="flex items-center gap-2 rounded-xl border border-white/10 bg-black/40 px-5 py-3 text-sm transition hover:border-orange-400 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronLeft className="h-5 w-5" />
              Prev
            </button>
            <button
              onClick={nextPageJob}
              disabled={pageJob === paginationJob.pages}
              className="flex items-center gap-2 rounded-xl border border-white/10 bg-black/40 px-5 py-3 text-sm transition hover:border-orange-400 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Next
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* ================= ADVERTISEMENT ================= */}

        {selectedListing &&
          (selectedListing?.adTitle ||
            selectedListing?.adDescription ||
            selectedListing?.adLink) && (
            <div className="overflow-hidden rounded-3xl border border-orange-500/20 bg-orange-500/10">
              <div className="grid gap-0 lg:grid-cols-2">
                {/* LEFT CONTENT */}

                <div className="flex flex-col justify-between space-y-6 p-5 md:p-8">
                  <div className="space-y-4">
                    <span className="inline-flex w-fit rounded-full border border-orange-400/30 bg-orange-500/10 px-3 py-1 text-xs font-semibold text-orange-400">
                      Sponsored
                    </span>

                    <h3 className="text-2xl font-bold md:text-4xl">
                      {selectedListing?.adTitle || 'Promote Your Shop & Products'}
                    </h3>

                    <p className="text-sm leading-7 text-white/70 md:text-base">
                      {selectedListing?.adDescription ||
                        'Advertise your local business, products and services to nearby community users.'}
                    </p>
                  </div>

                  {/* BUTTON */}

                  {selectedListing?.adLink && (
                    <div className="flex flex-wrap gap-3">
                      <a
                        href={selectedListing.adLink}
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
                  {selectedListing?.adLink ? (
                    <iframe
                      src={selectedListing.adLink}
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
