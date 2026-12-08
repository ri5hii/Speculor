import { errorCard } from "@/errors";
import { fetchMiniMetric } from "@/github";
import { statsMini, langMini } from "@/cards/mini-badge";
import { getLanguageIcon } from "@/icons/icons";
import { formatNumber } from "@/utils";

export async function handleMini(params: URLSearchParams): Promise<Response> {
  const type = params.get("type");

  if (type === "label") {
    return serveLabel(params);
  }

  if (type === "githubStat") {
    return serveGithubStat(params);
  }

  return new Response(errorCard("Unknown badge type."), {
    headers: { "Content-Type": "image/svg+xml" },
  });
}

async function serveGithubStat(params: URLSearchParams): Promise<Response> {
  const username = params.get("username");
  if (!username) {
    return new Response(errorCard("Username is required."), {
      headers: { "Content-Type": "image/svg+xml" },
    });
  }

  const metric = params.get("metric");
  if (!metric) {
    return new Response(errorCard("Metric is required."), {
      headers: { "Content-Type": "image/svg+xml" },
    });
  }

  const field = fetchMiniMetric(username, metric);
  if (!field) {
    return new Response(errorCard("Unknown metric."), {
      headers: { "Content-Type": "image/svg+xml" },
    });
  }

  const value = await fetchMiniMetric(username, metric);
  if (value === undefined) {
    return new Response(errorCard("Unknown metric."), {
      headers: { "Content-Type": "image/svg+xml" },
    });
  }

  const label = params.get("label") ?? metric;
  const color = params.get("color") ?? undefined;

  return new Response(statsMini(label, formatNumber(value), { color }), {
    headers: { "Content-Type": "image/svg+xml" },
  });
}

function serveLabel(params: URLSearchParams): Response {
  const lang = params.get("lang");
  if (!lang) {
    return new Response(errorCard("Language is required."), {
      headers: { "Content-Type": "image/svg+xml" },
    });
  }

  const icon = getLanguageIcon(lang);
  if (!icon) {
    return new Response(errorCard("Unknown language."), {
      headers: { "Content-Type": "image/svg+xml" },
    });
  }

  const color = params.get("color") ?? undefined;
  return new Response(langMini(icon, { color }), {
    headers: { "Content-Type": "image/svg+xml" },
  });
}
