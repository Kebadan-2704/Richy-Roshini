import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { createClient } from "@supabase/supabase-js";
import { decodeLegacyEntities } from "./sanitizer";

export interface Blessing {
  id: string;
  name: string;
  message: string;
  relationship?: string;
  status: "pending" | "approved" | "rejected";
  createdAt: string;
}

const initialBlessings: Blessing[] = [
  {
    id: "bless-seed-1",
    name: "Rev. Vasanth Sathyanathan",
    relationship: "Church & Pastors",
    message:
      "May the God of peace sanctify your union through and through. As you step into holy matrimony, may His grace be the anchor of your home and His love your guiding light.",
    status: "approved",
    createdAt: "2026-11-28T10:00:00.000Z",
  },
  {
    id: "bless-seed-2",
    name: "Pastor P. Christopher",
    relationship: "Church & Pastors",
    message:
      "Rejoicing with Richy and Roshini on this blessed occasion! May your home be a sanctuary of faith, love, and heavenly joy for all generations.",
    status: "approved",
    createdAt: "2026-11-28T11:30:00.000Z",
  },
  {
    id: "bless-seed-3",
    name: "Loving Family & Elders",
    relationship: "Family & Elders",
    message:
      "Our heartfelt prayers and abundant blessings to our dear Richy and Roshini. May your lives together reflect God's eternal love and everlasting happiness.",
    status: "approved",
    createdAt: "2026-11-29T09:15:00.000Z",
  },
  {
    id: "bless-seed-4",
    name: "Dear Friends & Well-Wishers",
    relationship: "Friends & Colleagues",
    message:
      "Warmest congratulations to the wonderful couple! Wishing you a lifetime anchored in faith, laughter, and abundant grace.",
    status: "approved",
    createdAt: "2026-11-30T14:20:00.000Z",
  },
];

function cleanBlessing(b: Blessing): Blessing {
  return {
    ...b,
    name: decodeLegacyEntities(b.name),
    message: decodeLegacyEntities(b.message),
    relationship: b.relationship ? decodeLegacyEntities(b.relationship) : undefined,
  };
}

// -----------------------------------------------------------------------------
// 1. Firebase Cloud Firestore REST Client (Service Account OR Web API Key)
// -----------------------------------------------------------------------------
interface FirebaseCredentials {
  projectId: string;
  clientEmail?: string;
  privateKey?: string;
  webApiKey?: string;
}

function getFirebaseCredentials(): FirebaseCredentials | null {
  const rawJson = process.env.FIREBASE_SERVICE_ACCOUNT_KEY?.trim();
  if (rawJson) {
    try {
      const parsed = JSON.parse(rawJson);
      if (parsed.project_id && parsed.client_email && parsed.private_key) {
        return {
          projectId: parsed.project_id,
          clientEmail: parsed.client_email,
          privateKey: String(parsed.private_key).replace(/\\n/g, "\n"),
        };
      }
    } catch (err) {
      console.error("Invalid FIREBASE_SERVICE_ACCOUNT_KEY JSON:", err);
    }
  }

  const projectId =
    process.env.FIREBASE_PROJECT_ID?.trim() ||
    process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID?.trim();
  const clientEmail = process.env.FIREBASE_CLIENT_EMAIL?.trim();
  const privateKey = process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, "\n").trim();
  const webApiKey = process.env.NEXT_PUBLIC_FIREBASE_API_KEY?.trim();

  if (projectId && clientEmail && privateKey) {
    return { projectId, clientEmail, privateKey };
  }
  if (projectId && webApiKey) {
    return { projectId, webApiKey };
  }
  return null;
}

let cachedGoogleToken: { token: string; expiresAt: number } | null = null;

async function getFirebaseAuthHeaders(
  creds: FirebaseCredentials
): Promise<{ headers: Record<string, string>; querySuffix: string }> {
  if (creds.clientEmail && creds.privateKey) {
    const nowSec = Math.floor(Date.now() / 1000);
    if (!cachedGoogleToken || cachedGoogleToken.expiresAt <= nowSec + 60) {
      const headerB64 = Buffer.from(JSON.stringify({ alg: "RS256", typ: "JWT" })).toString("base64url");
      const claimsB64 = Buffer.from(
        JSON.stringify({
          iss: creds.clientEmail,
          scope: "https://www.googleapis.com/auth/datastore",
          aud: "https://oauth2.googleapis.com/token",
          iat: nowSec,
          exp: nowSec + 3600,
        })
      ).toString("base64url");
      const signer = crypto.createSign("RSA-SHA256");
      signer.update(`${headerB64}.${claimsB64}`);
      const sigB64 = signer.sign(creds.privateKey, "base64url");
      const assertion = `${headerB64}.${claimsB64}.${sigB64}`;

      const tokenRes = await fetch("https://oauth2.googleapis.com/token", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({
          grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
          assertion,
        }),
        cache: "no-store",
      });
      if (!tokenRes.ok) {
        throw new Error(`Firebase OAuth exchange failed (${tokenRes.status})`);
      }
      const tokenJson = (await tokenRes.json()) as { access_token: string; expires_in?: number };
      cachedGoogleToken = {
        token: tokenJson.access_token,
        expiresAt: nowSec + (tokenJson.expires_in || 3500),
      };
    }

    return {
      headers: {
        Authorization: `Bearer ${cachedGoogleToken.token}`,
        "Content-Type": "application/json",
      },
      querySuffix: "",
    };
  }

  return {
    headers: { "Content-Type": "application/json" },
    querySuffix: `?key=${encodeURIComponent(creds.webApiKey || "")}`,
  };
}

