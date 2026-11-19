
"use client";

import { useUserAuth } from "../_utils/auth-context";
import { useState } from "react";
import Link from "next/link";

import NewItem from "./new-item";
import ItemList from "./item-list";
import MealIdeas from "./meal-ideas";
import itemsData from "./items.json";

export default function Page() {

  const { user, loading } = useUserAuth();

  const [items, setItems] = useState(itemsData);
  const [selectedItemName, setSelectedItemName] = useState("");

  function handleAddItem(newItem) {
    setItems([...items, newItem]);
  }

  function handleItemSelect(item) {

    // Remove size information after the comma
    let cleanedName = item.name.split(",")[0].trim();

    // Remove emojis and special characters
    cleanedName = cleanedName.replace(
      /[^\p{L}\p{N}\s-]/gu,
      ""
    ).trim();

    setSelectedItemName(cleanedName);
  }

  // Wait until Firebase finishes checking authentication
  if (loading) {
    return (
      <main className="p-4">
        <h1 className="text-2xl font-bold">
          Checking authentication...
        </h1>
      </main>
    );
  }

  // Prevent users who are not logged in from accessing the page
  if (!user) {
    return (
      <main className="p-4">

        <h1 className="text-3xl font-bold mb-5">
          Access Denied
        </h1>

        <p className="mb-4">
          You must sign in to access the shopping list.
        </p>

        <Link
          href="/week-9"
          className="text-blue-600 underline"
        >
          Return to Login Page
        </Link>

      </main>
    );
  }

  // Display the original shopping list for authenticated users
  return (
    <main className="p-4">

      <h1 className="text-3xl font-bold mb-5">
        Shopping List
      </h1>

      <div className="flex flex-col md:flex-row gap-8">

        {/* Shopping List Section */}
        <div className="w-full md:w-1/2">

          <NewItem onAddItem={handleAddItem} />

          <ItemList
            items={items}
            onItemSelect={handleItemSelect}
          />

        </div>

        {/* Meal Ideas Section */}
        <div className="w-full md:w-1/2">

          <MealIdeas ingredient={selectedItemName} />

        </div>

      </div>

    </main>
  );
}

