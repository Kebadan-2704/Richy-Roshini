"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  MessageSquareHeart,
  Heart,
  Sparkles,
  Send,
  CheckCircle2,
  Wand2,
  Search,
  Filter,
} from "lucide-react";
import confetti from "canvas-confetti";
import {
  decodeLegacyEntities,
  MAX_BLESSING_MESSAGE_LENGTH,
  MIN_BLESSING_MESSAGE_LENGTH,
} from "@/lib/sanitizer";
import AccessibleModal from "./AccessibleModal";

interface Blessing {
  id: string;
  name: string;
  message: string;
  relationship?: string;
  status: "pending" | "approved" | "rejected";
  createdAt: string;
}

export default function WallOfBlessings() {
  const [blessings, setBlessings] = useState<Blessing[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [relationship, setRelationship] = useState("");

  const [searchQuery, setSearchQuery] = useState("");
  const [filterRel, setFilterRel] = useState("all");

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const [showTemplateModal, setShowTemplateModal] = useState(false);
  const [templateTone, setTemplateTone] = useState("Spiritual");
  const [templateRel, setTemplateRel] = useState("Friend");

  const fetchBlessings = async () => {
    try {
      const res = await fetch("/api/blessings");
      const data = await res.json();
      if (data.success && data.blessings) {
        setBlessings(data.blessings);
      }
    } catch (err) {
      console.error("Failed to fetch blessings:", err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchBlessings();
  }, []);

  const handleApplyTemplatePrayer = () => {
    let generated = "";
    if (templateTone === "Spiritual") {
      generated =
        "May the Lord bless your holy union abundantly. As Richy and Roshini step into this covenant, may His peace guard your hearts, His wisdom guide your decisions, and His unfailing love be the pillar of your home!";
    } else if (templateTone === "Warm") {
      generated =
        "Sending our deepest love and warmest congratulations to Richy and Roshini! Seeing your joyful companionship is such a delight. Wishing you a lifetime of sweet memories and everlasting happiness!";
    } else {
      generated =
        "Huge congratulations to Richy and Roshini! Wishing you a magnificent wedding celebration and a marriage filled with laughter, grace, and harmony. Can't wait to celebrate at TKV Palani Mahal!";
    }

    setMessage(generated);
    if (!relationship) setRelationship(templateRel);
    setShowTemplateModal(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitError(null);
    setSubmitSuccess(null);

    try {
      const res = await fetch("/api/blessings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, message, relationship }),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.error || "Failed to submit your blessing.");
      }

      confetti({
        particleCount: 60,
        spread: 60,
        origin: { y: 0.7 },
        colors: ["#DCC9E8", "#C7A77B", "#FAF7FC"],
      });

      setSubmitSuccess(data.message);
      setName("");
      setMessage("");
      setRelationship("");
      await fetchBlessings();
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "An error occurred.";
      setSubmitError(msg);
    } finally {
      setIsSubmitting(false);
    }
  };

  const matchesCategory = (rel: string | undefined, category: string) => {
    if (category === "all") return true;
    const lower = (rel || "").toLowerCase();
    if (category === "Church") {
      return (
        lower.includes("church") ||
        lower.includes("pastor") ||
        lower.includes("rev") ||
        lower.includes("trinity") ||
        lower.includes("prayer") ||
        lower.includes("ministry")
      );
    }
    return lower.includes(category.toLowerCase());
  };

  const filteredBlessings = blessings.filter((b) => {
    const cleanName = decodeLegacyEntities(b.name);
    const cleanMessage = decodeLegacyEntities(b.message);
    const matchesSearch =
      cleanName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      cleanMessage.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesRel = matchesCategory(b.relationship, filterRel);
    return matchesSearch && matchesRel;
  });

  return (
    <section
      id="blessings"
      className="py-16 sm:py-20 px-4 bg-pearl/65 relative overflow-hidden royal-bg border-t border-gold-200/60 scroll-mt-24"
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-lilac-100 border border-gold-300 text-lilac-950 text-xs font-cinzel tracking-widest uppercase mb-3 shadow-sm font-semibold">
            <MessageSquareHeart className="w-3.5 h-3.5 text-gold-700" aria-hidden="true" />
            Guestbook &amp; Prayers
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-lilac-950">
            A Wall Filled With Love &amp; Blessings
          </h2>
          <p className="font-serif italic text-base text-lilac-800 max-w-xl mx-auto mt-2">
            &ldquo;Your prayers, blessings and heartfelt wishes will remain a beautiful part of our forever.&rdquo;
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Submission Form */}
          <div className="lg:col-span-5 royal-parchment-card p-6 sm:p-8 relative overflow-hidden">
            <div className="flex items-center justify-between gap-3 mb-5 pb-4 border-b border-gold-200/70">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-gold-800 to-gold-600 border border-gold-400 flex items-center justify-center text-white shadow-md shrink-0">
                  <Heart className="w-5 h-5 fill-white" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-serif text-xl font-bold text-lilac-950">
                    Leave Your Blessing
                  </h3>
                  <p className="text-xs text-lilac-800">
                    Share a prayer or wish for Richy &amp; Roshini
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setShowTemplateModal(true)}
                className="px-3.5 py-2 min-h-[44px] bg-lilac-100 hover:bg-lilac-200 text-lilac-950 rounded-xl text-xs font-semibold flex items-center gap-1.5 border border-gold-400/70 shadow-sm transition shrink-0"
              >
                <Wand2 className="w-3.5 h-3.5 text-gold-700" aria-hidden="true" /> Helper
              </button>
            </div>

            {submitSuccess ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                className="p-6 bg-lilac-100 rounded-2xl border border-lilac-300 text-center"
              >
                <CheckCircle2 className="w-10 h-10 text-emerald-700 mx-auto mb-2" aria-hidden="true" />
                <h4 className="font-serif font-bold text-lilac-950 text-base mb-1">
                  Heartfelt Thanks!
                </h4>
                <p className="text-xs text-lilac-900 leading-relaxed mb-4">{submitSuccess}</p>
                <button
                  type="button"
                  onClick={() => setSubmitSuccess(null)}
                  className="px-4 py-2.5 min-h-[44px] bg-lilac-900 text-pearl rounded-xl text-xs font-semibold hover:bg-lilac-950 transition"
                >
                  Write Another Blessing
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label
                    htmlFor="blessing-name"
                    className="block text-xs font-cinzel tracking-wider text-lilac-950 uppercase font-bold mb-1"
                  >
                    Your Name *
                  </label>
                  <input
                    id="blessing-name"
                    name="name"
                    type="text"
                    required
                    minLength={2}
                    maxLength={80}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Samuel & Family"
                    className="w-full px-4 py-2.5 min-h-[44px] rounded-xl border border-lilac-300 bg-white text-sm text-lilac-950"
                  />
                </div>

                <div>
                  <label
                    htmlFor="blessing-rel"
                    className="block text-xs font-cinzel tracking-wider text-lilac-950 uppercase font-bold mb-1"
                  >
                    Relationship with Couple (Optional)
                  </label>
                  <input
                    id="blessing-rel"
                    name="relationship"
                    type="text"
                    maxLength={80}
                    value={relationship}
                    onChange={(e) => setRelationship(e.target.value)}
                    placeholder="e.g. Family Friend / Church / Colleague"
                    className="w-full px-4 py-2.5 min-h-[44px] rounded-xl border border-lilac-300 bg-white text-sm text-lilac-950"
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label
                      htmlFor="blessing-message"
                      className="block text-xs font-cinzel tracking-wider text-lilac-950 uppercase font-bold"
                    >
                      Your Blessing or Prayer *
                    </label>
                    <span className="text-xs text-slateMuted font-sans tabular-nums">
                      {message.length}/{MAX_BLESSING_MESSAGE_LENGTH}
                    </span>
                  </div>
                  <textarea
                    id="blessing-message"
                    name="message"
                    rows={4}
                    required
                    minLength={MIN_BLESSING_MESSAGE_LENGTH}
                    maxLength={MAX_BLESSING_MESSAGE_LENGTH}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="May God bless your home with peace, everlasting joy..."
                    className="w-full px-4 py-2.5 rounded-xl border border-lilac-300 bg-white text-sm text-lilac-950 resize-none"
                  />
                </div>

                {submitError && (
                  <p
                    role="alert"
                    className="text-xs text-rose-800 bg-rose-50 p-2.5 rounded-lg border border-rose-300 font-medium"
                  >
                    {submitError}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3.5 min-h-[48px] bg-lilac-900 hover:bg-lilac-950 text-pearl font-serif font-semibold text-base tracking-wider rounded-xl shadow-md transition flex items-center justify-center gap-2 disabled:opacity-70"
                >
                  {isSubmitting ? (
                    <>
                      <Sparkles className="w-4 h-4 animate-spin text-gold-300" aria-hidden="true" />
                      <span>Submitting...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4 text-gold-300" aria-hidden="true" />
                      <span>Leave Your Blessing</span>
                    </>
                  )}
                </button>

                <p className="text-xs text-slateMuted text-center font-sans">
                  Your blessing will appear immediately on the Wall of Blessings.
                </p>
              </form>
            )}
          </div>

          {/* Wall Display Cards */}
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-6 bg-white p-3 rounded-2xl border border-lilac-200 shadow-sm">
              <div className="relative flex-1 min-w-[200px]">
                <Search className="w-4 h-4 text-slateMuted absolute left-3 top-3.5" aria-hidden="true" />
                <input
                  type="text"
                  aria-label="Search blessings by name or message"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search wishes by name or words..."
                  className="w-full pl-9 pr-3 py-2 min-h-[44px] rounded-xl bg-lilac-50 border border-lilac-200 text-xs sm:text-sm text-lilac-950"
                />
              </div>

              <div className="flex items-center gap-1.5 text-xs">
                <Filter className="w-3.5 h-3.5 text-slateMuted" aria-hidden="true" />
                <select
                  aria-label="Filter blessings by relationship"
                  value={filterRel}
                  onChange={(e) => setFilterRel(e.target.value)}
                  className="bg-lilac-50 border border-lilac-200 rounded-xl px-3 py-2 min-h-[44px] text-xs text-lilac-950 font-medium"
                >
                  <option value="all">All Blessings</option>
                  <option value="Church">Church &amp; Pastors</option>
                  <option value="Family">Family &amp; Elders</option>
                  <option value="Friend">Friends &amp; Colleagues</option>
                </select>
              </div>
            </div>

            {isLoading ? (
              <div className="p-12 text-center text-slateMuted">
                <Sparkles className="w-6 h-6 animate-spin mx-auto mb-2 text-lilac-700" aria-hidden="true" />
                <p className="text-xs">Loading blessings wall...</p>
              </div>
            ) : filteredBlessings.length === 0 ? (
              <div className="bg-pearl p-12 text-center rounded-3xl border border-lilac-300 text-slateMuted">
                <Heart className="w-8 h-8 mx-auto mb-2 text-lilac-400" aria-hidden="true" />
                <p className="font-serif text-lg font-bold text-lilac-950">
                  {searchQuery || filterRel !== "all"
                    ? "No blessings match your filter."
                    : "Be the first to leave a blessing!"}
                </p>
                <p className="text-xs mt-1">Your heartfelt prayers will be cherished forever.</p>
              </div>
            ) : (
              <div className="columns-1 md:columns-2 gap-4 space-y-4">
                {filteredBlessings.map((b) => {
                  const displayName = decodeLegacyEntities(b.name);
                  const displayMessage = decodeLegacyEntities(b.message);
                  const displayRel = b.relationship ? decodeLegacyEntities(b.relationship) : "";

                  return (
                    <div
                      key={b.id}
                      className="break-inside-avoid royal-parchment-card p-6 shadow-md relative border border-gold-300/70"
                    >
                      <Heart
                        aria-hidden="true"
                        className="w-4 h-4 text-gold-500 fill-gold-200 absolute top-4 right-4"
                      />

                      <div className="flex items-center gap-3 mb-3 pb-2.5 border-b border-gold-200/60 pr-6">
                        <div className="w-8 h-8 rounded-full bg-lilac-200 text-lilac-950 flex items-center justify-center font-serif text-xs font-bold border border-gold-300 shrink-0">
                          {displayName.charAt(0)}
                        </div>
                        <div>
                          <h4 className="font-serif font-bold text-lilac-950 text-sm">
                            {displayName}
                          </h4>
                          {displayRel && (
                            <span className="text-xs text-gold-800 font-cinzel font-semibold block uppercase tracking-wider">
                              {displayRel}
                            </span>
                          )}
                        </div>
                      </div>

                      <p className="font-serif italic text-xs sm:text-sm text-lilac-950 leading-relaxed break-words">
                        &ldquo;{displayMessage}&rdquo;
                      </p>

                      <div className="mt-4 pt-2.5 border-t border-gold-200/50 flex items-center justify-between text-xs text-lilac-800">
                        <span className="font-cinzel text-gold-800 font-semibold tracking-wider">
                          Prayer &amp; Blessing
                        </span>
                        <span className="font-medium">
                          {new Date(b.createdAt).toLocaleDateString("en-IN", {
                            month: "short",
                            day: "numeric",
                            year: "numeric",
                          })}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Accessible Template Blessing Assistant Modal */}
      <AccessibleModal
        isOpen={showTemplateModal}
        onClose={() => setShowTemplateModal(false)}
        labelledBy="template-helper-title"
      >
        <div className="bg-pearl max-w-md w-full rounded-3xl p-6 border border-lilac-300 shadow-luxury text-center">
          <div className="w-12 h-12 rounded-2xl bg-lilac-200 mx-auto mb-3 flex items-center justify-center text-gold-700">
            <Wand2 className="w-6 h-6" aria-hidden="true" />
          </div>
          <h3 id="template-helper-title" className="font-serif text-2xl font-bold text-lilac-950 mb-1">
            Blessing Writing Helper
          </h3>
          <p className="text-xs text-slateMuted mb-5">
            Choose a tone and relationship to draft a prayer you can customize.
          </p>

          <div className="space-y-4 text-left mb-6">
            <div>
              <p className="block text-xs font-cinzel font-bold text-lilac-950 uppercase mb-1.5">
                Tone
              </p>
              <div className="grid grid-cols-3 gap-2">
                {["Spiritual", "Warm", "Joyful"].map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setTemplateTone(t)}
                    className={`py-2.5 min-h-[44px] rounded-xl text-xs font-semibold border transition ${
                      templateTone === t
                        ? "bg-lilac-900 text-pearl border-lilac-950"
                        : "bg-white text-lilac-900 border-lilac-300 hover:bg-lilac-50"
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label
                htmlFor="template-rel-select"
                className="block text-xs font-cinzel font-bold text-lilac-950 uppercase mb-1.5"
              >
                Your Relationship
              </label>
              <select
                id="template-rel-select"
                value={templateRel}
                onChange={(e) => setTemplateRel(e.target.value)}
                className="w-full px-3 py-2.5 min-h-[44px] rounded-xl border border-lilac-300 bg-white text-xs text-lilac-950"
              >
                <option value="Church & Pastors">Church Member / Prayer Partner</option>
                <option value="Family & Elders">Family Friend / Relative</option>
                <option value="Friends & Colleagues">Friend / Colleague</option>
              </select>
            </div>
          </div>

          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setShowTemplateModal(false)}
              className="w-1/2 py-2.5 min-h-[44px] bg-lilac-100 hover:bg-lilac-200 text-lilac-950 rounded-xl text-xs font-semibold transition"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleApplyTemplatePrayer}
              className="w-1/2 py-2.5 min-h-[44px] bg-lilac-900 hover:bg-lilac-950 text-pearl rounded-xl text-xs font-semibold transition flex items-center justify-center gap-1.5"
            >
              <Sparkles className="w-3.5 h-3.5 text-gold-300" aria-hidden="true" /> Apply Prayer
            </button>
          </div>
        </div>
      </AccessibleModal>
    </section>
  );
}
