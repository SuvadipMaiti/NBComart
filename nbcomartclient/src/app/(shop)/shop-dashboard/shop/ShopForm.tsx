import { useDeliveryLocation } from '@/hooks/useDeliveryLocation';
import { DeliveryLocationType } from '@/types/deliveryLocation.types';
import dynamic from 'next/dynamic';
import Image from 'next/image';
import { FormEvent, useEffect, useState } from 'react';
import Select from 'react-select';
import 'react-quill/dist/quill.snow.css';
const ReactQuill = dynamic(() => import('react-quill'), {
  ssr: false,
});

interface ShopFormProps {
  editingId: string | null;
  form: {
    name: string;
    description: string;
    phone: string;
    baseDeliveryCharge: string;
    deliveryLocation: string;
    isActive: boolean;
    isDeliveryAvailable: boolean;
    images: File[];
  };
  setForm: React.Dispatch<
    React.SetStateAction<{
      name: string;
      description: string;
      phone: string;
      baseDeliveryCharge: string;
      deliveryLocation: string;
      isActive: boolean;
      isDeliveryAvailable: boolean;
      images: File[];
    }>
  >;
  handleImageChange: (files: FileList | null) => void;
  moveImage: (index: number, direction: 'left' | 'right') => void;
  removeImage: (index: number) => void;
  handleSubmit: (e: FormEvent<HTMLFormElement>) => void;
}

export default function ShopForm({
  editingId,
  form,
  setForm,
  handleImageChange,
  moveImage,
  removeImage,
  handleSubmit,
}: ShopFormProps) {
  const { getDeliveryLocations } = useDeliveryLocation();
  const [deliveryLocations, setDeliveryLocations] = useState<
    DeliveryLocationType[]
  >([]);

  const loadLocations = async () => {
    const response = await getDeliveryLocations({
      page: 1,
      limit: 10000,
      search: '',
    });
    const newDeliveryLocations = response?.data?.deliveryLocations || [];
    setDeliveryLocations(newDeliveryLocations);
  };

  useEffect(() => {
    loadLocations();
  }, []);

  return (
    <>
      <div className="w-full lg:w-1/4 bg-black/50 border border-white/10 rounded-xl p-3 md:p-4 backdrop-blur-xl lg:sticky lg:top-4 h-fit">
        <h2 className="text-white text-sm md:text-base font-semibold mb-2">
          {editingId ? 'Edit Shop' : 'Add Shop'}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-2 text-sm">
          {/* NAME */}
          <input
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="Shop Name"
            className="p-2 rounded bg-white/10 text-white w-full"
          />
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

          <input
            value={form.baseDeliveryCharge}
            onChange={(e) =>
              setForm({
                ...form,
                baseDeliveryCharge: e.target.value,
              })
            }
            placeholder="Base Delivery Charge"
            className="p-2 rounded bg-white/10 text-white w-full"
          />
          <Select
            options={deliveryLocations.map(
              (location: DeliveryLocationType) => ({
                value: location.title,
                label: location.title,
              }),
            )}
            value={
              form.deliveryLocation
                ? {
                    value: form.deliveryLocation,
                    label: form.deliveryLocation,
                  }
                : null
            }
            onChange={(selected) =>
              setForm({
                ...form,
                deliveryLocation: selected?.value || '',
              })
            }
            placeholder="Search Delivery Location..."
            isSearchable
            styles={{
              singleValue: (base) => ({
                ...base,
                color: 'black',
              }),
              input: (base) => ({
                ...base,
                color: 'black',
              }),
              option: (base) => ({
                ...base,
                color: 'black',
              }),
            }}
          />
          <input
            value={form.phone}
            onChange={(e) =>
              setForm({
                ...form,
                phone: e.target.value,
              })
            }
            placeholder="Contact no"
            className="p-2 rounded bg-white/10 text-white w-full"
          />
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
          {/* CHECKBOXES */}
          <div className="flex items-center gap-2 text-white text-xs">
            <input
              type="checkbox"
              checked={form.isActive}
              onChange={(e) => setForm({ ...form, isActive: e.target.checked })}
            />
            <span>Active</span>
          </div>

          <div className="flex items-center gap-2 text-white text-xs">
            <input
              type="checkbox"
              checked={form.isDeliveryAvailable}
              onChange={(e) =>
                setForm({
                  ...form,
                  isDeliveryAvailable: e.target.checked,
                })
              }
            />
            <span>Delivery Available</span>
          </div>

          <button className="w-full py-2 bg-orange-500 text-black rounded">
            {editingId ? 'Update' : 'Add'}
          </button>
        </form>
      </div>
    </>
  );
}
