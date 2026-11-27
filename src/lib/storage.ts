import fs from "fs";
import path from "path";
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

export interface RSVPRecord {
  id: string;
  name: string;
  phone: string;
  guestsCount: number;
  attendance: "attending" | "declined";
  message?: string;
  createdAt: string;
}

const dataDir = path.join(process.cwd(), "data");
const blessingsFile = path.join(dataDir, "blessings.json");
const rsvpsFile = path.join(dataDir, "rsvps.json");

const initialBlessings: Blessing[] = [];

function cleanBlessing(b: Blessing): Blessing {
  return {
    ...b,
    name: decodeLegacyEntities(b.name),
    message: decodeLegacyEntities(b.message),
    relationship: b.relationship ? decodeLegacyEntities(b.relationship) : undefined,
  };
}

function cleanRSVP(r: RSVPRecord): RSVPRecord {
  return {
    ...r,
    name: decodeLegacyEntities(r.name),
    message: r.message ? decodeLegacyEntities(r.message) : undefined,
  };
}

function ensureDataFiles() {
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
  }
  if (!fs.existsSync(blessingsFile)) {
    fs.writeFileSync(blessingsFile, JSON.stringify(initialBlessings, null, 2), "utf-8");
  }
  if (!fs.existsSync(rsvpsFile)) {
    fs.writeFileSync(rsvpsFile, JSON.stringify([], null, 2), "utf-8");
  }
}

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
const isSupabaseConfigured = Boolean(supabaseUrl && supabaseKey);

const supabase = isSupabaseConfigured ? createClient(supabaseUrl!, supabaseKey!) : null;

