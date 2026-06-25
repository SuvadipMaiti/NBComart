import Image from "next/image";

interface CategoryFormProps {
    formRef: React.RefObject<HTMLDivElement>;
    editingId: string | null;
    form: {
        name: string;
        isActive: boolean;  
        images: File[];
    };
    setForm: React.Dispatch<React.SetStateAction<{
        name: string;
        isActive: boolean;
        images: File[];
    }>>;
    handleSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
    handleImageChange: (files: FileList | null) => void;
    moveImage: (index: number, direction: 'left' | 'right') => void;
    removeImage: (index: number) => void;
    resetForm: () => void;  
}

export default function CategoryForm({
    formRef,
    editingId,
    form,
    setForm,
    handleSubmit,
    handleImageChange,
    moveImage,
    removeImage,
    resetForm,
}: CategoryFormProps) {
  return (
    <>
      <div
        ref={formRef}
        className="h-fit w-full rounded-xl border border-white/10 bg-black/50 p-3 backdrop-blur-xl lg:sticky lg:top-4 lg:w-1/4"
      >
        <h2 className="mb-3 text-sm font-semibold text-white md:text-base">
          {editingId ? 'Edit Category' : 'Add Category'}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-3">
          <input
            value={form.name}
            onChange={(e) =>
              setForm({
                ...form,
                name: e.target.value,
              })
            }
            placeholder="Category Name"
            className="w-full rounded bg-white/10 p-2 text-sm text-white outline-none"
          />

          <label className="flex items-center gap-2 text-sm text-white">
            <input
              type="checkbox"
              checked={form.isActive}
              onChange={(e) =>
                setForm({
                  ...form,
                  isActive: e.target.checked,
                })
              }
            />
            Active
          </label>

          <input
            type="file"
            multiple
            onChange={(e) => handleImageChange(e.target.files)}
            className="text-xs text-white"
          />

          <div className="flex flex-wrap gap-2">
            {form.images.map((img, i) => (
              <div key={i} className="flex flex-col items-center">
                <Image
                  src={URL.createObjectURL(img)}
                  alt="category"
                  width={60}
                  height={60}
                  className="h-14 w-14 rounded object-cover"
                />

                <div className="mt-1 flex gap-1">
                  <button
                    type="button"
                    onClick={() => moveImage(i, 'left')}
                    className="rounded bg-gray-600 px-1 text-[10px] text-white"
                  >
                    ◀
                  </button>

                  <button
                    type="button"
                    onClick={() => moveImage(i, 'right')}
                    className="rounded bg-gray-600 px-1 text-[10px] text-white"
                  >
                    ▶
                  </button>

                  <button
                    type="button"
                    onClick={() => removeImage(i)}
                    className="rounded bg-red-500 px-1 text-[10px] text-white"
                  >
                    ✕
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="flex gap-2">
            <button className="w-full rounded bg-orange-500 py-2 text-sm font-semibold text-black">
              {editingId ? 'Update' : 'Add'}
            </button>

            {editingId && (
              <button
                type="button"
                onClick={resetForm}
                className="rounded bg-white/10 px-4 py-2 text-sm text-white"
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>
    </>
  );
}
