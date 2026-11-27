"use client";

import React, { useState, useEffect } from "react";
import {
  ShieldCheck,
  CheckCircle2,
  XCircle,
  Trash2,
  Users,
  HeartHandshake,
  Clock,
  Sparkles,
  Download,
  Lock,
  ArrowLeft,
  RefreshCw,
  Share2,
  ExternalLink,
  Crown,
  Search,
  FileText,
} from "lucide-react";
import Link from "next/link";
import { weddingData } from "@/config/weddingData";
import { decodeLegacyEntities } from "@/lib/sanitizer";

interface Blessing {
  id: string;
  name: string;
  message: string;
  relationship?: string;
  status: "pending" | "approved" | "rejected";
  createdAt: string;
}

interface RSVPRecord {
  id: string;
  name: string;
  phone: string;
  guestsCount: number;
  attendance: "attending" | "declined";
  message?: string;
  createdAt: string;
}

interface InteractionsData {
  songRequests: { id: string; title: string; artist: string; createdAt: string }[];
  timeCapsules: { id: string; name: string; message: string; createdAt: string }[];
  signatures: { id: string; name: string; createdAt: string }[];
  bellsCount: number;
}

interface Stats {
  totalBlessings: number;
  pendingCount: number;
  approvedCount: number;
  rejectedCount: number;
  totalRSVPs: number;
  attendingGuests: number;
}

