const repo = "mapleorzzz/PCC-Chart-Collection";
const api = `https://api.github.com/repos/${repo}`;
const uploadDirectory = "public/uploads";
const referenceFiles = [
  "src/data/charts.json",
  "src/data/projects.json",
  "src/data/scheduled-charts.json"
];
const gracePeriodMs = 7 * 24 * 60 * 60 * 1000;

type GitHubFile = { name: string; path: string; sha: string; type: string; size?: number };
type GitHubContentFile = { content: string; sha: string };

async function github(path: string, init?: RequestInit) {
  const token = process.env.GITHUB_TOKEN;
  if (!token) throw new Error("GITHUB_TOKEN is not configured");
  return fetch(`${api}${path}`, {
    ...init,
    headers: {
      Accept: "application/vnd.github+json",
      Authorization: `Bearer ${token}`,
      "X-GitHub-Api-Version": "2022-11-28",
      ...(init?.headers || {})
    },
    cache: "no-store"
  });
}

function collectUploadReferences(value: unknown, references: Set<string>) {
  if (typeof value === "string") {
    try {
      const pathname = new URL(value).pathname;
      const match = pathname.match(/(?:^|\/)public\/uploads\/([^/]+)$/) ||
        pathname.match(/(?:^|\/)uploads\/([^/]+)$/);
      if (match?.[1]) references.add(decodeURIComponent(match[1]));
    } catch {
      const match = value.match(/(?:^|\/)public\/uploads\/([^/?#]+)|(?:^|\/)uploads\/([^/?#]+)/);
      const name = match?.[1] || match?.[2];
      if (name) references.add(decodeURIComponent(name));
    }
    return;
  }
  if (Array.isArray(value)) {
    for (const item of value) collectUploadReferences(item, references);
    return;
  }
  if (value && typeof value === "object") {
    for (const item of Object.values(value as Record<string, unknown>)) {
      collectUploadReferences(item, references);
    }
  }
}

export async function cleanupUnusedJacketImages() {
  const dataResponses = await Promise.all(referenceFiles.map((path) =>
    github(`/contents/${path}`)
  ));
  if (dataResponses.some((response) => !response.ok)) {
    throw new Error("ジャケット参照データを取得できませんでした。安全のため画像削除を中止しました。");
  }
  const dataFiles = await Promise.all(dataResponses.map((response) =>
    response.json() as Promise<GitHubContentFile>
  ));
  const references = new Set<string>();
  for (const file of dataFiles) {
    const parsed = JSON.parse(Buffer.from(file.content, "base64").toString("utf8")) as unknown;
    collectUploadReferences(parsed, references);
  }

  const entries: GitHubFile[] = [];
  for (let page = 1; ; page += 1) {
    const listingResponse = await github(`/contents/${uploadDirectory}?ref=main&per_page=100&page=${page}`);
    if (!listingResponse.ok) {
      throw new Error("uploadsフォルダを取得できませんでした。安全のため画像削除を中止しました。");
    }
    const pageEntries = await listingResponse.json() as GitHubFile[];
    entries.push(...pageEntries);
    if (pageEntries.length < 100) break;
  }
  const now = Date.now();
  const deleted: string[] = [];
  let keptRecent = 0;

  for (const file of entries) {
    if (file.type !== "file" || !/\.(?:png|jpe?g|webp|gif)$/i.test(file.name)) continue;
    if (references.has(file.name)) continue;

    // Upload filenames are prefixed with Date.now(). Keep recent uploads so an
    // image can be uploaded first and attached to a chart in a later save.
    const timestampMatch = file.name.match(/^(\d{13})-/);
    if (!timestampMatch) continue;
    const uploadedAt = Number(timestampMatch[1]);
    if (!Number.isFinite(uploadedAt) || now - uploadedAt < gracePeriodMs) {
      keptRecent += 1;
      continue;
    }

    const deleteResponse = await github(`/contents/${uploadDirectory}/${encodeURIComponent(file.name)}`, {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        message: `admin: remove unused jacket image ${file.name}`,
        sha: file.sha,
        branch: "main"
      })
    });
    if (!deleteResponse.ok) {
      const detail = await deleteResponse.json().catch(() => ({}));
      throw new Error(detail.message || `画像 ${file.name} の削除に失敗しました。`);
    }
    deleted.push(file.name);
  }

  return { deleted, keptRecent };
}
