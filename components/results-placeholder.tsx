import Link from "next/link";

export function ResultsPlaceholder() {
  return (
    <section className="rounded-3xl bg-white p-6 text-center shadow-sm sm:p-12">
      <p className="text-sm font-medium text-emerald-700">Results</p>
      <h1 className="mt-2 text-4xl font-semibold tracking-tight text-stone-900">Your dish matches will appear here.</h1>
      <p className="mx-auto mt-4 max-w-lg text-stone-600">
        Restaurant discovery and itemized dietary checks have not been connected yet.
      </p>
      <Link className="mt-8 inline-flex rounded-xl border border-emerald-700 px-5 py-3 font-medium text-emerald-800 transition hover:bg-emerald-50 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2" href="/">
        Change preferences
      </Link>
    </section>
  );
}
