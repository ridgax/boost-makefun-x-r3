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

export interface BoostPost {
  account: string;
  id: string;
  url: string;
}

export function postUrl(account: string, id: string): string {
  return `https://x.com/${account}/status/${id}`;
}

export const POSTS: BoostPost[] = POST_IDS.map((id) => ({
  account: ACCOUNT,
  id,
  url: postUrl(ACCOUNT, id),
}));

/**
 * Validate that the entry contains exactly four distinct posts,
 * all from the expected account, with well-formed status URLs.
 */
export function validatePosts(posts: BoostPost[]): boolean {
  if (posts.length !== 4) return false;

  const ids = new Set(posts.map((post) => post.id));
  if (ids.size !== 4) return false;

  const urls = new Set(posts.map((post) => post.url));
  if (urls.size !== 4) return false;

  return posts.every(
    (post) =>
      post.account === ACCOUNT &&
      /^\d+$/.test(post.id) &&
      post.url === postUrl(ACCOUNT, post.id),
  );
}

export function main(): void {
  if (!validatePosts(POSTS)) {
    throw new Error("Invalid Boost X entry: expected 4 distinct @lucidraint posts");
  }

  console.log(`make.fun Boost X entry: ${SLUG}`);
  console.log(`Play code: ${PLAY_CODE}`);
  for (const post of POSTS) {
    console.log(`@${post.account} ${post.url}`);
  }
  console.log("OK: 4 distinct @lucidraint posts validated");
}

if (import.meta.main) {
  main();
}
