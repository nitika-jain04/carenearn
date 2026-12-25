import React, { useState, useMemo } from "react";
import {
  DiscoveryPageShell,
  DiscoveryHero,
  DiscoveryStepCard,
} from "../components/CareDiscoveryTemplate";
import { getAllNurturers, getAllCareReceivers } from "../data/matchDirectory";
import {
  loadPendingRequests,
  loadBookings,
  acceptBookingRequest,
  declineBookingRequest,
  cancelBookingRequest,
  cancelConfirmedBooking,
} from "../data/bookingsStore";
import {
  loadCommunityGroups,
  MIN_MEMBERS_FOR_PHONE_UNLOCK,
} from "../data/communityGroups";
import {
  FaCalendarAlt,
  FaCheck,
  FaCheckCircle,
  FaClock,
  FaHandsHelping,
  FaHourglassHalf,
  FaMapMarkerAlt,
  FaPhone,
  FaSearch,
  FaShieldAlt,
  FaSyncAlt,
  FaTimesCircle,
  FaUserCheck,
  FaUserFriends,
  FaUsers,
} from "react-icons/fa";

function loadRegisteredUsers() {
  try {
    const raw = JSON.parse(localStorage.getItem("registeredUsers") || "[]");
    return Array.isArray(raw) ? raw : [];
  } catch {
    return [];
  }
}

function getParticipantsForRequest(req) {
  const isGiverInitiated = req.initiatorRole === "Care Giver";
  const initiator = {
    name: req.booker?.name || "CareNearn Member",
    phone: req.booker?.phone || "Not provided",
    email: req.booker?.email || "Not provided",
    locality: req.booker?.address || "Not provided",
    subtitle: req.initiatorRole || "Care Receiver",
  };
  const target = {
    name: req.requestedPerson?.name || "Matched Member",
    phone: req.requestedPerson?.phone || "Not provided",
    email: req.requestedPerson?.email || "On file",
    locality: req.requestedPerson?.locality || "Not provided",
    subtitle: req.requestedPerson?.title || req.requestedPerson?.role || "",
  };
  return isGiverInitiated
    ? { careGiver: initiator, careReceiver: target }
    : { careReceiver: initiator, careGiver: target };
}

