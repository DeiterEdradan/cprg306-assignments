"use client";

import { useState } from "react";

export default function NewItem({ onAddItem }) {
  const [quantity, setQuantity] = useState(1);
  const [name, setName] = useState("");
  const [category, setCategory] = useState("produce");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const increment = () => setQuantity((current) => Math.min(current + 1, 20));
  const decrement = () => setQuantity((current) => Math.max(current - 1, 1));

  const handleSubmit = async (event) => {
    event.preventDefault();
    setIsSubmitting(true);

    try {
      const saved = await onAddItem({ name, quantity, category });
      if (saved) {
        setName("");
        setQuantity(1);
        setCategory("produce");
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const buttonClass =
    "rounded bg-purple-600 px-4 py-2 text-white hover:bg-purple-700 disabled:cursor-not-allowed disabled:opacity-50";
  const fieldClass =
    "rounded border border-purple-300 bg-white p-2 text-gray-900";

  return (
    <div className="p-8">
      <h2 className="mb-6 text-4xl font-bold text-purple-900">New Item</h2>
      <form
        onSubmit={handleSubmit}
        className="flex max-w-sm flex-col gap-4 rounded-xl bg-black p-6 shadow"
      >
        <label className="flex flex-col gap-1 font-medium text-white">
          Item Name
          <input
            className={fieldClass}
            type="text"
            maxLength={50}
            required
            value={name}
            onChange={(event) => setName(event.target.value)}
          />
        </label>

        <label className="flex flex-col gap-1 font-medium text-white">
          Category
          <select
            className={fieldClass}
            value={category}
            onChange={(event) => setCategory(event.target.value)}
          >
            <option value="produce">Produce</option>
            <option value="dairy">Dairy</option>
            <option value="bakery">Bakery</option>
            <option value="meat">Meat</option>
            <option value="frozen foods">Frozen Foods</option>
            <option value="canned goods">Canned Goods</option>
            <option value="dry goods">Dry Goods</option>
            <option value="beverages">Beverages</option>
            <option value="snacks">Snacks</option>
            <option value="household">Household</option>
            <option value="other">Other</option>
          </select>
        </label>

        <div className="flex items-center gap-4 text-white">
          <span className="font-medium">Quantity</span>
          <button
            type="button"
            onClick={decrement}
            disabled={quantity === 1 || isSubmitting}
            className={buttonClass}
          >
            -
          </button>
          <span className="w-8 text-center">{quantity}</span>
          <button
            type="button"
            onClick={increment}
            disabled={quantity === 20 || isSubmitting}
            className={buttonClass}
          >
            +
          </button>
        </div>

        <button type="submit" disabled={isSubmitting} className={buttonClass}>
          {isSubmitting ? "Saving..." : "Add Item"}
        </button>
      </form>
    </div>
  );
}
