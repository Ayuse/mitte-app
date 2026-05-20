export type MockUser = {
  id: string;
  email: string;
  name: string;
};

export type MockModel = {
  id: string;
  name: string;
  kind: "image" | "video";
  result_url: string;
  estimate_seconds: number;
};

export type MockJobStatus =
  | "queued"
  | "preparing"
  | "running"
  | "encoding"
  | "completed"
  | "failed";

export type MockJob = {
  id: string;
  user_id: string;
  model: string;
  prompt: string;
  status: MockJobStatus;
  progress: number;
  created_at: number;
  result_url?: string;
  cost_credits?: number;
  queue_position?: number;
  failure_reason?: string;
};

const MODELS: MockModel[] = [
  {
    id: "nano_banana_2",
    name: "Nano Banana 2",
    kind: "image",
    result_url:
      "https://cdn.mitte.ai/mitte-prod/u/yghBv272/image/d65bf088-97db-4f3a-bb8d-fc338a1f1210.jpg?width=500&quality=90",
    estimate_seconds: 6,
  },
  {
    id: "gpt_image_2",
    name: "GPT Image 2",
    kind: "image",
    result_url:
      "https://cdn.mitte.ai/mitte-prod/u/yghBv272/image/ae9b8d99-e639-4233-8497-368e0ed34e49.jpg?width=500&quality=90",
    estimate_seconds: 5,
  },
  {
    id: "seedance_2_0",
    name: "Seedance 2.0",
    kind: "video",
    result_url:
      "https://cdn.mitte.ai/mitte-prod/u/yghBv272/attachments/e6ee33bf-c033-47f6-a9f7-5034005cad02__61605aac-bf09-48a7-ac13-e7090fa6717f.mp4?width=500",
    estimate_seconds: 12,
  },
  {
    id: "veo3_1",
    name: "Veo 3.1",
    kind: "video",
    result_url:
      "https://cdn.mitte.ai/mitte-prod/u/yghBv272/attachments/uploads/1a933cbf-c986-4c80-8d08-ee092ed16fdf.mp4?width=500",
    estimate_seconds: 18,
  },
];

type Globals = {
  tokens: Map<string, MockUser>;
  jobs: Map<string, MockJob>;
};

const globalKey = Symbol.for("__mitte_mock_store__");
type GlobalThisWithStore = typeof globalThis & {
  [k: symbol]: Globals | undefined;
};

const g = globalThis as GlobalThisWithStore;
const existing = g[globalKey];
const store: Globals = existing ?? {
  tokens: new Map(),
  jobs: new Map(),
};
if (!existing) {
  g[globalKey] = store;
}

const DEMO_USER: MockUser = {
  id: "u_demo_001",
  email: "demo@mitte.ai",
  name: "Demo Account",
};

export const listModels = (): MockModel[] => MODELS;

export const getModel = (id: string): MockModel | undefined =>
  MODELS.find((m) => m.id === id);

export const issueToken = (
  user: Partial<MockUser> = {}
): { token: string; user: MockUser } => {
  const token = `mitte_pk_${randomId(28)}`;
  const merged: MockUser = { ...DEMO_USER, ...user };
  store.tokens.set(token, merged);
  return { token, user: merged };
};

// Tokens are validated statelessly so the mock survives serverless
// cold starts (in-memory state evaporates between Vercel invocations).
// Anyone holding a well-formed `mitte_pk_*` token resolves to the demo
// user — acceptable for a public mock; a real Mitte backend would
// verify signed JWTs or hit a persistent token store.
const TOKEN_PATTERN = /^mitte_pk_[A-Za-z0-9]{16,}$/;

export const lookupToken = (token: string | undefined): MockUser | null => {
  if (!token) return null;
  const known = store.tokens.get(token);
  if (known) return known;
  if (TOKEN_PATTERN.test(token)) return { ...DEMO_USER };
  return null;
};

export const revokeToken = (token: string): void => {
  store.tokens.delete(token);
};

// Job IDs encode their own state so any serverless instance can
// reconstruct the job from clock math without persistent storage.
// Format: `job_<base64url(JSON payload)>`. Same warm instance still
// short-circuits via the in-memory store to preserve queue_position.
type EncodedJob = {
  m: string; // model id
  p: string; // prompt (truncated for ID length safety)
  c: number; // created_at (epoch ms)
  u: string; // user_id
  n: string; // nonce for uniqueness
};