function getParticipantsForBooking(bk) {
  if (bk.initiator || bk.recipient) {
    const isGiverInitiated = bk.initiator?.role === "Care Giver";
    const initObj = {
      name: bk.initiator?.name || bk.personName || "CareNearn Member",
      phone: bk.initiator?.phone || "Not provided",
      email: bk.initiator?.email || "Not provided",
      locality: bk.locality || "Not provided",
    };
    const recObj = {
      name: bk.recipient?.name || bk.recipientName || "Matched Member",
      phone: bk.recipient?.phone || "Not provided",
      email: bk.recipient?.email || "On file",
      locality: bk.locality || "Not provided",
    };
    return isGiverInitiated
      ? { careGiver: initObj, careReceiver: recObj }
      : { careReceiver: initObj, careGiver: recObj };
  }
  return {
    careGiver: {
      name: bk.personName || "Sunita Verma",
      phone: "Verified on file",
      email: "Verified on file",
      locality: bk.locality || "Not provided",
    },
    careReceiver: {
      name: "Registered Care Receiver",
      phone: "Verified on file",
      email: "Verified on file",
      locality: bk.locality || "Not provided",
    },
  };
}

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState("caregivers"); // caregivers | carereceivers | requests | bookings | users | groups
  const [searchQuery, setSearchQuery] = useState("");

  const [registeredUsers, setRegisteredUsers] = useState(() =>
    loadRegisteredUsers()
  );
  const [careGivers, setCareGivers] = useState(() => getAllNurturers());
  const [careReceivers, setCareReceivers] = useState(() =>
    getAllCareReceivers()
  );
  const [requests, setRequests] = useState(() => loadPendingRequests());
  const [bookings, setBookings] = useState(() => loadBookings());
  const [groups, setGroups] = useState(() => loadCommunityGroups());

  const refreshAll = () => {
    setRegisteredUsers(loadRegisteredUsers());
    setCareGivers(getAllNurturers());
    setCareReceivers(getAllCareReceivers());
    setRequests(loadPendingRequests());
    setBookings(loadBookings());
    setGroups(loadCommunityGroups());
  };

  const handleToggleUserVerify = (userId) => {
    const next = registeredUsers.map((u) =>
      u.id === userId
        ? {
          ...u,
          status: u.status === "VERIFIED" ? "PENDING" : "VERIFIED",
        }
        : u
    );
    setRegisteredUsers(next);
    try {
      localStorage.setItem("registeredUsers", JSON.stringify(next));
    } catch {
      // Ignore storage errors
    }
  };

  const handleAcceptRequest = (referenceId) => {
    const res = acceptBookingRequest(referenceId);
    setRequests(res.requests);
    setBookings(res.bookings);
  };

  const handleDeclineRequest = (referenceId) => {
    setRequests(declineBookingRequest(referenceId));
  };

  const handleCancelRequest = (referenceId) => {
    setRequests(cancelBookingRequest(referenceId));
  };

  const handleCancelBooking = (bookingId) => {
    setBookings(cancelConfirmedBooking(bookingId));
  };

  const q = searchQuery.trim().toLowerCase();

  const filteredCareGivers = useMemo(() => {
    if (!q) return careGivers;
    return careGivers.filter(
      (p) =>
        p.name?.toLowerCase().includes(q) ||
        p.title?.toLowerCase().includes(q) ||
        p.locality?.toLowerCase().includes(q) ||
        (p.skills || []).some((s) => s.toLowerCase().includes(q))
    );
  }, [careGivers, q]);

  const filteredCareReceivers = useMemo(() => {
    if (!q) return careReceivers;
    return careReceivers.filter(
      (p) =>
        p.name?.toLowerCase().includes(q) ||
        p.title?.toLowerCase().includes(q) ||
        p.locality?.toLowerCase().includes(q) ||
        (p.skills || []).some((s) => s.toLowerCase().includes(q))
    );
  }, [careReceivers, q]);

  const filteredRequests = useMemo(() => {
    if (!q) return requests;
    return requests.filter(
      (r) =>
        r.referenceId?.toLowerCase().includes(q) ||
        r.booker?.name?.toLowerCase().includes(q) ||
        r.requestedPerson?.name?.toLowerCase().includes(q) ||
        r.status?.toLowerCase().includes(q)
    );
  }, [requests, q]);

  const filteredBookings = useMemo(() => {
    if (!q) return bookings;
    return bookings.filter(
      (b) =>
        b.id?.toLowerCase().includes(q) ||
        b.personName?.toLowerCase().includes(q) ||
        b.recipientName?.toLowerCase().includes(q) ||
        b.locality?.toLowerCase().includes(q) ||
        b.status?.toLowerCase().includes(q)
    );
  }, [bookings, q]);

  const filteredUsers = useMemo(() => {
    if (!q) return registeredUsers;
    return registeredUsers.filter(
      (u) =>
        u.name?.toLowerCase().includes(q) ||
        u.email?.toLowerCase().includes(q) ||
        u.phoneNumber?.toLowerCase().includes(q) ||
        u.city?.toLowerCase().includes(q)
    );
  }, [registeredUsers, q]);

  const filteredGroups = useMemo(() => {
    if (!q) return groups;
    return groups.filter(
      (g) =>
        g.name?.toLowerCase().includes(q) ||
        g.categoryLabel?.toLowerCase().includes(q) ||
        g.locality?.toLowerCase().includes(q)
    );
  }, [groups, q]);

  const pendingReqCount = requests.filter((r) => r.status === "pending").length;
  const confirmedBookingCount = bookings.filter(
    (b) => b.status === "confirmed"
  ).length;

  const statCards = [
    {
      id: "caregivers",
      label: "Active Care Givers",
      value: careGivers.length,
      icon: <FaHandsHelping />,
      tone: "bg-rose-50 border-rose-200/80 text-[#E8436E]",
    },
    {
      id: "carereceivers",
      label: "Active Care Receivers",
      value: careReceivers.length,
      icon: <FaUserCheck />,
      tone: "bg-teal-50 border-teal-200/80 text-teal-700",
    },
    {
      id: "requests",
      label: "Match Requests",
      value: `${pendingReqCount} pending`,
      sub: `${requests.length} total`,
      icon: <FaHourglassHalf />,
      tone: "bg-amber-50 border-amber-200/80 text-amber-700",
    },
    {
      id: "bookings",
      label: "Confirmed Bookings",
      value: confirmedBookingCount,
      sub: `${bookings.length} total`,
      icon: <FaCalendarAlt />,
      tone: "bg-emerald-50 border-emerald-200/80 text-emerald-700",
    },
    {
      id: "users",
      label: "Registered Accounts",
      value: registeredUsers.length,
      icon: <FaShieldAlt />,
      tone: "bg-indigo-50 border-indigo-200/80 text-indigo-700",
    },
    {
      id: "groups",
      label: "Community Groups",
      value: groups.length,
      icon: <FaUserFriends />,
      tone: "bg-purple-50 border-purple-200/80 text-purple-700",
    },
  ];

  return (
    <DiscoveryPageShell>
      <DiscoveryHero
        badgeText="CareNearn — Admin Dashboard"
        eyebrowNote="Platform overview & moderation"
        title="Admin Control Center"
        highlightSubtitle="Manage active Care Givers, Care Receivers, requests, bookings, and community groups."
        description={
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={refreshAll}
              className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#112540] hover:bg-[#1b365d] text-white text-xs sm:text-sm font-bold shadow-xs transition cursor-pointer"
            >
              <FaSyncAlt className="text-xs" />
              <span>Refresh Data</span>
            </button>
          </div>
        }
      />

      {/* KPI Summary Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5">
        {statCards.map((card) => {
          const isActive = activeTab === card.id;
          return (
            <button
              key={card.id}
              type="button"
              onClick={() => setActiveTab(card.id)}
              className={`text-left p-4 rounded-2xl border transition-all duration-200 cursor-pointer bg-white hover:-translate-y-0.5 ${isActive
                ? "border-[#E8436E] ring-2 ring-rose-200 shadow-sm"
                : "border-slate-200/80 hover:border-rose-300 shadow-2xs"
                }`}
            >
              <div
                className={`w-9 h-9 rounded-xl border flex items-center justify-center text-sm mb-2.5 ${card.tone}`}
              >
                {card.icon}
              </div>
              <p className="text-lg sm:text-xl font-extrabold text-[#112540] leading-tight">
                {card.value}
              </p>
              <p className="text-[11px] font-semibold text-slate-500 mt-0.5">
                {card.label}
              </p>
              {card.sub && (
                <p className="text-[10px] text-slate-400 mt-0.5">{card.sub}</p>
              )}
            </button>
          );
        })}
      </div>

      {/* Search & Tabs */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {[
            { id: "caregivers", label: `Care Givers (${careGivers.length})` },
            {
              id: "carereceivers",
              label: `Care Receivers (${careReceivers.length})`,
            },
            { id: "requests", label: `Requests (${requests.length})` },
            { id: "bookings", label: `Bookings (${bookings.length})` },
            {
              id: "users",
              label: `Registered Users (${registeredUsers.length})`,
            },
            { id: "groups", label: `Groups (${groups.length})` },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer border ${activeTab === tab.id
                ? "bg-[#112540] text-white border-[#112540] shadow-xs"
                : "bg-white text-slate-700 border-slate-200 hover:border-rose-300"
                }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="relative w-full lg:w-72">
          <FaSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-xs" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by name, locality, ID..."
            className="w-full pl-9 pr-4 py-2 text-xs sm:text-sm rounded-full border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-rose-400"
          />
        </div>
      </div>

      {/* 1. Active Care Givers */}
      {activeTab === "caregivers" && (
        <DiscoveryStepCard
          stepNumber={1}
          badgeVariant="rose"
          title="Active Care Givers"
          subtitle="Registered and directory Care Nurturers available for Care Receivers."
          rightBadge={
            <span className="text-xs font-bold px-3.5 py-1.5 rounded-full bg-rose-50 text-[#E8436E] border border-rose-200/80">
              {filteredCareGivers.length} shown
            </span>
          }
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredCareGivers.map((person) => (
              <div
                key={person.id}
                className="rounded-2xl border border-slate-200/80 bg-white p-4 sm:p-5 space-y-3 shadow-2xs"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <img
                      src={person.picture || "/default-profile.svg"}
                      alt={person.name}
                      className="w-12 h-12 rounded-xl object-cover border border-rose-100 shrink-0 bg-slate-100"
                    />
                    <div className="min-w-0">
                      <h3 className="font-bold text-sm sm:text-base text-[#112540] truncate">
                        {person.name}
                      </h3>
                      <p className="text-xs text-[#E8436E] font-semibold truncate">
                        {person.title}
                      </p>
                    </div>
                  </div>
                  <span
                    className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full shrink-0 ${person.isRegisteredMember
                      ? "bg-emerald-100 text-emerald-800"
                      : "bg-slate-100 text-slate-600"
                      }`}
                  >
                    {person.isRegisteredMember ? "Registered" : "Directory"}
                  </span>
                </div>

                <div className="flex flex-wrap gap-3 text-xs text-slate-600">
                  <span className="inline-flex items-center gap-1">
                    <FaMapMarkerAlt className="text-[#E8436E] text-[10px]" />
                    <span>{person.locality}</span>
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <FaPhone className="text-teal-600 text-[10px]" />
                    <span>{person.fullPhone || person.maskedPhone}</span>
                  </span>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {(person.targetGroups || []).map((g) => (
                    <span
                      key={g}
                      className="px-2 py-0.5 rounded-full bg-teal-50 text-teal-800 border border-teal-200/70 text-[10px] font-bold"
                    >
                      {g}
                    </span>
                  ))}
                  {(person.skills || []).slice(0, 4).map((s) => (
                    <span
                      key={s}
                      className="px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 text-[10px] font-medium"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </DiscoveryStepCard>
      )}

      {/* 2. Active Care Receivers */}
      {activeTab === "carereceivers" && (
        <DiscoveryStepCard
          stepNumber={2}
          badgeVariant="teal"
          title="Active Care Receivers"
          subtitle="Families and individuals actively seeking Care Nurturers."
          rightBadge={
            <span className="text-xs font-bold px-3.5 py-1.5 rounded-full bg-teal-50 text-teal-800 border border-teal-200/80">
              {filteredCareReceivers.length} shown
            </span>
          }
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredCareReceivers.map((person) => (
              <div
                key={person.id}
                className="rounded-2xl border border-slate-200/80 bg-white p-4 sm:p-5 space-y-3 shadow-2xs"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <img
                      src={person.picture || "/default-profile.svg"}
                      alt={person.name}
                      className="w-12 h-12 rounded-xl object-cover border border-teal-100 shrink-0 bg-slate-100"
                    />
                    <div className="min-w-0">
                      <h3 className="font-bold text-sm sm:text-base text-[#112540] truncate">
                        {person.name}
                      </h3>
                      <p className="text-xs text-teal-700 font-semibold truncate">
                        {person.title}
                      </p>
                    </div>
                  </div>
                  <span
                    className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full shrink-0 ${person.isRegisteredMember
                      ? "bg-emerald-100 text-emerald-800"
                      : "bg-slate-100 text-slate-600"
                      }`}
                  >
                    {person.isRegisteredMember ? "Registered" : "Directory"}
                  </span>
                </div>

                <div className="flex flex-wrap gap-3 text-xs text-slate-600">
                  <span className="inline-flex items-center gap-1">
                    <FaMapMarkerAlt className="text-[#E8436E] text-[10px]" />
                    <span>{person.locality}</span>
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <FaPhone className="text-teal-600 text-[10px]" />
                    <span>{person.fullPhone || person.maskedPhone}</span>
                  </span>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {(person.targetGroups || []).map((g) => (
                    <span
                      key={g}
                      className="px-2 py-0.5 rounded-full bg-rose-50 text-[#E8436E] border border-rose-200/70 text-[10px] font-bold"
                    >
                      {g}
                    </span>
                  ))}
                  {(person.skills || []).slice(0, 4).map((s) => (
                    <span
                      key={s}
                      className="px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 text-[10px] font-medium"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </DiscoveryStepCard>
      )}

      {/* 3. Match Requests */}
      {activeTab === "requests" && (
        <DiscoveryStepCard
          stepNumber={3}
          badgeVariant="rose"
          title="Match Requests"
          subtitle="All connection requests submitted across Care Receivers and Care Givers."
        >
          {filteredRequests.length === 0 ? (
            <p className="text-xs sm:text-sm text-slate-500 text-center py-6">
              No match requests recorded yet.
            </p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredRequests.map((req) => {
                const { careReceiver, careGiver } =
                  getParticipantsForRequest(req);
                return (
                  <div
                    key={req.referenceId}
                    className="rounded-2xl border border-slate-200/80 bg-white p-4 sm:p-5 flex flex-col justify-between gap-3"
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full capitalize ${
                            req.status === "accepted"
                              ? "bg-emerald-100 text-emerald-800"
                              : req.status === "pending"
                                ? "bg-amber-100 text-amber-800"
                                : "bg-slate-200 text-slate-700"
                          }`}
                        >
                          {req.status}
                        </span>
                        <span className="text-[11px] font-mono font-bold text-slate-500">
                          {req.referenceId}
                        </span>
                      </div>

                      <div className="flex flex-wrap gap-3 text-xs text-slate-600 bg-slate-50 rounded-xl px-3 py-2 border border-slate-100">
                        <span className="inline-flex items-center gap-1 font-semibold text-[#112540]">
                          <FaCalendarAlt className="text-[#E8436E]" />
                          <span>{req.serviceDate}</span>
                        </span>
                        <span className="inline-flex items-center gap-1 font-semibold text-[#112540]">
                          <FaClock className="text-teal-600" />
                          <span>{req.serviceTime}</span>
                        </span>
                        {req.connectionMode && (
                          <span className="text-slate-500">
                            · {req.connectionMode}
                          </span>
                        )}
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                        <div className="p-3 rounded-xl bg-teal-50/60 border border-teal-100 space-y-1">
                          <p className="text-[10px] font-extrabold uppercase tracking-wider text-teal-700">
                            Care Receiver
                          </p>
                          <p className="font-bold text-[#112540] truncate">
                            {careReceiver.name}
                          </p>
                          <p className="text-[11px] text-slate-600 truncate">
                            {careReceiver.phone}
                          </p>
                          <p className="text-[11px] text-slate-500 truncate">
                            {careReceiver.email}
                          </p>
                          <p className="text-[11px] text-slate-500 truncate">
                            {careReceiver.locality}
                          </p>
                        </div>

                        <div className="p-3 rounded-xl bg-rose-50/60 border border-rose-100 space-y-1">
                          <p className="text-[10px] font-extrabold uppercase tracking-wider text-[#E8436E]">
                            Care Giver
                          </p>
                          <p className="font-bold text-[#112540] truncate">
                            {careGiver.name}
                          </p>
                          <p className="text-[11px] text-slate-600 truncate">
                            {careGiver.phone}
                          </p>
                          <p className="text-[11px] text-slate-500 truncate">
                            {careGiver.email}
                          </p>
                          <p className="text-[11px] text-slate-500 truncate">
                            {careGiver.locality}
                          </p>
                        </div>
                      </div>
                    </div>

                    {req.status === "pending" && (
                      <div className="pt-3 border-t border-slate-100 flex flex-wrap justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => handleAcceptRequest(req.referenceId)}
                          className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold cursor-pointer"
                        >
                          <FaCheck className="text-[10px]" />
                          <span>Confirm</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeclineRequest(req.referenceId)}
                          className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full border border-amber-300 text-amber-800 hover:bg-amber-50 text-xs font-bold cursor-pointer"
                        >
                          <span>Decline</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => handleCancelRequest(req.referenceId)}
                          className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full border border-rose-300 text-rose-600 hover:bg-rose-50 text-xs font-bold cursor-pointer"
                        >
                          <FaTimesCircle className="text-[10px]" />
                          <span>Cancel</span>
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </DiscoveryStepCard>
      )}

      {/* 4. Bookings */}
      {activeTab === "bookings" && (
        <DiscoveryStepCard
          stepNumber={4}
          badgeVariant="navy"
          title="Confirmed & Past Bookings"
          subtitle="All scheduled care sessions and their current status."
        >
          {filteredBookings.length === 0 ? (
            <p className="text-xs sm:text-sm text-slate-500 text-center py-6">
              No bookings found.
            </p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredBookings.map((bk) => {
                const { careReceiver, careGiver } =
                  getParticipantsForBooking(bk);
                return (
                  <div
                    key={bk.id}
                    className="rounded-2xl border border-slate-200/80 bg-white p-4 sm:p-5 flex flex-col justify-between gap-3"
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-0.5 rounded-full capitalize ${
                            bk.status === "confirmed"
                              ? "bg-emerald-100 text-emerald-800"
                              : "bg-slate-200 text-slate-700"
                          }`}
                        >
                          <FaCheckCircle className="text-[10px]" />
                          <span>{bk.status}</span>
                        </span>
                        <span className="text-[11px] font-mono font-bold text-slate-500">
                          {bk.id}
                        </span>
                      </div>

                      <div className="flex flex-wrap gap-3 text-xs text-slate-600 bg-slate-50 rounded-xl px-3 py-2 border border-slate-100">
                        <span className="font-semibold text-[#112540]">
                          {bk.serviceDate}
                        </span>
                        <span>·</span>
                        <span className="font-semibold text-[#112540]">
                          {bk.serviceTime}
                        </span>
                        <span>·</span>
                        <span>{bk.connectionMode}</span>
                        {bk.frequency && (
                          <>
                            <span>·</span>
                            <span>{bk.frequency}</span>
                          </>
                        )}
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                        <div className="p-3 rounded-xl bg-teal-50/60 border border-teal-100 space-y-1">
                          <p className="text-[10px] font-extrabold uppercase tracking-wider text-teal-700">
                            Care Receiver
                          </p>
                          <p className="font-bold text-[#112540] truncate">
                            {careReceiver.name}
                          </p>
                          <p className="text-[11px] text-slate-600 truncate">
                            {careReceiver.phone}
                          </p>
                          <p className="text-[11px] text-slate-500 truncate">
                            {careReceiver.email}
                          </p>
                          <p className="text-[11px] text-slate-500 truncate">
                            {careReceiver.locality}
                          </p>
                        </div>

                        <div className="p-3 rounded-xl bg-rose-50/60 border border-rose-100 space-y-1">
                          <p className="text-[10px] font-extrabold uppercase tracking-wider text-[#E8436E]">
                            Care Giver
                          </p>
                          <p className="font-bold text-[#112540] truncate">
                            {careGiver.name}
                          </p>
                          <p className="text-[11px] text-slate-600 truncate">
                            {careGiver.phone}
                          </p>
                          <p className="text-[11px] text-slate-500 truncate">
                            {careGiver.email}
                          </p>
                          <p className="text-[11px] text-slate-500 truncate">
                            {careGiver.locality}
                          </p>
                        </div>
                      </div>
                    </div>

                    {bk.status === "confirmed" && (
                      <div className="pt-3 border-t border-slate-100 flex justify-end">
                        <button
                          type="button"
                          onClick={() => handleCancelBooking(bk.id)}
                          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-rose-300 text-rose-600 hover:bg-rose-50 text-xs font-bold cursor-pointer"
                        >
                          <FaTimesCircle className="text-[10px]" />
                          <span>Cancel Booking</span>
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </DiscoveryStepCard>
      )}

      {/* 5. Registered Users */}
      {activeTab === "users" && (
        <DiscoveryStepCard
          stepNumber={5}
          badgeVariant="teal"
          title="Registered User Accounts"
          subtitle="Verify accounts and inspect assigned roles and CareNearn IDs."
        >
          {filteredUsers.length === 0 ? (
            <p className="text-xs sm:text-sm text-slate-500 text-center py-6">
              No locally registered accounts yet.
            </p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredUsers.map((u) => {
                const roles = (u.userTypes || []).map((t) =>
                  typeof t === "string" ? t : t?.roleName
                );
                return (
                  <div
                    key={u.id || u.phoneNumber}
                    className="rounded-2xl border border-slate-200/80 bg-white p-4 sm:p-5 flex flex-col justify-between gap-3"
                  >
                    <div className="space-y-2">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h3 className="font-bold text-sm sm:text-base text-[#112540]">
                            {u.name}
                          </h3>
                          <p className="text-xs text-slate-500">
                            {u.phoneNumber}
                            {u.email ? ` · ${u.email}` : ""}
                          </p>
                        </div>
                        <span
                          className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full ${u.status === "VERIFIED"
                            ? "bg-emerald-100 text-emerald-800"
                            : "bg-amber-100 text-amber-800"
                            }`}
                        >
                          {u.status || "VERIFIED"}
                        </span>
                      </div>

                      <div className="flex flex-wrap gap-1.5">
                        {roles.map((r) => (
                          <span
                            key={r}
                            className="px-2.5 py-0.5 rounded-full bg-rose-50 text-[#E8436E] border border-rose-200/70 text-[10px] font-bold"
                          >
                            {r}
                          </span>
                        ))}
                        {(u.careNearnIds || []).map((id) => (
                          <span
                            key={id}
                            className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 font-mono text-[10px] font-bold"
                          >
                            {id}
                          </span>
                        ))}
                      </div>

                      <p className="text-xs text-slate-600">
                        {[u.address, u.city, u.pincode].filter(Boolean).join(", ")}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-slate-100 flex justify-end">
                      <button
                        type="button"
                        onClick={() => handleToggleUserVerify(u.id)}
                        className="px-3.5 py-1.5 rounded-full border border-slate-200 hover:border-teal-400 text-xs font-bold text-[#112540] cursor-pointer"
                      >
                        {u.status === "VERIFIED"
                          ? "Mark Pending"
                          : "Verify User"}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </DiscoveryStepCard>
      )}

      {/* 6. Community Groups */}
      {activeTab === "groups" && (
        <DiscoveryStepCard
          stepNumber={6}
          badgeVariant="rose"
          title="For Everyone — Community Groups"
          subtitle="Active interest groups and 5-member contact unlock status."
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredGroups.map((g) => (
              <div
                key={g.id}
                className="rounded-2xl border border-slate-200/80 bg-white p-4 space-y-2.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-rose-50 text-[#E8436E] border border-rose-200/70">
                    {g.categoryLabel}
                  </span>
                  <span className="text-[11px] font-semibold text-slate-500">
                    {g.locality}
                  </span>
                </div>
                <h3 className="font-bold text-sm text-[#112540]">{g.name}</h3>
                <p className="text-xs text-slate-600 line-clamp-2">
                  {g.description}
                </p>
                <div className="flex items-center justify-between text-xs pt-2 border-t border-slate-100">
                  <span className="inline-flex items-center gap-1 font-bold text-[#112540]">
                    <FaUsers className="text-teal-600" />
                    <span>{g.members.length} members</span>
                  </span>
                  <span
                    className={`font-semibold text-[11px] ${g.members.length >= MIN_MEMBERS_FOR_PHONE_UNLOCK
                      ? "text-emerald-700"
                      : "text-amber-700"
                      }`}
                  >
                    {g.members.length >= MIN_MEMBERS_FOR_PHONE_UNLOCK
                      ? "Phones unlocked"
                      : `${MIN_MEMBERS_FOR_PHONE_UNLOCK - g.members.length
                      } to unlock`}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </DiscoveryStepCard>
      )}
    </DiscoveryPageShell>
  );
}
