'use client';

import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { useTool } from '@/hooks/useTool';

export default function ImageCompressorClient() {
  const { imageCompressor, loading } = useTool();
  const [progress, setProgress] = useState(0);

  const [files, setFiles] = useState<File[]>([]);

  const [width, setWidth] = useState(1200);

  const [height, setHeight] = useState(1200);

  const [quality, setQuality] = useState(80);

  const [format, setFormat] = useState('webp');

  const [targetSizeKB, setTargetSizeKB] = useState<number>(50);

  useEffect(() => {
    if (!progress) return;
    const handler = (e: BeforeUnloadEvent) => {
      e.preventDefault();
      e.returnValue = '';
    };
    window.addEventListener('beforeunload', handler);
    return () => {
      window.removeEventListener('beforeunload', handler);
    };
  }, [progress]);

  const handleCompress = async () => {
    if (!files.length) {
      toast.error('Select images');
      return;
    }

    if (files.length > 10) {
      toast.error('Maximum 10 images allowed');
      return;
    }
    setProgress(10);
    try {
      const formData = new FormData();

      files.forEach((file) => {
        formData.append('images', file);
      });

      formData.append('width', String(width));

      formData.append('height', String(height));

      formData.append('quality', String(quality));

      formData.append('targetSizeKB', String(targetSizeKB));

      formData.append('format', format);
      // fake progress animation
      const interval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 90) return prev;
          return prev + Math.random() * 2;
        });
      }, 200);

      await imageCompressor(formData);
      clearInterval(interval);
      setProgress(100);
      toast.success('Images compressed & Resize');
    } catch (error) {
      console.error(error);

      toast.error('Compression & Resizing failed');
    } finally {
      setTimeout(() => {
        setProgress(0);
      }, 500);
    }
  };

  const totalSizeMB = (
    files.reduce((acc, file) => acc + file.size, 0) /
    1024 /
    1024
  ).toFixed(2);

  return (
    <div className="bg-gradient-to-br from-black/60 to-zinc-900/60 border border-orange-500/20 rounded-3xl p-6 md:p-8 backdrop-blur-xl space-y-8">
      <div>
        <h2 className="text-2xl font-bold text-orange-400">
          Compress & Resizer Images
        </h2>
        <div className=" bg-red-500/10 border border-green-500 text-green-300 px-4 py-2 rounded-lg text-sm backdrop-blur">
          We do not save your images or personal data on our servers.
        </div>
        <p className="text-white/60 mt-1">
          Upload multiple images and optimize them instantly.
        </p>
      </div>

      <div className="space-y-4">
        <label className="block text-sm font-medium text-orange-400">
          Upload Images ( max 10 images at a time )
        </label>

        <label
          htmlFor="images"
          className="
      flex
      flex-col
      items-center
      justify-center
      gap-3
      h-52
      rounded-2xl
      border-2
      border-dashed
      border-orange-500/30
      bg-white/[0.03]
      cursor-pointer
      hover:border-orange-500
      transition-all
    "
        >
          <div className="text-5xl">📸</div>

          <div className="text-center">
            <p className="font-semibold text-white">Click to upload images</p>

            <p className="text-sm text-white/50">JPG, PNG, WEBP supported</p>
          </div>

          <input
            id="images"
            type="file"
            multiple
            accept="image/*"
            className="hidden"
            onChange={(e) => {
              const selectedFiles = Array.from(e.target.files || []);

              if (selectedFiles.length > 10) {
                toast.error('Maximum 10 images allowed');
                e.target.value = '';
                return;
              }

              setFiles(selectedFiles);
            }}
          />
        </label>

        {files.length > 0 && (
          <div className="bg-white/[0.03] border border-white/10 rounded-2xl p-4">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="font-semibold text-orange-400">
                  Selected Files
                </h3>

                <p className="text-sm text-white/50">
                  {files.length} Images • {totalSizeMB} MB
                </p>
              </div>

              <button
                onClick={() => setFiles([])}
                className="text-red-400 hover:text-red-300 text-sm"
              >
                Clear All
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
              {files.slice(0, 5).map((file, index) => (
                <div
                  key={index}
                  className="
              flex
              items-center
              justify-between
              rounded-xl
              bg-white/[0.03]
              border
              border-white/5
              px-3
              py-2
            "
                >
                  <span className="truncate text-sm text-white">
                    {file.name}
                  </span>

                  <span className="text-xs text-orange-400">
                    {(file.size / 1024 / 1024).toFixed(2)} MB
                  </span>
                </div>
              ))}

              {files.length > 5 && (
                <div className="text-center text-sm text-white/50 pt-2">
                  + {files.length - 5} more images
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Settings */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-5">
        <div>
          <label className="block text-sm font-medium text-orange-400 mb-2">
            Width (px)
          </label>

          <input
            type="number"
            value={width}
            onChange={(e) => setWidth(Number(e.target.value))}
            className="
          w-full
          h-12
          px-4
          rounded-xl
          bg-white/5
          border
          border-white/10
          text-white
          focus:border-orange-500
          outline-none
        "
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-orange-400 mb-2">
            Height (px)
          </label>

          <input
            type="number"
            value={height}
            onChange={(e) => setHeight(Number(e.target.value))}
            className="
          w-full
          h-12
          px-4
          rounded-xl
          bg-white/5
          border
          border-white/10
          text-white
          focus:border-orange-500
          outline-none
        "
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-orange-400 mb-2">
            Quality (%)
          </label>

          <input
            type="number"
            min={1}
            max={100}
            value={quality}
            onChange={(e) => setQuality(Number(e.target.value))}
            className="
          w-full
          h-12
          px-4
          rounded-xl
          bg-white/5
          border
          border-white/10
          text-white
          focus:border-orange-500
          outline-none
        "
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-orange-400 mb-2">
            Target Size (KB)
          </label>

          <input
            type="number"
            min={0}
            placeholder="e.g. 50"
            value={targetSizeKB || ''}
            onChange={(e) => setTargetSizeKB(Number(e.target.value))}
            className="
      w-full
      h-12
      px-4
      rounded-xl
      bg-white/5
      border
      border-white/10
      text-white
      focus:border-orange-500
      outline-none
    "
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-orange-400 mb-2">
            Output Format
          </label>

          <select
            value={format}
            onChange={(e) => setFormat(e.target.value)}
            className="
          w-full
          h-12
          px-4
          rounded-xl
          bg-zinc-900
          border
          border-white/10
          text-white
          focus:border-orange-500
          outline-none
        "
          >
            <option value="webp" className="bg-zinc-900">
              WEBP
            </option>

            <option value="jpeg" className="bg-zinc-900">
              JPEG
            </option>

            <option value="png" className="bg-zinc-900">
              PNG
            </option>
          </select>
        </div>
      </div>
      {progress > 0 && (
        <div className=" bg-red-500/10 border border-red-500 text-red-300 px-4 py-2 rounded-lg text-sm backdrop-blur">
          ⚠ Don’t refresh or close tab while processing images
        </div>
      )}
      {progress > 0 && (
        <div className=" bg-red-500/10 border border-green-500 text-green-300 px-4 py-2 rounded-lg text-sm backdrop-blur">
          Large images may take longer to process. Please wait while we optimize
          your files...
        </div>
      )}
      {progress > 0 && (
        <div className="w-full bg-white/10 h-2 rounded-full overflow-hidden">
          <div
            className="h-full bg-orange-500 transition-all duration-200"
            style={{ width: `${progress}%` }}
          />
        </div>
      )}
      <button
        onClick={handleCompress}
        disabled={loading}
        className="
    w-full
    h-14
    rounded-xl
    font-bold
    text-lg
    bg-orange-500
    hover:bg-orange-600
    disabled:opacity-50
    text-black
    transition-all
  "
      >
        {loading
          ? 'Compressing & Resizing Images...'
          : files.length === 1
          ? 'Compress, Resize & Download Image'
          : 'Compress, Resize & Download ZIP'}
      </button>
    </div>
  );
}
