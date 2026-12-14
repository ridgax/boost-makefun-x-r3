// Boost X round 2 entry for make.fun
// Slug: boost-x-daily-20261213-2000
// Play code: makefun-delta-crown-dart

export const SLUG = "boost-x-daily-20261213-2000";
export const PLAY_CODE = "makefun-delta-crown-dart";
export const ACCOUNT = "lucidraint";

export const POST_IDS = [
  "2132269609348907407",
  "2132270202993991916",
  "2132270356480340290",
  "2132271486522257814",
] as const;

export function postUrl(account: string, id: string): string {
  return `https://x.com/${account}/status/${id}`;
}

// POSTS.json format: { "posts": ["https://x.com/<account>/status/<id>", ...] }
// i.e. posts is an array of URL strings, not objects.
export const POSTS: string[] = POST_IDS.map((id) => postUrl(ACCOUNT, id));

/**
 * Validate that the entry contains exactly four distinct post URLs,
 * all from the expected account, with well-formed status URLs.
 * Posts are parsed as strings.
 */
export function validatePosts(posts: string[]): boolean {
  if (posts.length !== 4) return false;
  if (!posts.every((post) => typeof post === "string")) return false;

  const urls = new Set(posts);
  if (urls.size !== 4) return false;

  return posts.every((post) => {
    const match = post.match(
      new RegExp(`^https://x\\.com/${ACCOUNT}/status/(\\d+)$`),
    );
    return match !== null && post === postUrl(ACCOUNT, match[1]);
  });
}

export function parsePosts(data: unknown): string[] {
  if (
    typeof data !== "object" ||
    data === null ||
    !("posts" in data) ||
    !Array.isArray((data as { posts: unknown }).posts) ||
    !(data as { posts: unknown[] }).posts.every(
      (post) => typeof post === "string",
    )
  ) {
    throw new Error('Invalid POSTS.json: expected { "posts": string[] }');
  }
  return (data as { posts: string[] }).posts;
}

export function main(): void {
  if (!validatePosts(POSTS)) {
    throw new Error("Invalid Boost X entry: expected 4 distinct @lucidraint posts");
  }

  console.log(`make.fun Boost X entry: ${SLUG}`);
  console.log(`Play code: ${PLAY_CODE}`);
  for (const post of POSTS) {
    console.log(`@${ACCOUNT} ${post}`);
  }
  console.log("OK: 4 distinct @lucidraint posts validated");
}

if (import.meta.main) {
  main();
}
