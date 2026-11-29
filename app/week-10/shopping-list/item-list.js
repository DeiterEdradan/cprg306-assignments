"use client";

import { useState } from "react";
import Item from "./item";

export default function ItemList({ items, onSelectIngredient }) {
  const [sortBy, setSortBy] = useState("name");
  const [groupByCategory, setGroupByCategory] = useState(false);

  const sortedItems = [...items].sort((a, b) =>
    a[sortBy].localeCompare(b[sortBy])
  );
  const groupedItems = [...items]
    .sort(
      (a, b) =>
        a.category.localeCompare(b.category) || a.name.localeCompare(b.name)
    )
    .reduce((groups, item) => {
      if (!groups[item.category]) {
        groups[item.category] = [];
      }
      groups[item.category].push(item);
      return groups;
    }, {});

  const activeButtonClass = "rounded bg-blue-600 px-4 py-2 text-white";
  const buttonClass = "rounded bg-green-300 px-4 py-2";

  const renderItem = (item) => (
    <Item
      key={item.id}
      name={item.name}
      quantity={item.quantity}
      category={item.category}
      onSelectIngredient={onSelectIngredient}
    />
  );

  return (
    <>
      <div className="mb-4 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setSortBy("name")}
          className={sortBy === "name" ? activeButtonClass : buttonClass}
        >
          Sort by Name
        </button>
        <button
          type="button"
          onClick={() => setSortBy("category")}
          className={sortBy === "category" ? activeButtonClass : buttonClass}
        >
          Sort by Category
        </button>
        <button
          type="button"
          onClick={() => setGroupByCategory((current) => !current)}
          className={groupByCategory ? activeButtonClass : buttonClass}
        >
          Group by Category
        </button>
      </div>

      {groupByCategory ? (
        Object.entries(groupedItems).map(([category, categoryItems]) => (
          <div key={category} className="mb-4">
            <h2 className="text-lg font-bold capitalize text-green-900">
              {category}
            </h2>
            <ul className="space-y-3">{categoryItems.map(renderItem)}</ul>
          </div>
        ))
      ) : (
        <ul className="space-y-3">{sortedItems.map(renderItem)}</ul>
      )}
    </>
  );
}