const PROMPT_MAX_FOR_ID = 200;
const b64url = (s: string) =>
  Buffer.from(s, "utf8")
    .toString("base64")
    .replace(/=+$/g, "")
    .replace(/\+/g, "-")
    .replace(/\//g, "_");

const b64urlDecode = (s: string): string | null => {
  try {
    const pad = s.length % 4 ? "=".repeat(4 - (s.length % 4)) : "";
    const norm = s.replace(/-/g, "+").replace(/_/g, "/") + pad;
    return Buffer.from(norm, "base64").toString("utf8");
  } catch {
    return null;
  }
};

const encodeJobId = (payload: EncodedJob): string =>
  `job_${b64url(JSON.stringify(payload))}`;

const decodeJobId = (id: string): EncodedJob | null => {
  if (!id.startsWith("job_")) return null;
  const raw = b64urlDecode(id.slice(4));
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw) as Partial<EncodedJob>;
    if (
      typeof parsed.m === "string" &&
      typeof parsed.p === "string" &&
      typeof parsed.c === "number" &&
      typeof parsed.u === "string" &&
      typeof parsed.n === "string"
    ) {
      return parsed as EncodedJob;
    }
    return null;
  } catch {
    return null;
  }
};

export const createJob = (input: {
  user_id: string;
  model: string;
  prompt: string;
}): MockJob => {
  const modelMeta = getModel(input.model);
  if (!modelMeta) {
    throw new Error(`unknown model: ${input.model}`);
  }
  const created_at = Date.now();
  const id = encodeJobId({
    m: input.model,
    p: input.prompt.slice(0, PROMPT_MAX_FOR_ID),
    c: created_at,
    u: input.user_id,
    n: randomId(4),
  });
  const job: MockJob = {
    id,
    user_id: input.user_id,
    model: input.model,
    prompt: input.prompt,
    status: "queued",
    progress: 0,
    created_at,
    queue_position: Math.floor(Math.random() * 3) + 1,
  };
  store.jobs.set(id, job);
  return job;
};

export const getJob = (id: string, user_id: string): MockJob | null => {
  const cached = store.jobs.get(id);
  if (cached) {
    if (cached.user_id !== user_id) return null;
    return advance(cached);
  }
  // Cold-start path: rebuild the job from the encoded id.
  const decoded = decodeJobId(id);
  if (!decoded) return null;
  if (decoded.u !== user_id) return null;
  if (!getModel(decoded.m)) return null;
  const reconstructed: MockJob = {
    id,
    user_id: decoded.u,
    model: decoded.m,
    prompt: decoded.p,
    status: "queued",
    progress: 0,
    created_at: decoded.c,
    queue_position: 1,
  };
  store.jobs.set(id, reconstructed);
  return advance(reconstructed);
};

export const listJobs = (user_id: string): MockJob[] =>
  Array.from(store.jobs.values())
    .filter((j) => j.user_id === user_id)
    .sort((a, b) => b.created_at - a.created_at)
    .slice(0, 25)
    .map(advance);

const QUEUE_MS = 1200;

const advance = (job: MockJob): MockJob => {
  if (job.status === "completed" || job.status === "failed") return job;
  const model = getModel(job.model);
  if (!model) return job;
  const totalMs = QUEUE_MS + model.estimate_seconds * 1000;
  const elapsed = Date.now() - job.created_at;
  const ratio = Math.min(1, elapsed / totalMs);

  job.progress = ratio;

  if (ratio >= 1) {
    job.status = "completed";
    job.progress = 1;
    job.result_url = model.result_url;
    job.cost_credits = +(model.estimate_seconds * 0.012).toFixed(3);
    job.queue_position = undefined;
  } else if (ratio >= 0.95) {
    job.status = "encoding";
    job.queue_position = undefined;
  } else if (ratio >= 0.2) {
    job.status = "running";
    job.queue_position = undefined;
  } else if (ratio >= 0.08) {
    job.status = "preparing";
    job.queue_position = undefined;
  } else {
    job.status = "queued";
    job.queue_position = Math.max(
      1,
      (job.queue_position ?? 1) - Math.floor(elapsed / 400)
    );
  }

  store.jobs.set(job.id, job);
  return job;
};

