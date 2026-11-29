import Link from "next/link";

export default function Page() {
  return (
    <main className="min-h-screen bg-green-50 p-8">
      <h1 className="mb-6 text-4xl font-bold text-green-800">Week 10</h1>
      <Link
        href="/week-10/shopping-list"
        className="rounded bg-green-700 px-4 py-2 font-semibold text-white hover:bg-green-800"
      >
        Open Shopping List
      </Link>
    </main>
  );
}
