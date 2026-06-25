import Image from 'next/image';
import { FormEvent } from 'react';

interface ProductVariantFormProps {
  editingId: string | null;
  form: {
    productId: string;
    sku: string;
    color: string;
    size: string;
    weight: string;
    unit: string;
    price: string;
    discountedPrice: string;
    variantDeliveryPrice: string;
    stock: string;
    maxOrderQuantity: string;
    isAvailable: boolean;
    images: File[];
  };
  setForm: React.Dispatch<
    React.SetStateAction<{
      productId: string;
      sku: string;
      color: string;
      size: string;
      weight: string;
      unit: string;
      price: string;
      discountedPrice: string;
      variantDeliveryPrice: string;
      stock: string;
      maxOrderQuantity: string;
      isAvailable: boolean;
      images: File[];
    }>
  >;
  handleSubmit: (e: FormEvent<HTMLFormElement>) => void;
  handleImageChange: (files: FileList | null) => void;
  moveImage: (index: number, direction: 'left' | 'right') => void;
  removeImage: (index: number) => void;
}

export default function ProductVariantForm({
  editingId,
  form,
  setForm,
  handleSubmit,
  handleImageChange,
  moveImage,
  removeImage,
}: ProductVariantFormProps) {
  const sizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];
  const units = ['g', 'mg', 'kg', 'lbs', 'l', 'ml', 'piece', 'pack'];

  return (
    <>
      <div className="w-full lg:w-1/4 bg-black/50 border border-white/10 rounded-xl p-3 md:p-4 backdrop-blur-xl lg:sticky lg:top-4 h-fit">
        <h2 className="text-white text-sm md:text-base font-semibold mb-2">
          {editingId ? 'Edit Variant' : 'Add Variant'}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-2 text-sm">
          <input
            value={form.sku}
            onChange={(e) =>
              setForm({
                ...form,
                sku: e.target.value,
              })
            }
            placeholder="SKU"
            className="p-2 rounded bg-white/10 text-white w-full text-xs md:text-sm"
          />

          <div className="grid grid-cols-2 gap-2">
            <input
              value={form.color}
              onChange={(e) =>
                setForm({
                  ...form,
                  color: e.target.value,
                })
              }
              placeholder="Color"
              className="p-2 rounded bg-white/10 text-white w-full text-xs md:text-sm"
            />

            <select
              value={form.size}
              onChange={(e) =>
                setForm({
                  ...form,
                  size: e.target.value,
                })
              }
              className="p-2 rounded bg-white/10 text-white/50 w-full text-xs md:text-sm"
            >
              <option className='text-black' value="">Select Size</option>
              {sizes.map((size) => (
                <option className='text-black' key={size} value={size}>
                  {size}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <input
              type="number"
              value={form.weight}
              onChange={(e) =>
                setForm({
                  ...form,
                  weight: e.target.value,
                })
              }
              placeholder="Weight"
              className="p-2 rounded bg-white/10 text-white w-full text-xs md:text-sm"
            />

            <select
              value={form.unit}
              onChange={(e) =>
                setForm({
                  ...form,
                  unit: e.target.value,
                })
              }
              className="p-2 rounded bg-white/10 text-white/50 w-full text-xs md:text-sm"
            >
              <option className='text-black' value="">Select Unit</option>
              {units.map((unit) => (
                <option className='text-black' key={unit} value={unit}>
                  {unit}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <input
              type="number"
              value={form.price}
              onChange={(e) =>
                setForm({
                  ...form,
                  price: e.target.value,
                })
              }
              placeholder="Price"
              className="p-2 rounded bg-white/10 text-white w-full text-xs md:text-sm"
            />

            <input
              type="number"
              value={form.discountedPrice}
              onChange={(e) =>
                setForm({
                  ...form,
                  discountedPrice: e.target.value,
                })
              }
              placeholder="Discount Price"
              className="p-2 rounded bg-white/10 text-white w-full text-xs md:text-sm"
            />
            
          </div>
          <div className="grid grid-cols-1 gap-2">
            <input
              type="number"
              value={form.variantDeliveryPrice}
              onChange={(e) =>
                setForm({
                  ...form,
                  variantDeliveryPrice: e.target.value,
                })
              }
              placeholder="Variant Delivery Price"
              className="p-2 rounded bg-white/10 text-white w-full text-xs md:text-sm"
            />
          </div>

          <div className="grid grid-cols-2 gap-2">
            <input
              type="number"
              value={form.stock}
              onChange={(e) =>
                setForm({
                  ...form,
                  stock: e.target.value,
                })
              }
              placeholder="Stock"
              className="p-2 rounded bg-white/10 text-white w-full text-xs md:text-sm"
            />

            <input
              type="number"
              value={form.maxOrderQuantity}
              onChange={(e) =>
                setForm({
                  ...form,
                  maxOrderQuantity: e.target.value,
                })
              }
              placeholder="Max Order Qty"
              className="p-2 rounded bg-white/10 text-white w-full text-xs md:text-sm"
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
                  alt="productVariant"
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
