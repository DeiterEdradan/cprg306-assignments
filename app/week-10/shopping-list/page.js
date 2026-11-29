"use client";

import { useEffect, useState } from "react";
import { useUserAuth } from "../_utils/auth-context";
import { addItem, getItems } from "../_services/shopping-list-service";
import MealIdeas from "./meal-ideas";
import NewItem from "./new-item";
import ItemList from "./item-list";

export default function Page() {
  const { user, gitHubSignIn, firebaseSignOut } = useUserAuth();
  const [items, setItems] = useState([]);
  const [loadedUserId, setLoadedUserId] = useState(null);
  const [selectedIngredient, setSelectedIngredient] = useState("");
  const [authError, setAuthError] = useState("");
  const [loadError, setLoadError] = useState("");
  const [actionError, setActionError] = useState("");
  const [loadAttempt, setLoadAttempt] = useState(0);
  const userId = user?.uid;

  useEffect(() => {
    if (!userId) {
      return;
    }

    let active = true;

    const loadItems = async () => {
      try {
        const userItems = await getItems(userId);
        if (active) {
          setItems(userItems);
          setLoadedUserId(userId);
          setLoadError("");
        }
      } catch (error) {
        console.error("Could not load shopping list items from Firestore.", error);
        if (active) {
          setLoadError("Could not load your shopping list. Please try again.");
        }
      }
    };

    loadItems();

    return () => {
      active = false;
    };
  }, [userId, loadAttempt]);

  const handleSignIn = async () => {
    setAuthError("");
    try {
      await gitHubSignIn();
    } catch (error) {
      console.error("GitHub sign-in failed.", error);
      setAuthError("GitHub sign-in failed. Check the Firebase Authentication setup and try again.");
    }
  };

  const handleSignOut = async () => {
    setAuthError("");
    try {
      await firebaseSignOut();
      setSelectedIngredient("");
    } catch (error) {
      console.error("Sign-out failed.", error);
      setAuthError("Sign-out failed. Please try again.");
    }
  };

  const handleAddItem = async (newItem) => {
    if (!userId) {
      setActionError("Sign in before adding an item.");
      return false;
    }

    setActionError("");
    try {
      const id = await addItem(userId, newItem);
      setItems((currentItems) => [...currentItems, { ...newItem, id }]);
      return true;
    } catch (error) {
      console.error("Could not save the shopping list item to Firestore.", error);
      setActionError("Could not save the item. Please try again.");
      return false;
    }
  };

  const handleSelectIngredient = (ingredient) => {
    setSelectedIngredient(ingredient);
  };

  if (!user) {
    return (
      <main className="min-h-screen bg-green-50 p-8">
        <h1 className="mb-6 text-4xl font-bold text-green-800">Shopping List</h1>
        <p className="mb-4 text-gray-800">
          Sign in with GitHub to load and save your personal shopping list.
        </p>
        <button
          type="button"
          onClick={handleSignIn}
          className="rounded bg-green-700 px-4 py-2 font-semibold text-white hover:bg-green-800"
        >
          Sign in with GitHub
        </button>
        {authError && <p className="mt-4 text-red-700">{authError}</p>}
      </main>
    );
  }

  const isListLoaded = loadedUserId === userId;

  return (
    <main className="min-h-screen bg-green-50 p-8">
      <header className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-4xl font-bold text-green-800">Shopping List</h1>
        <div className="flex items-center gap-4">
          <p className="text-gray-800">
            Signed in as {user.displayName || user.email || "GitHub user"}
          </p>
          <button
            type="button"
            onClick={handleSignOut}
            className="rounded bg-gray-700 px-4 py-2 font-semibold text-white hover:bg-gray-800"
          >
            Sign out
          </button>
        </div>
      </header>

      {authError && <p className="mb-4 text-red-700">{authError}</p>}
      {loadError && (
        <div className="mb-4 text-red-700">
          <p>{loadError}</p>
          <button
            type="button"
            onClick={() => setLoadAttempt((attempt) => attempt + 1)}
            className="mt-2 rounded bg-red-700 px-3 py-1 font-semibold text-white"
          >
            Retry loading items
          </button>
        </div>
      )}
      {!isListLoaded && !loadError && (
        <p className="mb-4 text-gray-700">Loading your shopping list...</p>
      )}

      {isListLoaded && (
        <>
          <NewItem onAddItem={handleAddItem} />
          {actionError && <p className="mb-4 text-red-700">{actionError}</p>}
          <ItemList
            items={items}
            onSelectIngredient={handleSelectIngredient}
          />
          <MealIdeas ingredient={selectedIngredient} />
        </>
      )}
    </main>
  );
}