const randomId = (n: number): string => {
  const alphabet =
    "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
  let out = "";
  for (let i = 0; i < n; i++) {
    out += alphabet[Math.floor(Math.random() * alphabet.length)];
  }
  return out;
};

// ─── Soul ID ────────────────────────────────────────────────
// Same stateless trick as jobs: encode { name, photos, c, u, n } into
// the soul_id so any serverless instance can decode + advance status.

export type MockSoulIdStatus = "training" | "ready" | "failed";
export type MockSoulId = {
  id: string;
  user_id: string;
  name: string;
  photos: number;
  status: MockSoulIdStatus;
  progress: number;
  created_at: number;
  reference_id?: string;
  failure_reason?: string;
};

type EncodedSoul = {
  n: string; // name
  p: number; // photo count
  c: number; // created_at
  u: string; // user_id
  r: string; // random nonce
};

const SOUL_TRAINING_MS = 120_000; // mock training time

const encodeSoulId = (payload: EncodedSoul): string =>
  `soul_${b64url(JSON.stringify(payload))}`;

const decodeSoulId = (id: string): EncodedSoul | null => {
  if (!id.startsWith("soul_")) return null;
  const raw = b64urlDecode(id.slice(5));
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw) as Partial<EncodedSoul>;
    if (
      typeof parsed.n === "string" &&
      typeof parsed.p === "number" &&
      typeof parsed.c === "number" &&
      typeof parsed.u === "string" &&
      typeof parsed.r === "string"
    ) {
      return parsed as EncodedSoul;
    }
    return null;
  } catch {
    return null;
  }
};

const advanceSoul = (soul: MockSoulId): MockSoulId => {
  if (soul.status === "ready" || soul.status === "failed") return soul;
  if (soul.photos < 3) {
    soul.status = "failed";
    soul.failure_reason = "Need at least 3 photos";
    return soul;
  }
  const elapsed = Date.now() - soul.created_at;
  const ratio = Math.min(1, elapsed / SOUL_TRAINING_MS);
  soul.progress = ratio;
  if (ratio >= 1) {
    soul.status = "ready";
    soul.reference_id = soul.id;
  } else {
    soul.status = "training";
  }
  return soul;
};

export const createSoulId = (input: {
  user_id: string;
  name: string;
  photos: number;
}): MockSoulId => {
  const created_at = Date.now();
  const id = encodeSoulId({
    n: input.name.slice(0, 60),
    p: input.photos,
    c: created_at,
    u: input.user_id,
    r: randomId(4),
  });
  return advanceSoul({
    id,
    user_id: input.user_id,
    name: input.name,
    photos: input.photos,
    status: "training",
    progress: 0,
    created_at,
  });
};

export const getSoulId = (id: string, user_id: string): MockSoulId | null => {
  const decoded = decodeSoulId(id);
  if (!decoded) return null;
  if (decoded.u !== user_id) return null;
  return advanceSoul({
    id,
    user_id: decoded.u,
    name: decoded.n,
    photos: decoded.p,
    status: "training",
    progress: 0,
    created_at: decoded.c,
  });
};

// ─── Uploads ────────────────────────────────────────────────
// Uploads are even more ephemeral — encode just enough to recognize
// + display. The mock doesn't actually store bytes.

export type MockUpload = {
  id: string;
  user_id: string;
  filename: string;
  size_bytes: number;
  kind: "image" | "video" | "audio" | "other";
  created_at: number;
};

const detectKind = (filename: string): MockUpload["kind"] => {
  const lower = filename.toLowerCase();
  if (/\.(jpg|jpeg|png|webp|gif|heic|tiff?)$/.test(lower)) return "image";
  if (/\.(mp4|mov|webm|m4v|avi)$/.test(lower)) return "video";
  if (/\.(mp3|wav|m4a|ogg|aac)$/.test(lower)) return "audio";
  return "other";
};

export const createUpload = (input: {
  user_id: string;
  filename: string;
  size_bytes: number;
}): MockUpload => {
  const created_at = Date.now();
  const id = `upload_${b64url(
    JSON.stringify({
      f: input.filename.slice(0, 80),
      s: input.size_bytes,
      c: created_at,
      u: input.user_id,
      r: randomId(4),
    })
  )}`;
  return {
    id,
    user_id: input.user_id,
    filename: input.filename,
    size_bytes: input.size_bytes,
    kind: detectKind(input.filename),
    created_at,
  };
};
