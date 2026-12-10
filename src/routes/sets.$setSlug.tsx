import { createFileRoute } from "@tanstack/react-router";
import { SetDetailPage } from "@/components/jewellery-site";
import { getPublicSetBySlugFn } from "@/lib/catalogue-api";
import type { PublicSetDetailResponse } from "@/lib/image-management";

export const Route = createFileRoute("/sets/$setSlug")({
  loader: async ({ params }): Promise<PublicSetDetailResponse> =>
    getPublicSetBySlugFn({ data: { slug: params.setSlug } }),
  head: ({ loaderData }: { loaderData?: PublicSetDetailResponse | undefined }) => ({
    meta: [
      {
        title: loaderData?.set
          ? `${loaderData.set.name} — Bohra’s Jewellery`
          : "Curated Jewellery Set — Bohra’s Jewellery",
      },
      {
        name: "description",
        content:
          loaderData?.set?.description ||
          loaderData?.set?.shortDescription ||
          (loaderData?.set
            ? `${loaderData.set.name} — Bohra’s Jewellery.`
            : "Custom jewellery collection at Bohra’s Jewellery."),
      },
    ],
  }),
  component: SetDetailRoute,
});

function SetDetailRoute() {
  const detail = Route.useLoaderData();
  return <SetDetailPage detail={detail} />;
}