function firestoreDocToBlessing(doc: {
  name: string;
  fields?: Record<string, { stringValue?: string }>;
}): Blessing | null {
  const f = doc.fields;
  if (!f) return null;
  const docId = doc.name.split("/").pop() || "";
  const statusVal = f.status?.stringValue;
  const status: Blessing["status"] =
    statusVal === "approved" || statusVal === "rejected" ? statusVal : "pending";

  return cleanBlessing({
    id: f.id?.stringValue || docId,
    name: f.name?.stringValue || "",
    message: f.message?.stringValue || "",
    relationship: f.relationship?.stringValue || undefined,
    status,
    createdAt: f.createdAt?.stringValue || new Date().toISOString(),
  });
}

function blessingToFirestoreFields(b: Blessing) {
  const fields: Record<string, { stringValue: string }> = {
    id: { stringValue: b.id },
    name: { stringValue: b.name },
    message: { stringValue: b.message },
    status: { stringValue: b.status },
    createdAt: { stringValue: b.createdAt },
  };
  if (b.relationship) {
    fields.relationship = { stringValue: b.relationship };
  }
  return { fields };
}

// -----------------------------------------------------------------------------
// 2. Supabase (Strictly Service Role Server-Side)
// -----------------------------------------------------------------------------
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();
const isSupabaseConfigured = Boolean(supabaseUrl && supabaseServiceKey);
const supabase = isSupabaseConfigured ? createClient(supabaseUrl!, supabaseServiceKey!) : null;

// -----------------------------------------------------------------------------
// 3. Atomic & Mutex-Protected Local JSON Storage Fallback
// -----------------------------------------------------------------------------
const dataDir = path.join(process.cwd(), "data");
const blessingsFile = path.join(dataDir, "blessings.json");
let writeQueue: Promise<unknown> = Promise.resolve();

function withWriteLock<T>(fn: () => T): Promise<T> {
  const next = writeQueue.then(fn, fn);
  writeQueue = next.catch(() => undefined);
  return next;
}

function atomicWriteJson(filePath: string, data: unknown) {
  const tmpPath = `${filePath}.${process.pid}.${Date.now()}.tmp`;
  fs.writeFileSync(tmpPath, JSON.stringify(data, null, 2), "utf-8");
  fs.renameSync(tmpPath, filePath);
}

function ensureLocalBlessingsFile() {
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
  }
  if (!fs.existsSync(blessingsFile)) {
    atomicWriteJson(blessingsFile, initialBlessings);
  }
}

