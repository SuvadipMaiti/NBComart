import { CategoryType } from '@/types/category.types';
import Image from 'next/image';
import { FormEvent } from 'react';
import dynamic from 'next/dynamic';
import 'react-quill/dist/quill.snow.css';
const ReactQuill = dynamic(() => import('react-quill'), {
  ssr: false,
});

interface ShopProductFormProps {
  editingId: string | null;
  form: {
    shop: string;
    name: string;
    description: string;
    category: string;
    isAvailable: boolean;
    images: File[];
  };
  setForm: React.Dispatch<
    React.SetStateAction<{
      shop: string;
      name: string;
      description: string;
      category: string;
      isAvailable: boolean;
      images: File[];
    }>
  >;
  categories: CategoryType[];
  handleImageChange: (files: FileList | null) => void;
  moveImage: (index: number, direction: 'left' | 'right') => void;
  removeImage: (index: number) => void;
  handleSubmit: (e: FormEvent<HTMLFormElement>) => void;
}

export default function ShopProductForm({
  editingId,
  form,
  setForm,
  categories,
  handleImageChange,
  moveImage,
  removeImage,
  handleSubmit,
}: ShopProductFormProps) {
  return (
    <>
      <div className="w-full lg:w-1/4 bg-black/50 border border-white/10 rounded-xl p-3 md:p-4 backdrop-blur-xl lg:sticky lg:top-4 h-fit">
        <h2 className="text-white text-sm md:text-base font-semibold mb-2">
          {editingId ? 'Edit Product' : 'Add Product'}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-2 text-sm">
          <input
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="Name"
            className="p-2 rounded bg-white/10 text-white w-full text-xs md:text-sm"
          />

          <select
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
            className="p-2 rounded bg-white/10 text-white w-full text-xs md:text-sm"
          >
            <option value="" className="text-black">
              Select Category
            </option>
            {categories.map(
              (cat: CategoryType) =>
                cat.isActive == true && (
                  <option key={cat._id} value={cat._id} className="text-black">
                    {cat.name}
                  </option>
                ),
            )}
          </select>
          <div className="overflow-hidden rounded-lg border border-white/10 bg-white text-black">
            <ReactQuill
              key={editingId || 'new'}
              theme="snow"
              value={form.description}
              onChange={(value) =>
                setForm({
                  ...form,
                  description: value,
                })
              }
              placeholder="Write product description..."
            />
          </div>
          <label className="flex items-center gap-2 text-white text-xs">
            <input
              type="checkbox"
              checked={form.isAvailable}
              onChange={(e) =>
                setForm({
                  ...form,
                  isAvailable: e.target.checked,
                })
              }
            />
            Available
          </label>
          <input
            type="file"
            multiple
            onChange={(e) => handleImageChange(e.target.files)}
            className="text-white text-xs"
          />

          {/* IMAGE PREVIEW WITH MOVE */}
          <div className="flex flex-wrap gap-2">
            {form.images.map((img, i) => (
              <div key={i} className="relative flex flex-col items-center">
                <Image
                  src={URL.createObjectURL(img)}
                  alt="product"
                  width={48}
                  height={48}
                  className="w-12 h-12 rounded object-cover"
                />

                <div className="flex gap-1 mt-1">
                  <button
                    type="button"
                    onClick={() => moveImage(i, 'left')}
                    className="text-[10px] px-1 bg-gray-600 text-white rounded"
                  >
                    ◀
                  </button>

                  <button
                    type="button"
                    onClick={() => moveImage(i, 'right')}
                    className="text-[10px] px-1 bg-gray-600 text-white rounded"
                  >
                    ▶
                  </button>

                  <button
                    type="button"
                    onClick={() => removeImage(i)}
                    className="text-[10px] px-1 bg-red-500 text-white rounded"
                  >
                    ✕
                  </button>
                </div>
              </div>
            ))}
          </div>

          <button className="w-full py-2 bg-orange-500 text-black rounded text-xs md:text-sm">
            {editingId ? 'Update' : 'Add'}
          </button>
        </form>
      </div>
    </>
  );
}
