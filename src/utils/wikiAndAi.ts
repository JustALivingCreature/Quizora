export interface WikiSummaryResult {
  title: string;
  description?: string;
  extract: string;
  thumbnailUrl?: string;
  pageUrl: string;
}

export async function fetchWikipediaSummary(query: string): Promise<WikiSummaryResult> {
  const clean = query.trim();
  if (!clean) {
    throw new Error("Enter a topic to look up on Wikipedia.");
  }

  // First try direct summary endpoint
  const directSlug = encodeURIComponent(clean.replace(/\s+/g, "_"));
  const directRes = await fetch(
    `https://en.wikipedia.org/api/rest_v1/page/summary/${directSlug}`,
    { headers: { Accept: "application/json" } },
  );

  if (directRes.ok) {
    const data = await directRes.json();
    if (data?.extract && data?.type !== "disambiguation") {
      return {
        title: data.title || clean,
        description: data.description,
        extract: data.extract,
        thumbnailUrl: data.thumbnail?.source,
        pageUrl: data.content_urls?.desktop?.page || `https://en.wikipedia.org/wiki/${directSlug}`,
      };
    }
  }

  // Fallback to Wikipedia OpenSearch to find best matching article title
  const searchRes = await fetch(
    `https://en.wikipedia.org/w/api.php?action=opensearch&search=${encodeURIComponent(clean)}&limit=1&namespace=0&format=json&origin=*`,
  );
  if (!searchRes.ok) {
    throw new Error("Could not reach Wikipedia right now. Check your internet connection.");
  }
  const searchJson = (await searchRes.json()) as [string, string[], string[], string[]];
  const matchedTitle = searchJson?.[1]?.[0];
  if (!matchedTitle) {
    throw new Error(`No Wikipedia article found for "${clean}". Try a broader engineering keyword.`);
  }

  const resolvedSlug = encodeURIComponent(matchedTitle.replace(/\s+/g, "_"));
  const sumRes = await fetch(
    `https://en.wikipedia.org/api/rest_v1/page/summary/${resolvedSlug}`,
    { headers: { Accept: "application/json" } },
  );
  if (!sumRes.ok) {
    throw new Error(`Found "${matchedTitle}", but could not load its summary.`);
  }
  const data = await sumRes.json();
  return {
    title: data.title || matchedTitle,
    description: data.description,
    extract: data.extract || "Summary unavailable for this article.",
    thumbnailUrl: data.thumbnail?.source,
    pageUrl: data.content_urls?.desktop?.page || `https://en.wikipedia.org/wiki/${resolvedSlug}`,
  };
}

export async function checkAiServerHealth(): Promise<{ online: boolean; aiAvailable: boolean }> {
  try {
    const res = await fetch("/api/health");
    if (!res.ok) return { online: false, aiAvailable: false };
    const data = await res.json();
    return { online: true, aiAvailable: Boolean(data?.aiAvailable) };
  } catch {
    return { online: false, aiAvailable: false };
  }
}

async function postAiRoute<T extends object>(endpoint: string, payload: T): Promise<string> {
  let res: Response;
  try {
    res = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
  } catch {
    throw new Error(
      "AI backend is unreachable (for example, on static GitHub Pages or offline mode). Use Live Wikipedia Explorer and the Built-In Offline Study Kits right beside this panel!",
    );
  }

  const contentType = res.headers.get("content-type") || "";
  if (!contentType.includes("application/json")) {
    throw new Error(
      "This deployment is running in free static mode without an AI server route. Live Wikipedia Lookup and Curated Resource Recommendations remain 100% active!",
    );
  }

  const data = await res.json();
  if (!res.ok) {
    throw new Error(data?.error || "AI Study Coach could not complete your request.");
  }
  return String(data.answer || "");
}

export function askAiExplain(payload: {
  question: string;
  chosenOption?: string;
  correctOption?: string;
  concept?: string;
  topicName?: string;
  subjectName?: string;
}): Promise<string> {
  return postAiRoute("/api/ai/explain", payload);
}

export function askAiCoach(payload: {
  prompt: string;
  weakTopics?: string[];
  calibrationSummary?: string;
  studentName?: string;
}): Promise<string> {
  return postAiRoute("/api/ai/coach", payload);
}

export function askAiRecommend(payload: {
  subjectName: string;
  topicName: string;
  missedConcepts?: string[];
  goal?: string;
}): Promise<string> {
  return postAiRoute("/api/ai/recommend", payload);
}