export const storage = {
  isConfiguredWithSupabase: isSupabaseConfigured,

  async getBlessings(statusFilter: "approved" | "all" | "pending" = "approved"): Promise<Blessing[]> {
    if (isSupabaseConfigured && supabase) {
      try {
        let query = supabase.from("blessings").select("*").order("created_at", { ascending: false });
        if (statusFilter !== "all") {
          query = query.eq("status", statusFilter);
        }
        const { data, error } = await query;
        if (!error && data) {
          return data.map((d: any) =>
            cleanBlessing({
              id: d.id,
              name: d.name,
              message: d.message,
              relationship: d.relationship,
              status: d.status,
              createdAt: d.created_at,
            })
          );
        }
      } catch (err) {
        console.error("Supabase getBlessings error, falling back to local:", err);
      }
    }

    ensureDataFiles();
    try {
      const raw = fs.readFileSync(blessingsFile, "utf-8");
      const list: Blessing[] = JSON.parse(raw).map(cleanBlessing);
      if (statusFilter === "all") return list;
      return list.filter((b) => b.status === statusFilter);
    } catch {
      return initialBlessings.filter((b) => statusFilter === "all" || b.status === statusFilter);
    }
  },

  async addBlessing(blessing: Omit<Blessing, "id" | "createdAt" | "status">): Promise<Blessing> {
    const newBlessing: Blessing = cleanBlessing({
      ...blessing,
      id: "bless-" + Date.now() + "-" + Math.random().toString(36).substring(2, 7),
      status: "pending",
      createdAt: new Date().toISOString(),
    });

    if (isSupabaseConfigured && supabase) {
      try {
        const { data, error } = await supabase
          .from("blessings")
          .insert({
            id: newBlessing.id,
            name: newBlessing.name,
            message: newBlessing.message,
            relationship: newBlessing.relationship,
            status: "pending",
            created_at: newBlessing.createdAt,
          })
          .select()
          .single();

        if (!error && data) {
          return cleanBlessing({
            id: data.id,
            name: data.name,
            message: data.message,
            relationship: data.relationship,
            status: data.status,
            createdAt: data.created_at,
          });
        }
      } catch (err) {
        console.error("Supabase insert blessing error, saving locally:", err);
      }
    }

    ensureDataFiles();
    const raw = fs.readFileSync(blessingsFile, "utf-8");
    const list: Blessing[] = JSON.parse(raw);
    list.unshift(newBlessing);
    fs.writeFileSync(blessingsFile, JSON.stringify(list, null, 2), "utf-8");
    return newBlessing;
  },

  async updateBlessingStatus(id: string, status: "approved" | "rejected" | "pending"): Promise<boolean> {
    if (isSupabaseConfigured && supabase) {
      try {
        const { error } = await supabase.from("blessings").update({ status }).eq("id", id);
        if (!error) return true;
      } catch (err) {
        console.error("Supabase update error:", err);
      }
    }

    ensureDataFiles();
    const raw = fs.readFileSync(blessingsFile, "utf-8");
    const list: Blessing[] = JSON.parse(raw);
    const index = list.findIndex((b) => b.id === id);
    if (index === -1) return false;
    list[index].status = status;
    fs.writeFileSync(blessingsFile, JSON.stringify(list, null, 2), "utf-8");
    return true;
  },

  async deleteBlessing(id: string): Promise<boolean> {
    if (isSupabaseConfigured && supabase) {
      try {
        const { error } = await supabase.from("blessings").delete().eq("id", id);
        if (!error) return true;
      } catch (err) {
        console.error("Supabase delete error:", err);
      }
    }

    ensureDataFiles();
    const raw = fs.readFileSync(blessingsFile, "utf-8");
    const list: Blessing[] = JSON.parse(raw);
    const filtered = list.filter((b) => b.id !== id);
    fs.writeFileSync(blessingsFile, JSON.stringify(filtered, null, 2), "utf-8");
    return true;
  },

  async addRSVP(rsvp: Omit<RSVPRecord, "id" | "createdAt">): Promise<RSVPRecord> {
    const newRecord: RSVPRecord = cleanRSVP({
      ...rsvp,
      id: "rsvp-" + Date.now() + "-" + Math.random().toString(36).substring(2, 7),
      createdAt: new Date().toISOString(),
    });

    if (isSupabaseConfigured && supabase) {
      try {
        await supabase.from("rsvps").insert({
          id: newRecord.id,
          name: newRecord.name,
          phone: newRecord.phone,
          guests_count: newRecord.guestsCount,
          attendance: newRecord.attendance,
          message: newRecord.message,
          created_at: newRecord.createdAt,
        });
      } catch (err) {
        console.error("Supabase RSVP save error:", err);
      }
    }

    ensureDataFiles();
    const raw = fs.readFileSync(rsvpsFile, "utf-8");
    const list: RSVPRecord[] = JSON.parse(raw);
    list.unshift(newRecord);
    fs.writeFileSync(rsvpsFile, JSON.stringify(list, null, 2), "utf-8");
    return newRecord;
  },

  async getRSVPs(): Promise<RSVPRecord[]> {
    if (isSupabaseConfigured && supabase) {
      try {
        const { data, error } = await supabase.from("rsvps").select("*").order("created_at", { ascending: false });
        if (!error && data) {
          return data.map((d: any) =>
            cleanRSVP({
              id: d.id,
              name: d.name,
              phone: d.phone,
              guestsCount: d.guests_count,
              attendance: d.attendance,
              message: d.message,
              createdAt: d.created_at,
            })
          );
        }
      } catch (err) {
        console.error("Supabase getRSVPs error:", err);
      }
    }

    ensureDataFiles();
    try {
      const raw = fs.readFileSync(rsvpsFile, "utf-8");
      return JSON.parse(raw).map(cleanRSVP);
    } catch {
      return [];
    }
  },

  async deleteRSVP(id: string): Promise<boolean> {
    if (isSupabaseConfigured && supabase) {
      try {
        const { error } = await supabase.from("rsvps").delete().eq("id", id);
        if (!error) return true;
      } catch (err) {
        console.error("Supabase RSVP delete error:", err);
      }
    }

    ensureDataFiles();
    const raw = fs.readFileSync(rsvpsFile, "utf-8");
    const list: RSVPRecord[] = JSON.parse(raw);
    const filtered = list.filter((r) => r.id !== id);
    fs.writeFileSync(rsvpsFile, JSON.stringify(filtered, null, 2), "utf-8");
    return true;
  },
};
