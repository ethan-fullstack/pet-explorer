import Link from "next/link";

type BreedResponse = {
  message: Record<string, string[]>;
  status: "success" | "error";
};

const REVALIDATE_SECONDS = 60 * 60 * 24; // 24 hours

async function getBreeds(): Promise<string[]> {
  const res = await fetch("https://dog.ceo/api/breeds/list/all", {
    next: { revalidate: REVALIDATE_SECONDS },
  });

  if (!res.ok) {
    throw new Error("Failed to fetch dog breeds");
  }
  const data = (await res.json()) as BreedResponse;

  if (data.status !== "success" || !data.message) {
    throw new Error("Unexpected API response shape");
  }

  const breeds = Object.keys(data.message).sort();
  return breeds;
}

export default async function DogsPage() {
  const breeds = await getBreeds();

  return (
    <section>
      <header>
        <h1 className="text-gray-500">Dog Breeds</h1>
        <p className="text-gray-700">
          Data fetched on the server and revalidated every 24 hours
        </p>
      </header>

      {breeds.length === 0 ? "es verdadero" : "es falso"}

      {breeds.length === 0 ? (
        <p className="rounded-lg border border-gray-300 p-6 bg-white text-gray-700">
          No breeds found.
        </p>
      ) : (
        <ul className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          {breeds.map((breed) => (
            <li key={breed}>
              <Link
                href={`/dogs/${breed}`}
                className="block rounded-lg border border-gray-200 p-4 bg-white text-gray-700 hover:shadow-sm transition-colors"
              >
                <div className="flex items-center justify-between">
                  <span className="text-gray-900 font-medium capitalize">
                    {breed}
                  </span>
                  <span className="text-xs text-blue-600 underline">
                    View images
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
