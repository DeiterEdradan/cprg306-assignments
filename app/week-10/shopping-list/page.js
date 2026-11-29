"use client";

import { useUserAuth } from "../_utils/auth-context";
import { useState, useEffect } from "react";
import Link from "next/link";

import NewItem from "./new-item";
import ItemList from "./item-list";
import MealIdeas from "./meal-ideas";

import {
  getItems,
  addItem
} from "../_services/shopping-list-service";

export default function Page() {

  const { user, loading } = useUserAuth();

  const [items, setItems] = useState([]);
  const [selectedItemName, setSelectedItemName] = useState("");

  useEffect(() => {

    async function loadItems() {

      if (user) {
        try {
          const shoppingItems = await getItems(user.uid);
          setItems(shoppingItems);
        } catch (error) {
          console.error("Error loading shopping list:", error);
        }
      }

    }

    if (!loading && user) {
      loadItems();
    }

  }, [user, loading]);

  async function handleAddItem(newItem) {

    try {
      const id = await addItem(user.uid, newItem);

      const newItemWithId = {
        ...newItem,
        id: id
      };

      setItems((prevItems) => [
        ...prevItems,
        newItemWithId
      ]);

    } catch (error) {
      console.error("Error adding shopping list item:", error);
    }

  }

  function handleItemSelect(item) {


    let cleanedName = item.name.split(",")[0].trim();

    cleanedName = cleanedName.replace(
      /[^\p{L}\p{N}\s-]/gu,
      ""
    ).trim();

    setSelectedItemName(cleanedName);
  }

  if (loading) {
    return (
      <main className="p-4">
        <h1 className="text-2xl font-bold">
          Checking authentication...
        </h1>
      </main>
    );
  }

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
          href="/week-10"
          className="text-blue-600 underline"
        >
          Return to Login Page
        </Link>

      </main>
    );
  }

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

