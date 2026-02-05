import React from "react";
import { X } from "lucide-react";

const EditModal = ({
  product,
  formData,
  onChange,
  onClose,
  onSave,
}) => {
  const value = formData.price * formData.quantity;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      {/* Modal Container */}
      <div className="relative w-full max-w-lg bg-[#21211d] rounded-2xl p-8 shadow-2xl border border-white/5">
        
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute right-6 top-6 p-2 bg-black/20 rounded-xl hover:bg-black/40 transition-colors"
        >
          <X className="w-6 h-6 text-[#cddc39]" />
        </button>

        {/* Header */}
        <div className="mb-8">
          <h2 className="text-4xl font-medium text-white mb-1">Edit product</h2>
          <p className="text-gray-300 text-lg">{product?.name}</p>
        </div>

        {/* Form Grid */}
        <div className="grid grid-cols-2 gap-x-6 gap-y-6 mb-10">
          
          {/* Category */}
          <div className="flex flex-col gap-2">
            <label className="text-gray-400 text-sm ml-1">Category</label>
            <input
              name="category"
              type="text"
              value={formData.category}
              onChange={onChange}
              className="w-full bg-[#333330] text-gray-400 rounded-xl px-4 py-3 outline-none"
            />
          </div>

          {/* Price */}
          <div className="flex flex-col gap-2">
            <label className="text-gray-400 text-sm ml-1">Price</label>
            <input
              name="price"
              type="number"
              value={formData.price}
              onChange={onChange}
              className="w-full bg-[#333330] text-gray-400 rounded-xl px-4 py-3 outline-none"
            />
          </div>

          {/* Quantity */}
          <div className="flex flex-col gap-2">
            <label className="text-gray-400 text-sm ml-1">Quantity</label>
            <input
              name="quantity"
              type="number"
              value={formData.quantity}
              onChange={onChange}
              className="w-full bg-[#333330] text-gray-400 rounded-xl px-4 py-3 outline-none"
            />
          </div>

          {/* Value (Read-only) */}
          <div className="flex flex-col gap-2">
            <label className="text-gray-400 text-sm ml-1">Value</label>
            <input
              type="number"
              value={value}
              disabled
              className="w-full bg-[#333330] text-gray-500 rounded-xl px-4 py-3 cursor-not-allowed"
            />
          </div>
        </div>

        {/* Footer Actions */}
        <div className="flex justify-end items-center gap-8">
          <button
            onClick={onClose}
            className="text-[#cddc39] font-medium text-lg"
          >
            Cancel
          </button>
          <button
            onClick={onSave}
            className="bg-[#cddc39] text-black px-8 py-3 rounded-xl font-medium text-lg"
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
};

export default EditModal;
