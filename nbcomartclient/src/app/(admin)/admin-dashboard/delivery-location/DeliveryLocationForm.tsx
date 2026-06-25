
import type { FormEvent, RefObject } from 'react';

interface DeliveryLocationFormProps {
  formRef: RefObject<HTMLDivElement>;
  editingId: string | null;
  form: {
    title: string;
    isActive: boolean;
  };
  setForm: React.Dispatch<
    React.SetStateAction<{
      title: string;
      isActive: boolean;
    }>
  >;
  handleSubmit: (e: FormEvent<HTMLFormElement>) => void;
  resetForm: () => void;
}

export default function DeliveryLocationForm({
  formRef,
  editingId,
  form,
  setForm,
  handleSubmit,
  resetForm,
}: DeliveryLocationFormProps) {
  return (
    <div
      ref={formRef}
      className="h-fit w-full rounded-xl border border-white/10 bg-black/50 p-3 backdrop-blur-xl lg:sticky lg:top-4 lg:w-1/4"
    >
      <h2 className="mb-3 text-sm font-semibold text-white md:text-base">
        {editingId ? 'Edit Delivery Location' : 'Add Delivery Location'}
      </h2>

      <form onSubmit={handleSubmit} className="space-y-3">
        <input
          value={form.title}
          onChange={(e) =>
            setForm({
              ...form,
              title: e.target.value,
            })
          }
          placeholder="Delivery Location Title"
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
  );
}
