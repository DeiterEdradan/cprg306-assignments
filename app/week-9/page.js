// Part 5: landing page starts
// Import the useUserAuth hook
"use client";

import Link from "next/link";
import { useUserAuth } from "./_utils/auth-context";

export default function Page() {

// Use the useUserAuth hook to get the user object and the login and logout functions
const { user, loading, gitHubSignIn, firebaseSignOut } = useUserAuth();

if (loading) {
 return (
      <main className="p-6">
        <h1 className="text-2xl font-bold">
          Loading...
        </h1>
      </main>
    );
  }

return ( 
    <main className="p-6"> 

    <h1 className="text-3xl font-bold mb-6">Week-9 Shopping List</h1>

// Sign in to Firebase with GitHub authentication

{!user ? (
        <div>
          <p className="mb-4">
            Please sign in to access your shopping list.
          </p>

          <button
            onClick={gitHubSignIn}
            className="bg-blue-600 text-white px-4 py-2 rounded"
          >
            Sign in with GitHub
          </button>
        </div>
      ) : (
        <div>
          <p className="mb-4">
            Welcome, {user.displayName} ({user.email})
          </p>


// Sign out of Firebase

          <button
            onClick={firebaseSignOut}
            className="bg-red-600 text-white px-4 py-2 rounded mb-4"
          >
            Sign Out
          </button>

          <div>
            <Link
              href="/week-9/shopping-list"
              className="text-blue-600 underline"
            >
              Go to Shopping List
            </Link>
          </div>
        </div>
      )}
  </main>
  );
}