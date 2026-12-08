import { topLangsCard } from "@/cards/langs-card";
import { errorCard } from "@/errors";
import { fetchLanguages } from "@/github";
import { filterTopLang } from "@/langUtils";

export async function handleTopLangs(params: URLSearchParams): Promise<Response> {
  const username = params.get("username");

  if (!username) {
    return new Response(errorCard("Username is required."), {
      headers: { "Content-Type": "image/svg+xml" },
    });
  }

  const hide = params.get("hide")?.split(",") ?? [];
  const hideBorder = params.get("hideBorder") == "true";
  const hideTitle = params.get("hideTitle") == "true";
  const borderRadius = Number(params.get("borderRadius")) || 4.5
  const data = await fetchLanguages(username);
  if (!data) {
    return new Response(errorCard("User not found."), {
      headers: { "Content-Type": "image/svg+xml" },
    });
  }

  const langs = filterTopLang(data);

  return new Response(topLangsCard(langs, { hide, hideTitle, hideBorder, borderRadius, username }), {
    headers: { "Content-Type": "image/svg+xml" },
  });
}

