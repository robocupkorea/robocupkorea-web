import { createSign } from "node:crypto";
import { spawnSync } from "node:child_process";
import { mkdir, mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";

const folderId = process.env.DRIVE_CONTENT_FOLDER_ID;
const key = process.env.DRIVE_SERVICE_ACCOUNT_JSON;
if (!folderId || !key) {
  throw new Error("Set DRIVE_CONTENT_FOLDER_ID and DRIVE_SERVICE_ACCOUNT_JSON.");
}

async function request(url, options) {
  const response = await fetch(url, { ...options, signal: AbortSignal.timeout(30_000) });
  if (!response.ok) throw new Error(`Google Drive request failed (HTTP ${response.status}).`);
  return response;
}

const account = JSON.parse(key);
const now = Math.floor(Date.now() / 1000);
const encode = (value) => Buffer.from(JSON.stringify(value)).toString("base64url");
const tokenUrl = "https://oauth2.googleapis.com/token";
const claims = encode({
  iss: account.client_email,
  scope: "https://www.googleapis.com/auth/drive.readonly",
  aud: tokenUrl,
  iat: now,
  exp: now + 3600,
});
const payload = `${encode({ alg: "RS256", typ: "JWT" })}.${claims}`;
const signature = createSign("RSA-SHA256").update(payload).sign(account.private_key, "base64url");
const tokenResponse = await request(tokenUrl, {
  method: "POST",
  body: new URLSearchParams({
    grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
    assertion: `${payload}.${signature}`,
  }),
});
const { access_token: token } = await tokenResponse.json();
const headers = { Authorization: `Bearer ${token}` };
const base = "https://www.googleapis.com/drive/v3/files";
const folderMime = "application/vnd.google-apps.folder";
const metadata = await request(
  `${base}/${encodeURIComponent(folderId)}?fields=mimeType&supportsAllDrives=true`,
  { headers },
);
if ((await metadata.json()).mimeType !== folderMime) throw new Error("Drive content ID is not a folder.");

const root = await mkdtemp(path.join(tmpdir(), "rcko-content-"));
let count = 0;
async function downloadTree(id, destination) {
  if (!/^[\w-]+$/.test(id)) throw new Error("Invalid Drive folder ID.");
  const names = new Set();
  let pageToken;
  do {
    const params = new URLSearchParams({
      q: `'${id}' in parents and trashed = false and (mimeType = '${folderMime}' or name contains '.md')`,
      fields: "nextPageToken,files(id,name,mimeType,size)",
      includeItemsFromAllDrives: "true",
      supportsAllDrives: "true",
      pageSize: "100",
    });
    if (pageToken) params.set("pageToken", pageToken);
    const listing = await request(`${base}?${params}`, { headers });
    const data = await listing.json();
    pageToken = data.nextPageToken;
    for (const file of data.files) {
      const folder = file.mimeType === folderMime;
      if (!folder && (!file.name.endsWith(".md") || file.name === "README.md")) continue;
      if (file.mimeType.startsWith("application/vnd.google-apps.") && !folder)
        throw new Error("Use uploaded Markdown files, not Google Docs or shortcuts.");
      if (!file.name || /[\\/\x00-\x1f]/.test(file.name) || [".", ".."].includes(file.name))
        throw new Error("Unsafe Drive filename.");
      if (names.has(file.name)) throw new Error(`Duplicate Drive filename: ${file.name}`);
      names.add(file.name);
      const target = path.join(destination, file.name);
      if (folder) {
        await mkdir(target);
        await downloadTree(file.id, target);
      } else {
        if (!file.size || Number(file.size) > 1024 * 1024)
          throw new Error(`Invalid Markdown size: ${file.name}`);
        const response = await request(
          `${base}/${encodeURIComponent(file.id)}?alt=media&supportsAllDrives=true`,
          { headers },
        );
        await writeFile(target, await response.text(), { flag: "wx" });
        count++;
      }
    }
  } while (pageToken);
}

try {
  await downloadTree(folderId, root);
  if (!count) throw new Error("The Drive folder contains no Markdown.");
  console.log(`Downloaded ${count} Markdown files for this build.`);
  const result = spawnSync("npm", ["run", "build"], {
    stdio: "inherit",
    env: { ...process.env, CONTENT_ROOT: root, DRIVE_SERVICE_ACCOUNT_JSON: "" },
  });
  if (result.error) throw result.error;
  process.exitCode = result.status ?? 1;
} finally {
  await rm(root, { recursive: true });
}
