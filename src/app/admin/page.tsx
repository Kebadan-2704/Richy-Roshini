"use client";

import React, { useState, useEffect, useCallback } from "react";
import {
  ShieldCheck,
  CheckCircle2,
  XCircle,
  Trash2,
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
  MessageSquareHeart,
} from "lucide-react";
import Link from "next/link";
import { weddingData } from "@/config/weddingData";
import { decodeLegacyEntities, escapeCsvCell } from "@/lib/sanitizer";
import AccessibleModal from "@/components/AccessibleModal";

interface Blessing {
  id: string;
  name: string;
  message: string;
  relationship?: string;
  status: "pending" | "approved" | "rejected";
  createdAt: string;
}

interface Stats {
  totalBlessings: number;
  pendingCount: number;
  approvedCount: number;
  rejectedCount: number;
}

export default function AdminPage() {
  const [password, setPassword] = useState("");
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [error, setError] = useState("");
  const [actionError, setActionError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isCheckingSession, setIsCheckingSession] = useState(true);

  const [activeTab, setActiveTab] = useState<"blessings" | "vip_links">("blessings");
  const [blessingFilter, setBlessingFilter] = useState<"all" | "pending" | "approved" | "rejected">("all");
  const [searchQuery, setSearchQuery] = useState("");

  const [blessings, setBlessings] = useState<Blessing[]>([]);
  const [stats, setStats] = useState<Stats | null>(null);
  const [storageType, setStorageType] = useState<string>("local_json");
  const [deleteTarget, setDeleteTarget] = useState<Blessing | null>(null);

  const [vipName, setVipName] = useState("");
  const [vipGuests, setVipGuests] = useState("2");
  const [vipPhone, setVipPhone] = useState("");
  const [generatedLink, setGeneratedLink] = useState("");
  const [copiedVip, setCopiedVip] = useState(false);

  const loadDashboard = useCallback(async (showSpinner = true) => {
    if (showSpinner) setIsLoading(true);
    setActionError("");
    try {
      const res = await fetch("/api/admin/blessings", { credentials: "same-origin" });
      const data = await res.json();
      if (res.ok && data.success) {
        setIsAuthenticated(true);
        setBlessings(data.blessings);
        setStats(data.stats);
        setStorageType(data.storageType);
        return true;
      }
      setIsAuthenticated(false);
      return false;
    } catch {
      setIsAuthenticated(false);
      return false;
    } finally {
      if (showSpinner) setIsLoading(false);
      setIsCheckingSession(false);
    }
  }, []);

  useEffect(() => {
    loadDashboard(false);
  }, [loadDashboard]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!password) return;
    setIsLoading(true);
    setError("");
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "same-origin",
        body: JSON.stringify({ password }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setPassword("");
        await loadDashboard(false);
      } else {
        setError(data.error || "Invalid passcode. Access denied.");
      }
    } catch {
      setError("Failed to connect to the administration service.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      await fetch("/api/admin/logout", { method: "POST", credentials: "same-origin" });
    } catch {}
    setIsAuthenticated(false);
    setBlessings([]);
    setStats(null);
  };

  const handleUpdateStatus = async (id: string, status: "approved" | "rejected") => {
    setActionError("");
    try {
      const res = await fetch("/api/admin/blessings", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        credentials: "same-origin",
        body: JSON.stringify({ id, status }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        setActionError(data.error || "Unable to update blessing status.");
        return;
      }
      await loadDashboard(false);
    } catch {
      setActionError("Network error while updating blessing.");
    }
  };

  const confirmDeleteBlessing = async () => {
    if (!deleteTarget) return;
    setActionError("");
    try {
      const res = await fetch(
        `/api/admin/blessings?id=${encodeURIComponent(deleteTarget.id)}`,
        {
          method: "DELETE",
          credentials: "same-origin",
        }
      );
      const data = await res.json();
      if (!res.ok || !data.success) {
        setActionError(data.error || "Unable to remove blessing.");
      } else {
        await loadDashboard(false);
      }
    } catch {
      setActionError("Network error while deleting blessing.");
    } finally {
      setDeleteTarget(null);
    }
  };

  const exportBlessingsToCSV = () => {
    if (!blessings.length) return;
    const headers = ["Name", "Relationship", "Message", "Status", "Submitted"];
    const rows = blessings.map((b) => [
      escapeCsvCell(b.name),
      escapeCsvCell(b.relationship || ""),
      escapeCsvCell(b.message),
      escapeCsvCell(b.status),
      escapeCsvCell(new Date(b.createdAt).toLocaleString("en-IN")),
    ]);
    const csvBody = [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
    const blob = new Blob(["\uFEFF" + csvBody], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute(
      "download",
      `Richy_Roshini_Blessings_${new Date().toISOString().slice(0, 10)}.csv`
    );
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleGenerateVipLink = (e: React.FormEvent) => {
    e.preventDefault();
    if (!vipName) return;
    const baseUrl = typeof window !== "undefined" ? window.location.origin : weddingData.seo.url;
    setGeneratedLink(`${baseUrl}/?guest=${encodeURIComponent(vipName)}&guests=${vipGuests}`);
  };

  const handleCopyVipLink = async () => {
    if (!generatedLink) return;
    try {
      await navigator.clipboard.writeText(generatedLink);
      setCopiedVip(true);
      setTimeout(() => setCopiedVip(false), 2000);
    } catch {
      setActionError("Clipboard copy failed. Please copy the link manually.");
    }
  };

  const handleSendWhatsAppInvite = () => {
    if (!generatedLink) return;
    const cleanPhone = vipPhone.replace(/[^0-9]/g, "");
    const msg = `Dear ${vipName},\n\nWith praise and thanksgiving to God, we cordially solicit your esteemed presence and prayers at the holy matrimony of Richy John Samuel & Roshini on Thursday, 28 January 2027 at TKV Palani Mahal, Coimbatore.\n\nWe have prepared a personal digital invitation especially for you:\n${generatedLink}\n\nWith love & blessings,\nRichy & Roshini`;
    const waUrl = cleanPhone
      ? `https://wa.me/${cleanPhone}?text=${encodeURIComponent(msg)}`
      : `https://api.whatsapp.com/send?text=${encodeURIComponent(msg)}`;
    window.open(waUrl, "_blank", "noopener,noreferrer");
  };

  const filteredBlessings = blessings.filter((b) => {
    const matchesFilter = blessingFilter === "all" || b.status === blessingFilter;
    const matchesSearch =
      b.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.message.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const storageLabel =
    storageType === "firebase_firestore"
      ? "Firebase Cloud Firestore"
      : storageType === "supabase"
      ? "Supabase Cloud"
      : "Local Data Storage";

  if (isCheckingSession) {
    return (
      <main className="min-h-screen bg-lilac-100 flex items-center justify-center p-4">
        <div className="text-center text-lilac-900 flex items-center gap-2 text-sm font-medium">
          <RefreshCw className="w-4 h-4 animate-spin" aria-hidden="true" />
          <span>Verifying session...</span>
        </div>
      </main>
    );
  }

  if (!isAuthenticated) {
    return (
      <main className="min-h-screen bg-lilac-100 flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-pearl rounded-2xl shadow-luxury border border-lilac-300 p-8 text-center relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-lilac-400 via-gold-400 to-lilac-500" />
          <div className="w-14 h-14 mx-auto mb-4 bg-lilac-200 rounded-full flex items-center justify-center text-lilac-900">
            <Lock className="w-7 h-7" aria-hidden="true" />
          </div>
          <h1 className="font-serif text-2xl font-bold text-lilac-950 mb-1">Admin Portal</h1>
          <p className="font-sans text-xs text-slateMuted mb-6">
            Richy &amp; Roshini Wedding Invitation Management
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
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter secret passcode"
                className="w-full px-4 py-3 min-h-[44px] rounded-xl border border-lilac-300 bg-white text-sm text-lilac-950"
                required
              />
            </div>

            {error && (
              <p
                role="alert"
                className="text-xs text-rose-700 bg-rose-50 border border-rose-200 p-2.5 rounded-lg font-medium"
              >
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3 min-h-[44px] bg-lilac-900 hover:bg-lilac-950 text-pearl font-semibold rounded-xl transition shadow-md flex items-center justify-center gap-2 text-sm disabled:opacity-50"
            >
              {isLoading ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" aria-hidden="true" /> Verifying...
                </>
              ) : (
                <>
                  <ShieldCheck className="w-4 h-4 text-gold-300" aria-hidden="true" /> Unlock Dashboard
                </>
              )}
            </button>
          </form>

          <div className="mt-6 pt-4 border-t border-lilac-200">
            <Link
              href="/"
              className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 text-xs text-lilac-800 hover:text-lilac-950 font-medium transition rounded-lg"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" /> Return to Wedding Invitation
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
                Storage: <span className="font-medium text-lilac-900">{storageLabel}</span>
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            <Link
              href="/stage-screen"
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-2 min-h-[40px] bg-lilac-900 hover:bg-lilac-950 text-pearl rounded-lg text-xs font-semibold flex items-center gap-1.5 shadow-sm transition"
            >
              <ExternalLink className="w-3.5 h-3.5 text-gold-300" aria-hidden="true" /> Stage Screen
            </Link>
            <button
              type="button"
              onClick={() => loadDashboard(true)}
              className="px-3 py-2 min-h-[40px] bg-lilac-100 hover:bg-lilac-200 text-lilac-950 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition"
            >
              <RefreshCw
                className={`w-3.5 h-3.5 ${isLoading ? "animate-spin" : ""}`}
                aria-hidden="true"
              />{" "}
              Refresh
            </button>
            <Link
              href="/"
              className="px-3 py-2 min-h-[40px] border border-lilac-300 text-lilac-900 hover:bg-lilac-100 rounded-lg text-xs font-semibold transition inline-flex items-center"
            >
              View Site
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="px-3 py-2 min-h-[40px] bg-rose-50 text-rose-800 hover:bg-rose-100 rounded-lg text-xs font-semibold transition"
            >
              Sign Out
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 pt-8">
        {actionError && (
          <div
            role="alert"
            className="mb-6 p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs font-semibold flex items-center justify-between"
          >
            <span>{actionError}</span>
            <button
              type="button"
              onClick={() => setActionError("")}
              className="underline text-rose-900 ml-3"
            >
              Dismiss
            </button>
          </div>
        )}

        {stats && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <div className="bg-pearl p-5 rounded-2xl border border-lilac-200 shadow-sm">
              <div className="flex items-center justify-between text-lilac-700 mb-2">
                <span className="text-xs font-semibold uppercase tracking-wider">Pending</span>
                <Clock className="w-4 h-4 text-amber-600" aria-hidden="true" />
              </div>
              <div className="text-3xl font-serif font-bold text-amber-700">{stats.pendingCount}</div>
              <p className="text-xs text-slateMuted mt-1">Awaiting moderation</p>
            </div>

            <div className="bg-pearl p-5 rounded-2xl border border-lilac-200 shadow-sm">
              <div className="flex items-center justify-between text-lilac-700 mb-2">
                <span className="text-xs font-semibold uppercase tracking-wider">Approved</span>
                <Sparkles className="w-4 h-4 text-lilac-700" aria-hidden="true" />
              </div>
              <div className="text-3xl font-serif font-bold text-lilac-900">{stats.approvedCount}</div>
              <p className="text-xs text-slateMuted mt-1">Live on guestbook &amp; stage</p>
            </div>

            <div className="bg-pearl p-5 rounded-2xl border border-lilac-200 shadow-sm">
              <div className="flex items-center justify-between text-lilac-700 mb-2">
                <span className="text-xs font-semibold uppercase tracking-wider">Rejected</span>
                <XCircle className="w-4 h-4 text-rose-700" aria-hidden="true" />
              </div>
              <div className="text-3xl font-serif font-bold text-rose-700">{stats.rejectedCount}</div>
              <p className="text-xs text-slateMuted mt-1">Hidden from wall</p>
            </div>

            <div className="bg-pearl p-5 rounded-2xl border border-lilac-200 shadow-sm">
              <div className="flex items-center justify-between text-lilac-700 mb-2">
                <span className="text-xs font-semibold uppercase tracking-wider">Total Submitted</span>
                <MessageSquareHeart className="w-4 h-4 text-emerald-700" aria-hidden="true" />
              </div>
              <div className="text-3xl font-serif font-bold text-emerald-700">{stats.totalBlessings}</div>
              <p className="text-xs text-slateMuted mt-1">All recorded wishes</p>
            </div>
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between border-b border-lilac-200 pb-3 mb-6 gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setActiveTab("blessings")}
              className={`px-4 py-2 min-h-[40px] rounded-xl text-xs sm:text-sm font-semibold transition ${
                activeTab === "blessings"
                  ? "bg-lilac-900 text-pearl shadow-sm"
                  : "bg-pearl text-lilac-900 hover:bg-lilac-100"
              }`}
            >
              Wall of Blessings ({blessings.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("vip_links")}
              className={`px-4 py-2 min-h-[40px] rounded-xl text-xs sm:text-sm font-semibold transition flex items-center gap-1.5 ${
                activeTab === "vip_links"
                  ? "bg-lilac-900 text-pearl shadow-sm"
                  : "bg-pearl text-lilac-900 hover:bg-lilac-100"
              }`}
            >
              <Crown className="w-4 h-4 text-gold-600" aria-hidden="true" /> VIP Links
            </button>
          </div>

          {activeTab === "blessings" && blessings.length > 0 && (
            <button
              type="button"
              onClick={exportBlessingsToCSV}
              className="px-3.5 py-2 min-h-[40px] bg-emerald-700 hover:bg-emerald-800 text-pearl rounded-lg text-xs font-semibold flex items-center gap-1.5 shadow-sm transition"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" /> Export CSV
            </button>
          )}
        </div>

        {/* Tab 1: Blessings Moderation */}
        {activeTab === "blessings" && (
          <div>
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <div className="flex flex-wrap items-center gap-2">
                {(["all", "pending", "approved", "rejected"] as const).map((filter) => (
                  <button
                    key={filter}
                    type="button"
                    onClick={() => setBlessingFilter(filter)}
                    className={`px-3.5 py-2 min-h-[38px] rounded-full text-xs font-semibold capitalize transition ${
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
                <Search className="w-3.5 h-3.5 text-slateMuted absolute left-2.5 top-3" aria-hidden="true" />
                <input
                  type="text"
                  aria-label="Filter blessings"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Filter messages..."
                  className="pl-8 pr-3 py-2 min-h-[40px] bg-pearl border border-lilac-300 rounded-lg text-xs"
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
                          <span className="text-xs bg-lilac-100 text-lilac-900 px-2.5 py-0.5 rounded-full font-medium">
                            {decodeLegacyEntities(b.relationship)}
                          </span>
                        )}
                        <span
                          className={`text-xs font-bold uppercase tracking-wider px-2 py-0.5 rounded ${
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
                          className="px-3.5 py-2 min-h-[40px] bg-emerald-700 hover:bg-emerald-800 text-pearl rounded-lg text-xs font-semibold flex items-center gap-1"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" /> Approve
                        </button>
                      )}
                      {b.status !== "rejected" && (
                        <button
                          type="button"
                          onClick={() => handleUpdateStatus(b.id, "rejected")}
                          className="px-3.5 py-2 min-h-[40px] bg-amber-700 hover:bg-amber-800 text-pearl rounded-lg text-xs font-semibold flex items-center gap-1"
                        >
                          <XCircle className="w-3.5 h-3.5" aria-hidden="true" /> Reject
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => setDeleteTarget(b)}
                        aria-label={`Delete blessing from ${decodeLegacyEntities(b.name)}`}
                        className="p-2.5 min-h-[40px] min-w-[40px] text-rose-600 hover:text-rose-800 hover:bg-rose-50 rounded-lg flex items-center justify-center"
                      >
                        <Trash2 className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Tab 2: VIP WhatsApp Link Generator */}
        {activeTab === "vip_links" && (
          <div className="bg-pearl p-6 sm:p-8 rounded-3xl border border-lilac-200 shadow-sm max-w-2xl mx-auto">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-lilac-200 flex items-center justify-center text-gold-700 shrink-0">
                <Crown className="w-5 h-5" aria-hidden="true" />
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
                  className="w-full px-4 py-2.5 min-h-[44px] rounded-xl border border-lilac-300 bg-white text-xs text-lilac-950"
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
                    className="w-full px-4 py-2.5 min-h-[44px] rounded-xl border border-lilac-300 bg-white text-xs text-lilac-950"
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
                    className="w-full px-4 py-2.5 min-h-[44px] rounded-xl border border-lilac-300 bg-white text-xs text-lilac-950"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3 min-h-[44px] bg-lilac-900 hover:bg-lilac-950 text-pearl rounded-xl text-xs font-semibold shadow-md transition"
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
                    onClick={handleCopyVipLink}
                    className="flex-1 py-2.5 min-h-[44px] bg-pearl border border-lilac-300 text-lilac-950 rounded-xl text-xs font-semibold"
                  >
                    {copiedVip ? "✓ Link Copied!" : "Copy Link"}
                  </button>
                  <button
                    type="button"
                    onClick={handleSendWhatsAppInvite}
                    className="flex-1 py-2.5 min-h-[44px] bg-emerald-700 hover:bg-emerald-800 text-pearl rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5"
                  >
                    <Share2 className="w-3.5 h-3.5" aria-hidden="true" /> Send on WhatsApp
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </main>

      {/* Accessible Delete Confirmation Modal */}
      <AccessibleModal
        isOpen={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        labelledBy="delete-confirm-title"
      >
        <div className="bg-pearl max-w-sm w-full rounded-2xl p-6 border border-lilac-300 shadow-luxury text-center">
          <h2 id="delete-confirm-title" className="font-serif text-xl font-bold text-lilac-950 mb-2">
            Remove Blessing?
          </h2>
          <p className="text-xs text-lilac-800 mb-5 leading-relaxed">
            This will permanently delete the blessing from{" "}
            <strong>{deleteTarget ? decodeLegacyEntities(deleteTarget.name) : ""}</strong>.
          </p>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setDeleteTarget(null)}
              className="w-1/2 py-2.5 min-h-[44px] bg-lilac-100 hover:bg-lilac-200 text-lilac-950 rounded-xl text-xs font-semibold transition"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={confirmDeleteBlessing}
              className="w-1/2 py-2.5 min-h-[44px] bg-rose-700 hover:bg-rose-800 text-pearl rounded-xl text-xs font-semibold transition"
            >
              Delete
            </button>
          </div>
        </div>
      </AccessibleModal>
    </div>
  );
}