export default function AdminPage() {
  const [password, setPassword] = useState("");
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const [activeTab, setActiveTab] = useState<"blessings" | "rsvps" | "vip_links" | "keepsakes">("blessings");
  const [blessingFilter, setBlessingFilter] = useState<"all" | "pending" | "approved" | "rejected">("pending");
  const [searchQuery, setSearchQuery] = useState("");

  const [blessings, setBlessings] = useState<Blessing[]>([]);
  const [rsvps, setRsvps] = useState<RSVPRecord[]>([]);
  const [interactions, setInteractions] = useState<InteractionsData | null>(null);
  const [stats, setStats] = useState<Stats | null>(null);
  const [storageType, setStorageType] = useState<string>("local_json");

  const [vipName, setVipName] = useState("");
  const [vipGuests, setVipGuests] = useState("2");
  const [vipPhone, setVipPhone] = useState("");
  const [generatedLink, setGeneratedLink] = useState("");
  const [copiedVip, setCopiedVip] = useState(false);

  useEffect(() => {
    const saved = sessionStorage.getItem("wedding_admin_token");
    if (saved) {
      setPassword(saved);
      fetchData(saved);
    }
  }, []);

  const fetchData = async (token: string) => {
    setIsLoading(true);
    setError("");
    try {
      const res = await fetch("/api/admin/blessings", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setIsAuthenticated(true);
        sessionStorage.setItem("wedding_admin_token", token);
        setBlessings(data.blessings);
        setRsvps(data.rsvps);
        setInteractions(data.interactions || null);
        setStats(data.stats);
        setStorageType(data.storageType);
      } else {
        setError(data.error || "Invalid passcode. Access denied.");
        setIsAuthenticated(false);
      }
    } catch {
      setError("Failed to connect to the administration service.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!password) return;
    fetchData(password);
  };

  const handleUpdateStatus = async (id: string, status: "approved" | "rejected") => {
    try {
      const res = await fetch("/api/admin/blessings", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${password}`,
        },
        body: JSON.stringify({ id, status }),
      });
      if (res.ok) {
        fetchData(password);
      }
    } catch {}
  };

  const handleDeleteBlessing = async (id: string) => {
    if (!confirm("Are you sure you want to permanently remove this blessing?")) return;
    try {
      const res = await fetch(`/api/admin/blessings?type=blessing&id=${encodeURIComponent(id)}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${password}` },
      });
      if (res.ok) {
        fetchData(password);
      }
    } catch {}
  };

  const handleDeleteRSVP = async (id: string) => {
    if (!confirm("Remove this RSVP record permanently?")) return;
    try {
      const res = await fetch(`/api/admin/blessings?type=rsvp&id=${encodeURIComponent(id)}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${password}` },
      });
      if (res.ok) {
        fetchData(password);
      }
    } catch {}
  };

  const exportRSVPtoCSV = () => {
    if (!rsvps.length) return;
    const headers = ["Name", "Phone", "Guests Count", "Attendance", "Message", "Submission Date"];
    const rows = rsvps.map((r) => [
      `"${decodeLegacyEntities(r.name).replace(/"/g, '""')}"`,
      `"${r.phone}"`,
      r.guestsCount,
      r.attendance,
      `"${decodeLegacyEntities(r.message || "").replace(/"/g, '""')}"`,
      `"${new Date(r.createdAt).toLocaleString("en-IN")}"`,
    ]);
    const csvContent =
      "data:text/csv;charset=utf-8," + [headers.join(","), ...rows.map((e) => e.join(","))].join("\n");
    const link = document.createElement("a");
    link.setAttribute("href", encodeURI(csvContent));
    link.setAttribute("download", `Richy_Roshini_Wedding_RSVPs_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleGenerateVipLink = (e: React.FormEvent) => {
    e.preventDefault();
    if (!vipName) return;
    const baseUrl = typeof window !== "undefined" ? window.location.origin : weddingData.seo.url;
    setGeneratedLink(`${baseUrl}/?guest=${encodeURIComponent(vipName)}&guests=${vipGuests}`);
  };

  const handleSendWhatsAppInvite = () => {
    if (!generatedLink) return;
    const cleanPhone = vipPhone.replace(/[^0-9]/g, "");
    const msg = `Dear ${vipName},\n\nWith praise and thanksgiving to God, we cordially solicit your esteemed presence and prayers at the holy matrimony of Richy John Samuel & Dr Roshini on Thursday, 28 January 2027 at TKV Palani Mahal, Coimbatore.\n\nWe have prepared a personal digital invitation especially for you:\n${generatedLink}\n\nWith love & blessings,\nRichy & Roshini`;
    const waUrl = cleanPhone
      ? `https://wa.me/${cleanPhone}?text=${encodeURIComponent(msg)}`
      : `https://api.whatsapp.com/send?text=${encodeURIComponent(msg)}`;
    window.open(waUrl, "_blank");
  };

  const filteredBlessings = blessings.filter((b) => {
    const matchesFilter = blessingFilter === "all" || b.status === blessingFilter;
    const matchesSearch =
      b.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.message.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  if (!isAuthenticated) {
    return (
      <main className="min-h-screen bg-lilac-100 flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-pearl rounded-2xl shadow-luxury border border-lilac-300 p-8 text-center relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-lilac-400 via-gold-400 to-lilac-500" />
          <div className="w-14 h-14 mx-auto mb-4 bg-lilac-200 rounded-full flex items-center justify-center text-lilac-900">
            <Lock className="w-7 h-7" />
          </div>
          <h1 className="font-serif text-2xl font-bold text-lilac-950 mb-1">Admin Portal</h1>
          <p className="font-sans text-xs text-slateMuted mb-6">
            Richy &amp; Dr. Roshini Wedding Invitation Management
          </p>

          <form onSubmit={handleLogin} className="space-y-4">
            <div className="text-left">
              <label
                htmlFor="admin-passcode"
                className="block text-xs font-semibold text-lilac-950 uppercase tracking-wider mb-1.5"
              >
                Admin Passcode
              </label>
              <input
                id="admin-passcode"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter secret passcode"
                className="w-full px-4 py-3 rounded-xl border border-lilac-300 bg-white text-sm text-lilac-950"
                required
              />
            </div>

            {error && (
              <p role="alert" className="text-xs text-rose-700 bg-rose-50 border border-rose-200 p-2.5 rounded-lg font-medium">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3 bg-lilac-900 hover:bg-lilac-950 text-pearl font-semibold rounded-xl transition shadow-md flex items-center justify-center gap-2 text-sm disabled:opacity-50"
            >
              {isLoading ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" /> Verifying...
                </>
              ) : (
                <>
                  <ShieldCheck className="w-4 h-4 text-gold-300" /> Unlock Dashboard
                </>
              )}
            </button>
          </form>

          <div className="mt-6 pt-4 border-t border-lilac-200">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs text-lilac-800 hover:text-lilac-950 font-medium transition"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Return to Wedding Invitation
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <div className="min-h-screen bg-lilac-50 text-lilac-950 pb-16">
      <header className="bg-pearl border-b border-lilac-200 sticky top-0 z-30 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 py-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-lilac-200 flex items-center justify-center text-lilac-900 font-serif font-bold text-lg border border-lilac-300">
              R&amp;R
            </div>
            <div>
              <h1 className="font-serif text-lg font-bold text-lilac-950">Wedding Dashboard</h1>
              <p className="text-xs text-slateMuted">
                Storage:{" "}
                <span className="font-medium text-lilac-900">
                  {storageType === "supabase" ? "Supabase Cloud" : "Local Data Storage"}
                </span>
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            <Link
              href="/stage-screen"
              target="_blank"
              className="px-3 py-1.5 bg-lilac-900 hover:bg-lilac-950 text-pearl rounded-lg text-xs font-semibold flex items-center gap-1.5 shadow-sm transition"
            >
              <ExternalLink className="w-3.5 h-3.5 text-gold-300" /> Stage Screen
            </Link>
            <button
              type="button"
              onClick={() => fetchData(password)}
              className="px-3 py-1.5 bg-lilac-100 hover:bg-lilac-200 text-lilac-950 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? "animate-spin" : ""}`} /> Refresh
            </button>
            <Link
              href="/"
              className="px-3 py-1.5 border border-lilac-300 text-lilac-900 hover:bg-lilac-100 rounded-lg text-xs font-semibold transition"
            >
              View Site
            </Link>
            <button
              type="button"
              onClick={() => {
                sessionStorage.removeItem("wedding_admin_token");
                setIsAuthenticated(false);
              }}
              className="px-3 py-1.5 bg-rose-50 text-rose-800 hover:bg-rose-100 rounded-lg text-xs font-semibold transition"
            >
              Sign Out
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 pt-8">
        {stats && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <div className="bg-pearl p-5 rounded-2xl border border-lilac-200 shadow-sm">
              <div className="flex items-center justify-between text-lilac-700 mb-2">
                <span className="text-xs font-semibold uppercase tracking-wider">Pending</span>
                <Clock className="w-4 h-4 text-amber-600" />
              </div>
              <div className="text-3xl font-serif font-bold text-amber-700">{stats.pendingCount}</div>
              <p className="text-xs text-slateMuted mt-1">Awaiting moderation</p>
            </div>

            <div className="bg-pearl p-5 rounded-2xl border border-lilac-200 shadow-sm">
              <div className="flex items-center justify-between text-lilac-700 mb-2">
                <span className="text-xs font-semibold uppercase tracking-wider">Approved</span>
                <Sparkles className="w-4 h-4 text-lilac-700" />
              </div>
              <div className="text-3xl font-serif font-bold text-lilac-900">{stats.approvedCount}</div>
              <p className="text-xs text-slateMuted mt-1">Live on wall</p>
            </div>

            <div className="bg-pearl p-5 rounded-2xl border border-lilac-200 shadow-sm">
              <div className="flex items-center justify-between text-lilac-700 mb-2">
                <span className="text-xs font-semibold uppercase tracking-wider">Total RSVPs</span>
                <HeartHandshake className="w-4 h-4 text-emerald-700" />
              </div>
              <div className="text-3xl font-serif font-bold text-emerald-700">{stats.totalRSVPs}</div>
              <p className="text-xs text-slateMuted mt-1">Confirmed responses</p>
            </div>

            <div className="bg-pearl p-5 rounded-2xl border border-lilac-200 shadow-sm">
              <div className="flex items-center justify-between text-lilac-700 mb-2">
                <span className="text-xs font-semibold uppercase tracking-wider">Attending</span>
                <Users className="w-4 h-4 text-lilac-800" />
              </div>
              <div className="text-3xl font-serif font-bold text-lilac-950">{stats.attendingGuests}</div>
              <p className="text-xs text-slateMuted mt-1">Catering headcount</p>
            </div>
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between border-b border-lilac-200 pb-3 mb-6 gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setActiveTab("blessings")}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition ${
                activeTab === "blessings"
                  ? "bg-lilac-900 text-pearl shadow-sm"
                  : "bg-pearl text-lilac-900 hover:bg-lilac-100"
              }`}
            >
              Wall of Blessings ({blessings.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("rsvps")}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition ${
                activeTab === "rsvps"
                  ? "bg-lilac-900 text-pearl shadow-sm"
                  : "bg-pearl text-lilac-900 hover:bg-lilac-100"
              }`}
            >
              Guest RSVPs ({rsvps.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("vip_links")}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition flex items-center gap-1.5 ${
                activeTab === "vip_links"
                  ? "bg-lilac-900 text-pearl shadow-sm"
                  : "bg-pearl text-lilac-900 hover:bg-lilac-100"
              }`}
            >
              <Crown className="w-4 h-4 text-gold-600" /> VIP Links
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("keepsakes")}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition flex items-center gap-1.5 ${
                activeTab === "keepsakes"
                  ? "bg-lilac-900 text-pearl shadow-sm"
                  : "bg-pearl text-lilac-900 hover:bg-lilac-100"
              }`}
            >
              <FileText className="w-4 h-4 text-gold-600" /> Registry &amp; Vault
            </button>
          </div>

          {activeTab === "rsvps" && (
            <button
              type="button"
              onClick={exportRSVPtoCSV}
              className="px-3.5 py-2 bg-emerald-700 hover:bg-emerald-800 text-pearl rounded-lg text-xs font-semibold flex items-center gap-1.5 shadow-sm transition"
            >
              <Download className="w-3.5 h-3.5" /> Download CSV
            </button>
          )}
        </div>

        {/* Tab 1: Blessings */}
        {activeTab === "blessings" && (
          <div>
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <div className="flex flex-wrap items-center gap-2">
                {(["pending", "approved", "rejected", "all"] as const).map((filter) => (
                  <button
                    key={filter}
                    type="button"
                    onClick={() => setBlessingFilter(filter)}
                    className={`px-3 py-1.5 rounded-full text-xs font-semibold capitalize transition ${
                      blessingFilter === filter
                        ? "bg-lilac-300 text-lilac-950"
                        : "bg-pearl text-slateMuted hover:bg-lilac-100"
                    }`}
                  >
                    {filter}
                  </button>
                ))}
              </div>

              <div className="relative">
                <Search className="w-3.5 h-3.5 text-slateMuted absolute left-2.5 top-2.5" />
                <input
                  type="text"
                  aria-label="Filter blessings"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Filter messages..."
                  className="pl-8 pr-3 py-1.5 bg-pearl border border-lilac-300 rounded-lg text-xs"
                />
              </div>
            </div>

            {filteredBlessings.length === 0 ? (
              <div className="bg-pearl p-12 text-center rounded-2xl border border-lilac-200 text-slateMuted text-sm">
                No blessings found in the &ldquo;{blessingFilter}&rdquo; category.
              </div>
            ) : (
              <div className="space-y-3">
                {filteredBlessings.map((b) => (
                  <div
                    key={b.id}
                    className="bg-pearl p-5 rounded-2xl border border-lilac-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4"
                  >
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center gap-2 mb-1.5">
                        <h3 className="font-serif font-bold text-lilac-950 text-base">
                          {decodeLegacyEntities(b.name)}
                        </h3>
                        {b.relationship && (
                          <span className="text-[11px] bg-lilac-100 text-lilac-900 px-2.5 py-0.5 rounded-full font-medium">
                            {decodeLegacyEntities(b.relationship)}
                          </span>
                        )}
                        <span
                          className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded ${
                            b.status === "approved"
                              ? "bg-emerald-100 text-emerald-900"
                              : b.status === "rejected"
                              ? "bg-rose-100 text-rose-900"
                              : "bg-amber-100 text-amber-900"
                          }`}
                        >
                          {b.status}
                        </span>
                      </div>
                      <p className="text-sm text-lilac-900 italic bg-lilac-50 p-3 rounded-xl border border-lilac-100">
                        &ldquo;{decodeLegacyEntities(b.message)}&rdquo;
                      </p>
                      <p className="text-xs text-slateMuted mt-1">
                        Submitted: {new Date(b.createdAt).toLocaleString("en-IN")}
                      </p>
                    </div>

                    <div className="flex items-center gap-2 self-end md:self-center">
                      {b.status !== "approved" && (
                        <button
                          type="button"
                          onClick={() => handleUpdateStatus(b.id, "approved")}
                          className="px-3 py-1.5 bg-emerald-700 hover:bg-emerald-800 text-pearl rounded-lg text-xs font-semibold flex items-center gap-1"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" /> Approve
                        </button>
                      )}
                      {b.status !== "rejected" && (
                        <button
                          type="button"
                          onClick={() => handleUpdateStatus(b.id, "rejected")}
                          className="px-3 py-1.5 bg-amber-700 hover:bg-amber-800 text-pearl rounded-lg text-xs font-semibold flex items-center gap-1"
                        >
                          <XCircle className="w-3.5 h-3.5" /> Reject
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => handleDeleteBlessing(b.id)}
                        aria-label={`Delete blessing from ${decodeLegacyEntities(b.name)}`}
                        className="p-2 text-rose-600 hover:text-rose-800 hover:bg-rose-50 rounded-lg"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Tab 2: RSVPs (Desktop Table + Mobile Card View so zero 390px horizontal clipping!) */}
        {activeTab === "rsvps" && (
          <div>
            {rsvps.length === 0 ? (
              <div className="bg-pearl p-12 text-center rounded-2xl border border-lilac-200 text-slateMuted">
                No RSVP responses recorded yet.
              </div>
            ) : (
              <>
                {/* Mobile Card List */}
                <div className="md:hidden space-y-3">
                  {rsvps.map((r) => (
                    <div
                      key={r.id}
                      className="bg-pearl p-4 rounded-2xl border border-lilac-200 shadow-sm space-y-2"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h3 className="font-serif font-bold text-base text-lilac-950">
                            {decodeLegacyEntities(r.name)}
                          </h3>
                          <a
                            href={`https://wa.me/${r.phone.replace(/[^0-9]/g, "")}`}
                            target="_blank"
                            rel="noreferrer"
                            className="text-xs font-mono underline text-emerald-700"
                          >
                            {r.phone}
                          </a>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleDeleteRSVP(r.id)}
                          aria-label={`Delete RSVP from ${decodeLegacyEntities(r.name)}`}
                          className="p-2 text-rose-600 hover:bg-rose-50 rounded-lg"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      <div className="flex items-center gap-2 text-xs">
                        <span
                          className={`px-2 py-0.5 rounded font-bold uppercase ${
                            r.attendance === "attending"
                              ? "bg-emerald-100 text-emerald-900"
                              : "bg-rose-100 text-rose-900"
                          }`}
                        >
                          {r.attendance}
                        </span>
                        <span className="font-bold text-lilac-900">{r.guestsCount} guest(s)</span>
                      </div>
                      {r.message && (
                        <p className="text-xs text-lilac-800 bg-lilac-50 p-2.5 rounded-lg">
                          {decodeLegacyEntities(r.message)}
                        </p>
                      )}
                    </div>
                  ))}
                </div>

                {/* Desktop Table */}
                <div className="hidden md:block bg-pearl rounded-2xl border border-lilac-200 overflow-hidden shadow-sm">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                      <thead className="bg-lilac-100 border-b border-lilac-200 text-lilac-950 uppercase tracking-wider font-semibold">
                        <tr>
                          <th className="py-3 px-4">Guest Name</th>
                          <th className="py-3 px-4">WhatsApp Phone</th>
                          <th className="py-3 px-4">Attendance</th>
                          <th className="py-3 px-4">Guests</th>
                          <th className="py-3 px-4">Notes</th>
                          <th className="py-3 px-4">Date</th>
                          <th className="py-3 px-4 text-right">Action</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-lilac-100">
                        {rsvps.map((r) => (
                          <tr key={r.id} className="hover:bg-lilac-50/50">
                            <td className="py-3 px-4 font-serif font-bold text-lilac-950 text-sm">
                              {decodeLegacyEntities(r.name)}
                            </td>
                            <td className="py-3 px-4 font-mono text-lilac-800">
                              <a
                                href={`https://wa.me/${r.phone.replace(/[^0-9]/g, "")}`}
                                target="_blank"
                                rel="noreferrer"
                                className="underline text-emerald-700 hover:text-emerald-900"
                              >
                                {r.phone}
                              </a>
                            </td>
                            <td className="py-3 px-4">
                              <span
                                className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                                  r.attendance === "attending"
                                    ? "bg-emerald-100 text-emerald-900"
                                    : "bg-rose-100 text-rose-900"
                                }`}
                              >
                                {r.attendance}
                              </span>
                            </td>
                            <td className="py-3 px-4 font-bold text-lilac-900">{r.guestsCount}</td>
                            <td className="py-3 px-4 text-slateMuted max-w-xs truncate">
                              {r.message ? decodeLegacyEntities(r.message) : "—"}
                            </td>
                            <td className="py-3 px-4 text-slateMuted">
                              {new Date(r.createdAt).toLocaleDateString("en-IN", {
                                day: "numeric",
                                month: "short",
                                hour: "2-digit",
                                minute: "2-digit",
                              })}
                            </td>
                            <td className="py-3 px-4 text-right">
                              <button
                                type="button"
                                onClick={() => handleDeleteRSVP(r.id)}
                                aria-label={`Delete RSVP from ${decodeLegacyEntities(r.name)}`}
                                className="p-1.5 text-rose-600 hover:bg-rose-50 rounded-lg"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </>
            )}
          </div>
        )}

        {/* Tab 3: VIP WhatsApp Link Generator (Responsive grid-cols-1 sm:grid-cols-2!) */}
        {activeTab === "vip_links" && (
          <div className="bg-pearl p-6 sm:p-8 rounded-3xl border border-lilac-200 shadow-sm max-w-2xl mx-auto">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-lilac-200 flex items-center justify-center text-gold-700 shrink-0">
                <Crown className="w-5 h-5" />
              </div>
              <div>
                <h2 className="font-serif text-xl font-bold text-lilac-950">
                  VIP WhatsApp Invitation Generator
                </h2>
                <p className="text-xs text-slateMuted">
                  Generate personalized links for pastors, elders, and family.
                </p>
              </div>
            </div>

            <form onSubmit={handleGenerateVipLink} className="space-y-4">
              <div>
                <label
                  htmlFor="vip-name"
                  className="block text-xs font-cinzel font-bold text-lilac-950 uppercase mb-1"
                >
                  Guest Name / Title *
                </label>
                <input
                  id="vip-name"
                  type="text"
                  required
                  value={vipName}
                  onChange={(e) => setVipName(e.target.value)}
                  placeholder="e.g. Pastor P. Christopher & Family"
                  className="w-full px-4 py-2.5 rounded-xl border border-lilac-300 bg-white text-xs text-lilac-950"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="vip-guests"
                    className="block text-xs font-cinzel font-bold text-lilac-950 uppercase mb-1"
                  >
                    Expected Guests
                  </label>
                  <input
                    id="vip-guests"
                    type="number"
                    min={1}
                    max={10}
                    value={vipGuests}
                    onChange={(e) => setVipGuests(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-lilac-300 bg-white text-xs text-lilac-950"
                  />
                </div>

                <div>
                  <label
                    htmlFor="vip-phone"
                    className="block text-xs font-cinzel font-bold text-lilac-950 uppercase mb-1"
                  >
                    WhatsApp Number (Optional)
                  </label>
                  <input
                    id="vip-phone"
                    type="tel"
                    value={vipPhone}
                    onChange={(e) => setVipPhone(e.target.value)}
                    placeholder="e.g. +91 9876543210"
                    className="w-full px-4 py-2.5 rounded-xl border border-lilac-300 bg-white text-xs text-lilac-950"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-lilac-900 hover:bg-lilac-950 text-pearl rounded-xl text-xs font-semibold shadow-md transition"
              >
                Generate Personalized Link
              </button>
            </form>

            {generatedLink && (
              <div className="mt-6 p-4 bg-lilac-50 rounded-2xl border border-lilac-200">
                <p className="text-xs font-bold text-lilac-950 uppercase mb-1">Custom VIP Link:</p>
                <p className="font-mono text-xs text-lilac-800 break-all bg-white p-2.5 rounded-lg border border-lilac-200 mb-3">
                  {generatedLink}
                </p>

                <div className="flex flex-col sm:flex-row gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      navigator.clipboard.writeText(generatedLink);
                      setCopiedVip(true);
                      setTimeout(() => setCopiedVip(false), 2000);
                    }}
                    className="flex-1 py-2.5 bg-pearl border border-lilac-300 text-lilac-950 rounded-xl text-xs font-semibold"
                  >
                    {copiedVip ? "✓ Link Copied!" : "Copy Link"}
                  </button>
                  <button
                    type="button"
                    onClick={handleSendWhatsAppInvite}
                    className="flex-1 py-2.5 bg-emerald-700 hover:bg-emerald-800 text-pearl rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5"
                  >
                    <Share2 className="w-3.5 h-3.5" /> Send on WhatsApp
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Tab 4: Persisted Digital Registry & Time Capsules */}
        {activeTab === "keepsakes" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-pearl p-6 rounded-2xl border border-lilac-200 shadow-sm">
              <h2 className="font-serif text-xl font-bold text-lilac-950 mb-3">
                Digital Registry Signatures ({interactions?.signatures.length || 0})
              </h2>
              {interactions?.signatures.length ? (
                <div className="space-y-2.5">
                  {interactions.signatures.map((sig) => (
                    <div key={sig.id} className="p-3 bg-white rounded-xl border border-lilac-200 text-xs flex items-center justify-between gap-2">
                      <p className="font-bold text-lilac-950">{sig.name}</p>
                      <span className="text-slateMuted text-[11px]">
                        {new Date(sig.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-slateMuted">No registry signatures recorded yet.</p>
              )}
            </div>

            <div className="bg-pearl p-6 rounded-2xl border border-lilac-200 shadow-sm">
              <h2 className="font-serif text-xl font-bold text-lilac-950 mb-3">
                5-Year Anniversary Time Capsule ({interactions?.timeCapsules.length || 0})
              </h2>
              {interactions?.timeCapsules.length ? (
                <div className="space-y-2.5">
                  {interactions.timeCapsules.map((c) => (
                    <div key={c.id} className="p-3 bg-white rounded-xl border border-lilac-200 text-xs">
                      <p className="font-bold text-lilac-950">{c.name}</p>
                      <p className="text-lilac-800 italic mt-1">&ldquo;{c.message}&rdquo;</p>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-slateMuted">No time capsule messages sealed yet.</p>
              )}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
