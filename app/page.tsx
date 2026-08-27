import { fetchGraphQL } from "@/lib/wordpress/client";
import { GET_SITE_INFO } from "@/lib/wordpress/queries/site";
import type { SiteInfoQuery } from "@/types/wordpress";

export default async function HomePage() {
  const data =
    await fetchGraphQL<SiteInfoQuery>(
      GET_SITE_INFO
    );

  return (
    <main className="mx-auto max-w-6xl px-6 py-20">
      <h1 className="text-4xl font-bold">
        {data.generalSettings.title}
      </h1>

      <p className="mt-3 text-gray-600">
        {data.generalSettings.description}
      </p>

      <div className="mt-12">
        <h2 className="text-2xl font-semibold">
          WordPress Pages
        </h2>

        <div className="mt-6 space-y-3">
          {data.pages.nodes.map((page) => (
            <div
              key={page.id}
              className="border-b py-3"
            >
              <strong>{page.title}</strong>

              <span className="ml-3 text-gray-500">
                {page.uri}
              </span>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}