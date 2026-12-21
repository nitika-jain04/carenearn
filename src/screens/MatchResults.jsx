import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { DiscoveryPageShell } from "../components/CareDiscoveryTemplate";
import AuthPromptModal from "../components/AuthPromptModal";
import { getAllNurturers, mockCareReceivers } from "../data/matchDirectory";
import {
  FaArrowLeft,
  FaCheck,
  FaCheckCircle,
  FaComments,
  FaLock,
  FaMapMarkerAlt,
  FaPhone,
  FaSearch,
  FaStar,
  FaTimes,
} from "react-icons/fa";
import { FiLock, FiSend } from "react-icons/fi";
import { IoSparkles } from "react-icons/io5";

export default function MatchResults() {
  const location = useLocation();
  const navigate = useNavigate();
  const isLoggedIn = useSelector((state) => state.login.login);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const state = location.state || {};

  const mode = state.mode === "find-opportunity" ? "find-opportunity" : "find-care";
  const isFindCare = mode === "find-care";

  // Initial criteria passed from FindHelp or FindJob
  const [supportFor, setSupportFor] = useState(state.supportFor || "");
  const [connectWith, setConnectWith] = useState(state.connectWith || []);
  const [selectedItems, setSelectedItems] = useState(
    isFindCare ? state.selectedActivities || [] : state.selectedInterests || []
  );
  const [connectionMode, setConnectionMode] = useState(
    isFindCare
      ? state.connectionMode || "Either — online or in person"
      : state.participationMode === "Both" || !state.participationMode
      ? "Either — online or in person"
      : state.participationMode
  );
  const [locality, setLocality] = useState(state.locality || "");
  const [paymentPreference, setPaymentPreference] = useState(
    state.paymentPreference || "Open to both"
  );

  // Interactive UI states (Chat & ₹20 Unlock)
  const [unlockedIds, setUnlockedIds] = useState(new Set());
  const [unlockModalPerson, setUnlockModalPerson] = useState(null);
  const [isProcessingPayment, setIsProcessingPayment] = useState(false);
  const [activeChatPerson, setActiveChatPerson] = useState(null);
  const [chatInput, setChatInput] = useState("");
  const [copiedId, setCopiedId] = useState(null);
  const [chatMessages, setChatMessages] = useState({});

  const directory = isFindCare ? getAllNurturers() : mockCareReceivers;

  const filteredMatches = directory
    .filter((person) => {
      if (isFindCare) {
        const matchesTarget =
          !supportFor ||
          person.targetGroups.includes(supportFor) ||
          person.targetGroups.includes("Family");
        const matchesMode =
          connectionMode === "Either — online or in person" ||
          person.connectionModes.includes(connectionMode);
        const matchesLocality =
          !locality.trim() ||
          person.locality.toLowerCase().includes(locality.trim().toLowerCase()) ||
          person.pincode.includes(locality.trim());
        const hasMatchingSkill =
          selectedItems.length === 0 ||
          person.skills.some((skill) => selectedItems.includes(skill));

        return matchesTarget && matchesMode && matchesLocality && hasMatchingSkill;
      } else {
        const matchesTarget =
          connectWith.length === 0 ||
          person.targetGroups.some((grp) => connectWith.includes(grp));
        const matchesMode =
          connectionMode === "Either — online or in person" ||
          person.connectionModes.includes(connectionMode);
        const matchesPayment =
          paymentPreference === "Open to both" ||
          person.paymentType === "Open to both" ||
          person.paymentType === paymentPreference;
        const hasMatchingInterest =
          selectedItems.length === 0 ||
          person.skills.some((skill) => selectedItems.includes(skill));

        return matchesTarget && matchesMode && matchesPayment && hasMatchingInterest;
      }
    })
    .sort((a, b) => {
      const aCount = a.skills.filter((s) => selectedItems.includes(s)).length;
      const bCount = b.skills.filter((s) => selectedItems.includes(s)).length;
      return bCount - aCount;
    });

  const handleOpenUnlockModal = (person) => {
    if (!isLoggedIn) {
      setShowAuthModal(true);
      return;
    }
    setUnlockModalPerson(person);
  };

  const handleConfirmUnlock = () => {
    if (!unlockModalPerson) return;
    setIsProcessingPayment(true);
    setTimeout(() => {
      setUnlockedIds((prev) => new Set([...prev, unlockModalPerson.id]));
      setIsProcessingPayment(false);
      setUnlockModalPerson(null);
    }, 800);
  };

  const handleOpenChat = (person) => {
    if (!isLoggedIn) {
      setShowAuthModal(true);
      return;
    }
    setActiveChatPerson(person);
    if (!chatMessages[person.id]) {
      const greeting = isFindCare
        ? `Namaste! I noticed you are looking for ${
            supportFor || "care"
          } support${
            selectedItems.length > 0
              ? ` in ${selectedItems.slice(0, 2).join(", ")}`
              : ""
          }. How can I help?`
        : `Namaste! Thanks for reaching out about our ${person.title.toLowerCase()} request. Would love to discuss timings and activities!`;

      setChatMessages((prev) => ({
        ...prev,
        [person.id]: [
          {
            sender: "person",
            text: greeting,
            time: new Date().toLocaleTimeString([], {
              hour: "2-digit",
              minute: "2-digit",
            }),
          },
        ],
      }));
    }
  };

  const handleSendMessage = () => {
    if (!chatInput.trim() || !activeChatPerson) return;
    const now = new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });
    const personId = activeChatPerson.id;
    setChatMessages((prev) => ({
      ...prev,
      [personId]: [
        ...(prev[personId] || []),
        { sender: "user", text: chatInput.trim(), time: now },
      ],
    }));
    setChatInput("");
  };

  const copyToClipboard = (text, id) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleResetFilters = () => {
    setSupportFor("");
    setConnectWith([]);
    setSelectedItems([]);
    setConnectionMode("Either — online or in person");
    setLocality("");
    setPaymentPreference("Open to both");
  };

  const backPath = isFindCare ? "/find-care" : "/find-job";
  const backLabel = isFindCare ? "Modify Care Search" : "Modify Opportunity Preferences";

  return (
    <DiscoveryPageShell>
      {/* ── Top Criteria Summary Banner ─────────────────────────────────────── */}
      <section className="relative overflow-hidden rounded-[28px] bg-gradient-to-br from-[#fdf2ee] via-[#FAF7F5] to-[#edf7f6] border border-rose-100/90 p-6 sm:p-8 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/90 border border-rose-200/80 text-[#E8436E] text-xs font-bold uppercase tracking-wider shadow-2xs">
              <IoSparkles className="text-[#E8436E]" />
              <span>
                {isFindCare
                  ? "CareNearn • Care Givers & Nurturers"
                  : "CareNearn • Care Receivers & Opportunities"}
              </span>
            </div>

            <h1 className="font-serif-display text-2xl sm:text-4xl font-bold text-[#112540] tracking-tight">
              {isFindCare
                ? "Matching Care Nurturers & Activity Partners"
                : "Matching Care Receivers & Opportunities"}
            </h1>

            <p className="text-xs sm:text-sm text-slate-600 font-medium">
              Showing{" "}
              <span className="font-bold text-[#E8436E]">
                {filteredMatches.length}
              </span>{" "}
              {isFindCare
                ? "verified Care Givers matching your selected care needs."
                : "verified Care Receivers & families matching your interests and availability."}
            </p>
          </div>

          <button
            type="button"
            onClick={() => navigate(backPath)}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white border border-rose-200 text-[#112540] hover:bg-rose-50 hover:text-[#E8436E] font-bold text-xs sm:text-sm shadow-xs transition-all cursor-pointer shrink-0 self-start sm:self-center"
          >
            <FaArrowLeft className="text-xs" />
            <span>{backLabel}</span>
          </button>
        </div>

        {/* Selected Criteria Pills */}
        <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-rose-200/50 text-xs">
          {isFindCare ? (
            <>
              {supportFor && (
                <span className="px-3 py-1 rounded-full bg-white border border-rose-200 font-semibold text-[#112540]">
                  Support for: {supportFor}
                </span>
              )}
              {state.ageGroup && (
                <span className="px-3 py-1 rounded-full bg-white border border-rose-200 font-semibold text-[#112540]">
                  Age: {state.ageGroup}
                </span>
              )}
              {locality && (
                <span className="px-3 py-1 rounded-full bg-white border border-rose-200 font-semibold text-[#112540]">
                  Locality: {locality}
                </span>
              )}
            </>
          ) : (
            <>
              {connectWith.length > 0 && (
                <span className="px-3 py-1 rounded-full bg-white border border-rose-200 font-semibold text-[#112540]">
                  Connect with: {connectWith.join(", ")}
                </span>
              )}
              {state.engagementType && (
                <span className="px-3 py-1 rounded-full bg-white border border-rose-200 font-semibold text-[#112540]">
                  {state.engagementType}
                </span>
              )}
              {paymentPreference && (
                <span className="px-3 py-1 rounded-full bg-white border border-rose-200 font-semibold text-[#112540]">
                  {paymentPreference}
                </span>
              )}
            </>
          )}

          {selectedItems.map((item) => (
            <span
              key={item}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-100/80 text-[#E8436E] font-semibold border border-rose-200"
            >
              <span>{item}</span>
              <button
                type="button"
                onClick={() =>
                  setSelectedItems((prev) => prev.filter((x) => x !== item))
                }
                className="hover:text-rose-800 cursor-pointer"
                title="Remove filter"
              >
                <FaTimes className="text-[10px]" />
              </button>
            </span>
          ))}
        </div>
      </section>

      {/* ── Filter Mode Bar ─────────────────────────────────────────────────── */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold text-slate-500">Filter mode:</span>
          <div className="inline-flex rounded-full bg-white p-1 border border-rose-100 shadow-2xs text-xs">
            {["Either — online or in person", "In person", "Online"].map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setConnectionMode(m)}
                className={`px-3.5 py-1.5 rounded-full font-semibold transition-all cursor-pointer ${
                  connectionMode === m
                    ? "bg-[#E8436E] text-white shadow-xs"
                    : "text-slate-600 hover:text-[#E8436E]"
                }`}
              >
                {m.replace("Either — online or in person", "All Modes")}
              </button>
            ))}
          </div>
        </div>

        {(selectedItems.length > 0 ||
          supportFor ||
          connectWith.length > 0 ||
          locality ||
          paymentPreference !== "Open to both") && (
          <button
            type="button"
            onClick={handleResetFilters}
            className="text-xs font-bold text-[#E8436E] hover:underline cursor-pointer self-start sm:self-center"
          >
            Reset all filters &amp; show all ({directory.length})
          </button>
        )}
      </div>

      {/* ── Results Grid ────────────────────────────────────────────────────── */}
      {filteredMatches.length === 0 ? (
        <div className="bg-white rounded-[28px] p-10 text-center border border-rose-100/80 shadow-sm space-y-3">
          <div className="w-14 h-14 rounded-2xl bg-rose-50 text-[#E8436E] flex items-center justify-center text-2xl mx-auto">
            <FaSearch />
          </div>
          <h3 className="font-serif-display text-lg font-bold text-[#112540]">
            No exact match found for this filter combination
          </h3>
          <p className="text-xs text-slate-500 max-w-md mx-auto">
            Try resetting filters or broadening your selected activities, locality, or connection mode.
          </p>
          <button
            type="button"
            onClick={handleResetFilters}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#112540] text-white text-xs font-bold hover:bg-slate-800 cursor-pointer transition-all"
          >
            Show All Available Profiles
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
          {filteredMatches.map((person) => {
            const isUnlocked = unlockedIds.has(person.id);

            return (
              <div
                key={person.id}
                className="bg-white rounded-[28px] p-5 sm:p-6 border border-rose-100/80 hover:border-rose-300 shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col justify-between space-y-4"
              >
                {/* Header */}
                <div className="flex items-start gap-4">
                  <div className="relative shrink-0">
                    <img
                      src={person.picture}
                      alt={person.name}
                      className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover border-2 border-rose-100 shadow-2xs bg-slate-100"
                    />
                    <span className="absolute -bottom-1 -right-1 p-1 rounded-full bg-emerald-500 text-white text-[9px] shadow-xs ring-2 ring-white">
                      <FaCheck />
                    </span>
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-serif-display text-base sm:text-lg font-bold text-[#112540] truncate">
                        {person.name}
                      </h3>
                      <div className="flex items-center gap-1 text-xs font-bold text-amber-600 bg-amber-50 px-2.5 py-0.5 rounded-full border border-amber-200/70 shrink-0">
                        <FaStar />
                        <span>{person.rating}</span>
                        <span className="text-slate-400 font-normal">
                          ({person.reviewsCount})
                        </span>
                      </div>
                    </div>

                    <p className="text-xs text-[#E8436E] font-semibold mt-0.5">
                      {person.title}
                    </p>

                    <div className="flex items-center gap-2 text-xs text-slate-500 mt-1 flex-wrap">
                      <span className="inline-flex items-center gap-1 text-slate-600">
                        <FaMapMarkerAlt className="text-[#E8436E] text-[10px]" />
                        <span>{person.locality}</span>
                      </span>
                      <span>•</span>
                      <span>{person.distance}</span>
                    </div>
                  </div>
                </div>

                {/* Badges */}
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {person.connectionModes.map((m) => (
                    <span
                      key={m}
                      className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-teal-50 text-teal-700 border border-teal-200/70"
                    >
                      ✓ {m}
                    </span>
                  ))}
                  {person.compensationNote && (
                    <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-rose-50 text-[#E8436E] border border-rose-200/70">
                      {person.compensationNote}
                    </span>
                  )}
                  {person.targetGroups.map((grp) => (
                    <span
                      key={grp}
                      className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-600"
                    >
                      For {grp}
                    </span>
                  ))}
                </div>

                {/* Bio */}
                <p className="text-xs text-slate-600 leading-relaxed line-clamp-2">
                  {person.bio}
                </p>

                {/* Skills / Requested Interests */}
                <div className="space-y-1.5 pt-1">
                  <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                    {isFindCare
                      ? "Registered Skills & Offerings:"
                      : "Requested Interests & Activities:"}
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {person.skills.map((skill) => {
                      const isHighlighted = selectedItems.includes(skill);
                      return (
                        <span
                          key={skill}
                          className={`text-[11px] px-2.5 py-0.5 rounded-lg border font-medium ${
                            isHighlighted
                              ? "bg-rose-100 text-[#E8436E] border-rose-300 font-bold"
                              : "bg-slate-50 text-slate-600 border-slate-200/80"
                          }`}
                        >
                          {skill}
                        </span>
                      );
                    })}
                  </div>
                </div>

                {/* Protected Contact Box */}
                <div className="p-3.5 rounded-2xl bg-[#fdf2ee]/80 border border-rose-200/70 space-y-2.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-[#112540] flex items-center gap-1.5">
                      {isUnlocked ? (
                        <FaCheckCircle className="text-emerald-600 text-sm" />
                      ) : (
                        <FiLock className="text-[#E8436E] text-sm" />
                      )}
                      <span>
                        {isUnlocked
                          ? "Verified Contact Details (Unlocked)"
                          : "Contact Details Protected"}
                      </span>
                    </span>
                    {!isUnlocked && (
                      <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-rose-100 text-[#E8436E]">
                        Unlock for ₹20/-
                      </span>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                    <div className="flex items-center justify-between p-2 rounded-xl bg-white border border-rose-100">
                      <span className="text-slate-500 flex items-center gap-1.5">
                        <FaPhone className="text-slate-400 text-[11px]" />
                        <span className="font-mono font-medium text-slate-800">
                          {isUnlocked ? person.fullPhone : person.maskedPhone}
                        </span>
                      </span>
                      {isUnlocked && (
                        <button
                          type="button"
                          onClick={() =>
                            copyToClipboard(person.fullPhone, person.id + "-phone")
                          }
                          className="text-[11px] text-[#E8436E] font-semibold hover:underline cursor-pointer"
                        >
                          {copiedId === person.id + "-phone" ? "Copied" : "Copy"}
                        </button>
                      )}
                    </div>

                    <div className="flex items-center justify-between p-2 rounded-xl bg-white border border-rose-100">
                      <span className="text-slate-500 flex items-center gap-1.5 truncate">
                        <FaMapMarkerAlt className="text-slate-400 text-[11px] shrink-0" />
                        <span className="font-mono text-slate-800 truncate">
                          {isUnlocked ? person.fullAddress : person.maskedAddress}
                        </span>
                      </span>
                      {isUnlocked && (
                        <button
                          type="button"
                          onClick={() =>
                            copyToClipboard(person.fullAddress, person.id + "-addr")
                          }
                          className="text-[11px] text-[#E8436E] font-semibold hover:underline cursor-pointer shrink-0 ml-1"
                        >
                          {copiedId === person.id + "-addr" ? "Copied" : "Copy"}
                        </button>
                      )}
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex items-center gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => handleOpenChat(person)}
                    className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-[#112540] hover:bg-[#1E3A5F] text-white text-xs sm:text-sm font-bold transition-all shadow-xs cursor-pointer active:scale-95"
                  >
                    <FaComments />
                    <span>Request to Connect</span>
                  </button>

                  {!isUnlocked ? (
                    <button
                      type="button"
                      onClick={() => handleOpenUnlockModal(person)}
                      className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full bg-gradient-to-r from-[#E8436E] to-rose-500 hover:from-[#d6335d] hover:to-rose-600 text-white text-xs sm:text-sm font-bold transition-all shadow-sm shadow-rose-500/20 cursor-pointer active:scale-95 shrink-0"
                    >
                      <FaLock className="text-xs" />
                      <span>Unlock details (₹20)</span>
                    </button>
                  ) : (
                    <a
                      href={`tel:${person.fullPhone}`}
                      className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-bold transition-all shadow-xs cursor-pointer shrink-0"
                    >
                      <FaPhone className="text-xs" />
                      <span>Call directly</span>
                    </a>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* ── Modal: Unlock Contact Details ───────────────────────────────────── */}
      {unlockModalPerson && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fadeIn">
          <div className="bg-white rounded-[28px] w-full max-w-md p-6 sm:p-7 shadow-2xl border border-rose-100 space-y-5 relative">
            <button
              type="button"
              onClick={() => setUnlockModalPerson(null)}
              className="absolute top-5 right-5 w-8 h-8 rounded-full bg-slate-100 hover:bg-rose-50 hover:text-[#E8436E] text-slate-600 flex items-center justify-center cursor-pointer transition-colors"
            >
              <FaTimes className="text-xs" />
            </button>

            <div className="text-center space-y-2">
              <div className="w-14 h-14 rounded-2xl bg-rose-50 text-[#E8436E] border border-rose-100 flex items-center justify-center text-2xl mx-auto shadow-2xs">
                <FaLock />
              </div>
              <h3 className="font-serif-display text-xl font-bold text-[#112540]">
                Unlock Direct Contact Details
              </h3>
              <p className="text-xs text-slate-600 leading-snug">
                Get direct phone number and exact address for{" "}
                <span className="font-bold text-[#112540]">
                  {unlockModalPerson.name}
                </span>
                .
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-[#FAF7F5] border border-rose-100 space-y-2 text-xs">
              <div className="flex justify-between text-slate-600">
                <span>Verification &amp; Privacy:</span>
                <span className="font-semibold text-[#112540]">Verified ID</span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>Direct Calling &amp; Location Access:</span>
                <span className="font-semibold text-emerald-600">Lifetime</span>
              </div>
              <div className="pt-2 border-t border-rose-200/70 flex justify-between text-sm font-bold text-[#112540]">
                <span>Amount Payable:</span>
                <span className="text-[#E8436E]">₹20.00</span>
              </div>
            </div>

            <div className="space-y-2">
              <button
                type="button"
                disabled={isProcessingPayment}
                onClick={handleConfirmUnlock}
                className="w-full py-3 rounded-full bg-gradient-to-r from-[#E8436E] to-rose-500 hover:from-[#d6335d] hover:to-rose-600 text-white font-bold text-sm transition-all shadow-md shadow-rose-500/25 cursor-pointer disabled:opacity-60 flex items-center justify-center gap-2"
              >
                {isProcessingPayment ? (
                  <span>Processing secure payment...</span>
                ) : (
                  <span>Pay ₹20 &amp; Reveal Contact</span>
                )}
              </button>
              <p className="text-[11px] text-center text-slate-400">
                🔒 Protected by 256-bit CareNearn Privacy Protocol
              </p>
            </div>
          </div>
        </div>
      )}

      {/* ── Modal: Chat ─────────────────────────────────────────────────────── */}
      {activeChatPerson && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fadeIn">
          <div className="bg-white rounded-[28px] w-full max-w-lg h-[550px] shadow-2xl border border-rose-100 flex flex-col overflow-hidden relative">
            <div className="bg-[#112540] text-white p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <img
                  src={activeChatPerson.picture}
                  alt={activeChatPerson.name}
                  className="w-10 h-10 rounded-full object-cover border border-white/40"
                />
                <div>
                  <h4 className="text-sm font-bold leading-tight">
                    {activeChatPerson.name}
                  </h4>
                  <p className="text-[11px] text-emerald-400 flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    <span>
                      Online now • {isFindCare ? "Care Nurturer" : "Care Receiver"}
                    </span>
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setActiveChatPerson(null)}
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center cursor-pointer"
              >
                <FaTimes className="text-xs" />
              </button>
            </div>

            <div className="flex-1 p-4 overflow-y-auto bg-[#FAF7F5] space-y-3 text-xs">
              {(chatMessages[activeChatPerson.id] || []).map((msg, idx) => (
                <div
                  key={idx}
                  className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[80%] p-3 rounded-2xl ${
                      msg.sender === "user"
                        ? "bg-gradient-to-r from-[#E8436E] to-rose-500 text-white rounded-tr-xs"
                        : "bg-white text-slate-800 rounded-tl-xs border border-rose-100 shadow-2xs"
                    }`}
                  >
                    <p className="leading-relaxed">{msg.text}</p>
                    <span
                      className={`text-[9px] block text-right mt-1 ${
                        msg.sender === "user" ? "text-rose-100" : "text-slate-400"
                      }`}
                    >
                      {msg.time}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <div className="p-3 bg-white border-t border-rose-100 flex items-center gap-2">
              <input
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSendMessage()}
                placeholder="Ask about availability, skills, timings..."
                className="flex-1 px-4 py-2.5 text-xs rounded-full border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-rose-400"
              />
              <button
                type="button"
                onClick={handleSendMessage}
                className="w-10 h-10 rounded-full bg-gradient-to-r from-[#E8436E] to-rose-500 hover:from-[#d6335d] hover:to-rose-600 text-white flex items-center justify-center cursor-pointer transition-transform active:scale-95 shadow-sm shadow-rose-500/25"
              >
                <FiSend className="text-sm" />
              </button>
            </div>
          </div>
        </div>
      )}
      <AuthPromptModal
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
        title="Register to Connect"
        message="Guests can view the page, but connecting with Care Givers or Care Receivers requires registration. Please register or log in to continue."
      />
    </DiscoveryPageShell>
  );
}
