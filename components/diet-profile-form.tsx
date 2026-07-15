import Link from "next/link";

const exclusions = ["Honey", "Gelatin", "Dairy", "Ghee", "Fish sauce", "Worcestershire"];

export function DietProfileForm() {
  return (
    <section className="rounded-3xl bg-white p-6 shadow-sm sm:p-10">
      <p className="text-sm font-medium text-emerald-700">Find your next meal</p>
      <h1 className="mt-2 text-4xl font-semibold tracking-tight text-stone-900">
        Food that fits your plate.
      </h1>
      <p className="mt-4 max-w-xl text-stone-600">
        Tell us where you are and what you avoid. We&apos;ll use this profile for future dish-by-dish recommendations.
      </p>

      <form className="mt-8 space-y-7">
        <div>
          <label className="block text-sm font-medium text-stone-800" htmlFor="location">
            Location
          </label>
          <input
            className="mt-2 w-full rounded-xl border border-stone-300 px-4 py-3 outline-none transition focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100"
            id="location"
            name="location"
            placeholder="City, neighborhood, or ZIP code"
            type="text"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-stone-800" htmlFor="diet">
            Diet profile
          </label>
          <select
            className="mt-2 w-full rounded-xl border border-stone-300 bg-white px-4 py-3 outline-none transition focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100"
            defaultValue="vegan"
            id="diet"
            name="diet"
          >
            <option value="vegan">Vegan</option>
            <option value="vegetarian">Vegetarian</option>
            <option value="pescatarian">Pescatarian</option>
          </select>
        </div>

        <fieldset>
          <legend className="text-sm font-medium text-stone-800">Additional exclusions</legend>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            {exclusions.map((exclusion) => (
              <label className="flex items-center gap-3 rounded-xl border border-stone-200 p-3 text-sm text-stone-700" key={exclusion}>
                <input className="size-4 accent-emerald-700" name="exclusions" type="checkbox" value={exclusion.toLowerCase()} />
                {exclusion}
              </label>
            ))}
          </div>
        </fieldset>

        <div>
          <label className="block text-sm font-medium text-stone-800" htmlFor="allergies">
            Allergies or other notes
          </label>
          <textarea
            className="mt-2 min-h-24 w-full rounded-xl border border-stone-300 px-4 py-3 outline-none transition focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100"
            id="allergies"
            name="allergies"
            placeholder="For example: peanuts, shellfish, or soy"
          />
        </div>

        <Link className="inline-flex rounded-xl bg-emerald-700 px-5 py-3 font-medium text-white transition hover:bg-emerald-800 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2" href="/results">
          View placeholder results
        </Link>
      </form>
    </section>
  );
}