function readLocalBlessings(): Blessing[] {
  ensureLocalBlessingsFile();
  try {
    const raw = fs.readFileSync(blessingsFile, "utf-8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.map(cleanBlessing) : [...initialBlessings];
  } catch {
    return [...initialBlessings];
  }
}

// -----------------------------------------------------------------------------
// Unified Storage API
// -----------------------------------------------------------------------------
const firebaseCreds = getFirebaseCredentials();
const firebaseDatabaseId = process.env.FIREBASE_DATABASE_ID?.trim() || "(default)";

function buildFirestoreUrl(
  projectId: string,
  docId?: string,
  extraQuery?: string,
  authQuerySuffix = ""
): string {
  const base = `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(
    projectId
  )}/databases/${encodeURIComponent(firebaseDatabaseId)}/documents/blessings${
    docId ? `/${encodeURIComponent(docId)}` : ""
  }`;
  const cleanAuth = authQuerySuffix.startsWith("?") ? authQuerySuffix.slice(1) : authQuerySuffix;
  const params = [extraQuery, cleanAuth].filter(Boolean).join("&");
  return params ? `${base}?${params}` : base;
}

export const storage = {
  backendName: firebaseCreds
    ? ("firebase_firestore" as const)
    : isSupabaseConfigured
    ? ("supabase" as const)
    : ("local_json" as const),

  async getBlessings(statusFilter: "approved" | "all" | "pending" = "approved"): Promise<Blessing[]> {
    // 1. Firebase Firestore Primary
    if (firebaseCreds) {
      try {
        const auth = await getFirebaseAuthHeaders(firebaseCreds);
        const url = buildFirestoreUrl(firebaseCreds.projectId, undefined, "pageSize=200", auth.querySuffix);
        const res = await fetch(url, { headers: auth.headers, cache: "no-store" });
        if (res.ok) {
          const json = (await res.json()) as {
            documents?: Array<{ name: string; fields?: Record<string, { stringValue?: string }> }>;
          };
          const list = (json.documents || [])
            .map(firestoreDocToBlessing)
            .filter((b): b is Blessing => b !== null && Boolean(b.name) && Boolean(b.message))
            .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

          return statusFilter === "all" ? list : list.filter((b) => b.status === statusFilter);
        }
      } catch (err) {
        console.error("Firebase getBlessings error, falling back:", err);
      }
    }

    // 2. Supabase Fallback
    if (isSupabaseConfigured && supabase) {
      try {
        let query = supabase.from("blessings").select("*").order("created_at", { ascending: false });
        if (statusFilter !== "all") query = query.eq("status", statusFilter);
        const { data, error } = await query;
        if (!error && data) {
          return data.map((d) =>
            cleanBlessing({
              id: String(d.id),
              name: String(d.name),
              message: String(d.message),
              relationship: d.relationship ? String(d.relationship) : undefined,
              status: (d.status as Blessing["status"]) || "pending",
              createdAt: String(d.created_at),
            })
          );
        }
      } catch (err) {
        console.error("Supabase getBlessings error, falling back:", err);
      }
    }

    // 3. Local JSON Fallback
    const list = readLocalBlessings();
    return statusFilter === "all" ? list : list.filter((b) => b.status === statusFilter);
  },

  async addBlessing(blessing: Omit<Blessing, "id" | "createdAt" | "status">): Promise<Blessing> {
    const newBlessing: Blessing = cleanBlessing({
      ...blessing,
      id: `bless-${Date.now()}-${crypto.randomBytes(3).toString("hex")}`,
      status: "pending",
      createdAt: new Date().toISOString(),
    });

    if (firebaseCreds) {
      const auth = await getFirebaseAuthHeaders(firebaseCreds);
      const url = buildFirestoreUrl(
        firebaseCreds.projectId,
        undefined,
        `documentId=${encodeURIComponent(newBlessing.id)}`,
        auth.querySuffix
      );
      const res = await fetch(url, {
        method: "POST",
        headers: auth.headers,
        body: JSON.stringify(blessingToFirestoreFields(newBlessing)),
        cache: "no-store",
      });
      if (!res.ok) {
        throw new Error(`Firebase addBlessing failed (${res.status})`);
      }
      return newBlessing;
    }

    if (isSupabaseConfigured && supabase) {
      const { error } = await supabase.from("blessings").insert({
        id: newBlessing.id,
        name: newBlessing.name,
        message: newBlessing.message,
        relationship: newBlessing.relationship,
        status: "pending",
        created_at: newBlessing.createdAt,
      });
      if (error) {
        throw new Error(`Supabase addBlessing failed: ${error.message}`);
      }
      return newBlessing;
    }

    return withWriteLock(() => {
      const list = readLocalBlessings();
      list.unshift(newBlessing);
      atomicWriteJson(blessingsFile, list);
      return newBlessing;
    });
  },

  async updateBlessingStatus(
    id: string,
    status: "approved" | "rejected" | "pending"
  ): Promise<boolean> {
    if (firebaseCreds) {
      const auth = await getFirebaseAuthHeaders(firebaseCreds);
      const url = buildFirestoreUrl(
        firebaseCreds.projectId,
        id,
        "updateMask.fieldPaths=status",
        auth.querySuffix
      );
      const res = await fetch(url, {
        method: "PATCH",
        headers: auth.headers,
        body: JSON.stringify({ fields: { status: { stringValue: status } } }),
        cache: "no-store",
      });
      return res.ok;
    }

    if (isSupabaseConfigured && supabase) {
      const { error } = await supabase.from("blessings").update({ status }).eq("id", id);
      return !error;
    }

    return withWriteLock(() => {
      const list = readLocalBlessings();
      const idx = list.findIndex((b) => b.id === id);
      if (idx === -1) return false;
      list[idx].status = status;
      atomicWriteJson(blessingsFile, list);
      return true;
    });
  },

  async deleteBlessing(id: string): Promise<boolean> {
    if (firebaseCreds) {
      const auth = await getFirebaseAuthHeaders(firebaseCreds);
      const url = buildFirestoreUrl(firebaseCreds.projectId, id, undefined, auth.querySuffix);
      const res = await fetch(url, {
        method: "DELETE",
        headers: auth.headers,
        cache: "no-store",
      });
      return res.ok;
    }

    if (isSupabaseConfigured && supabase) {
      const { error } = await supabase.from("blessings").delete().eq("id", id);
      return !error;
    }

    return withWriteLock(() => {
      const list = readLocalBlessings();
      const filtered = list.filter((b) => b.id !== id);
      if (filtered.length === list.length) return false;
      atomicWriteJson(blessingsFile, filtered);
      return true;
    });
  },
};
