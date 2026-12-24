import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import {
  DiscoveryPageShell,
  DiscoveryHero,
  DiscoveryStepCard,
} from "../components/CareDiscoveryTemplate";
import {
  loadPendingRequests,
  cancelBookingRequest,
  acceptBookingRequest,
  declineBookingRequest,
  loadBookings,
  cancelConfirmedBooking,
  isIncomingRequestForUser,
  isOutgoingRequestForUser,
  isBookingForUser,
} from "../data/bookingsStore";
import {
  FaCalendarAlt,
  FaCheck,
  FaCheckCircle,
  FaClock,
  FaHourglassHalf,
  FaInbox,
  FaMapMarkerAlt,
  FaPaperPlane,
  FaTimesCircle,
  FaUserCheck,
} from "react-icons/fa";

export default function Bookings() {
  const navigate = useNavigate();
  const isLoggedIn = useSelector((state) => state.login.login);

  const [requests, setRequests] = useState(() => loadPendingRequests());
  const [bookings, setBookings] = useState(() => loadBookings());
  const [activeTab, setActiveTab] = useState("all"); // all | incoming | outgoing | confirmed | cancelled

  const currentUser = (() => {
    try {
      const raw = localStorage.getItem("user");
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  })();

  const selectedUserType = localStorage.getItem("selectedUserType") || "";
  const isAdmin = currentUser?.role === "ADMIN";

  const canFindCare =
    isAdmin ||
    !selectedUserType ||
    selectedUserType === "Care Receiver" ||
    selectedUserType === "Both";
  const canFindOpportunities =
    isAdmin ||
    !selectedUserType ||
    selectedUserType === "Care Giver" ||
    selectedUserType === "Both";

  const incomingRequests = requests.filter(
    (r) => r.status === "pending" && isIncomingRequestForUser(r, currentUser)
  );
  const outgoingRequests = requests.filter(
    (r) =>
      r.status === "pending" &&
      !isIncomingRequestForUser(r, currentUser) &&
      isOutgoingRequestForUser(r, currentUser)
  );
  const activeBookings = bookings.filter(
    (b) => b.status === "confirmed" && isBookingForUser(b, currentUser)
  );
  const pastRequests = requests.filter(
    (r) => r.status === "cancelled" || r.status === "declined"
  );
  const cancelledBookings = bookings.filter((b) => b.status === "cancelled");

  const handleCancelRequest = (referenceId) => {
    setRequests(cancelBookingRequest(referenceId));
  };

  const handleAcceptRequest = (referenceId) => {
    const result = acceptBookingRequest(referenceId);
    setRequests(result.requests);
    setBookings(result.bookings);
  };

  const handleDeclineRequest = (referenceId) => {
    setRequests(declineBookingRequest(referenceId));
  };

  const handleCancelBooking = (bookingId) => {
    setBookings(cancelConfirmedBooking(bookingId));
  };

  const showIncoming = activeTab === "all" || activeTab === "incoming";
  const showOutgoing = activeTab === "all" || activeTab === "outgoing";
  const showConfirmed = activeTab === "all" || activeTab === "confirmed";
  const showCancelled = activeTab === "cancelled";

  return (
    <DiscoveryPageShell>
      <DiscoveryHero
        badgeText="CareNearn — Bookings & Requests"
        eyebrowNote="2-way booking management for Care Receivers & Care Givers"
        title="My Bookings & Requests"
        highlightSubtitle={`${incomingRequests.length} incoming · ${outgoingRequests.length} sent · ${activeBookings.length} confirmed`}
        description={
          <div className="space-y-4">
            <p>
              Respond to incoming match requests, track requests you have sent, and manage your confirmed bookings in one place.
            </p>
            {isLoggedIn && (canFindCare || canFindOpportunities) && (
              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                {canFindCare && (
                  <button
                    type="button"
                    onClick={() => navigate("/find-care")}
                    className="px-5 py-2 rounded-full bg-[#E8436E] hover:bg-[#d6335d] text-white text-xs sm:text-sm font-bold shadow-xs transition cursor-pointer"
                  >
                    Find Care
                  </button>
                )}
                {canFindOpportunities && (
                  <button
                    type="button"
                    onClick={() => navigate("/find-job")}
                    className="px-5 py-2 rounded-full border border-rose-200 bg-white hover:bg-rose-50 text-[#112540] text-xs sm:text-sm font-bold shadow-2xs transition cursor-pointer"
                  >
                    Find Opportunities
                  </button>
                )}
              </div>
            )}
          </div>
        }
      />

      {!isLoggedIn ? (
        <div className="bg-amber-50/90 border border-amber-200 rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <p className="text-xs sm:text-sm text-amber-950 font-medium">
            Please log in or register to view and manage your bookings and match requests.
          </p>
          <button
            type="button"
            onClick={() => navigate("/register?mode=signin")}
            className="px-5 py-2 rounded-full bg-[#E8436E] text-white text-xs font-bold hover:bg-[#d6335d] transition cursor-pointer shrink-0"
          >
            Sign In
          </button>
        </div>
      ) : (
        <>
          {/* Filter Tabs */}
          <div className="flex flex-wrap items-center gap-2">
            {[
              {
                id: "all",
                label: `All Active (${
                  incomingRequests.length +
                  outgoingRequests.length +
                  activeBookings.length
                })`,
              },
              {
                id: "incoming",
                label: `Incoming Requests (${incomingRequests.length})`,
              },
              {
                id: "outgoing",
                label: `Sent Requests (${outgoingRequests.length})`,
              },
              {
                id: "confirmed",
                label: `Confirmed Bookings (${activeBookings.length})`,
              },
              {
                id: "cancelled",
                label: `Cancelled / Declined (${
                  pastRequests.length + cancelledBookings.length
                })`,
              },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer border ${
                  activeTab === tab.id
                    ? "bg-[#112540] text-white border-[#112540] shadow-xs"
                    : "bg-white text-slate-700 border-slate-200 hover:border-rose-300"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* 1. Incoming Requests (Received from the other party) */}
          {showIncoming && (
            <DiscoveryStepCard
              stepNumber={1}
              badgeVariant="teal"
              title="Incoming Match Requests"
              subtitle="Requests sent to you by a Care Receiver or Care Giver. Accept to confirm the booking."
              rightBadge={
                <span className="text-xs font-bold px-3.5 py-1.5 rounded-full bg-teal-50 text-teal-800 border border-teal-200">
                  {incomingRequests.length} Incoming
                </span>
              }
            >
              {incomingRequests.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-teal-200 bg-teal-50/30 p-6 text-center text-xs sm:text-sm text-slate-600">
                  No incoming match requests awaiting your response right now.
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {incomingRequests.map((req) => (
                    <div
                      key={req.referenceId}
                      className="rounded-2xl border border-teal-200/80 bg-[#edf7f6]/45 p-5 flex flex-col justify-between gap-4"
                    >
                      <div className="space-y-2.5">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-teal-100 text-teal-800">
                              <FaInbox className="text-[10px]" />
                              <span>
                                From {req.initiatorRole || "CareNearn Member"}
                              </span>
                            </span>
                            <h3 className="font-bold text-base text-[#112540] mt-1.5">
                              {req.booker?.name || "CareNearn Member"}
                            </h3>
                            {req.booker?.address && (
                              <p className="text-xs text-slate-600 font-medium">
                                {req.booker.address}
                              </p>
                            )}
                          </div>
                          <span className="text-[11px] font-mono font-bold text-slate-500 bg-white px-2.5 py-1 rounded-lg border border-slate-200">
                            {req.referenceId}
                          </span>
                        </div>

                        <div className="flex flex-wrap gap-3 text-xs text-slate-600 pt-1">
                          <span className="inline-flex items-center gap-1.5">
                            <FaCalendarAlt className="text-[#E8436E]" />
                            <span>{req.serviceDate}</span>
                          </span>
                          <span className="inline-flex items-center gap-1.5">
                            <FaClock className="text-teal-600" />
                            <span>
                              {req.serviceTime} ·{" "}
                              {req.connectionMode || "Flexible"}
                            </span>
                          </span>
                        </div>
                      </div>

                      <div className="pt-3 border-t border-teal-200/60 flex items-center justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => handleDeclineRequest(req.referenceId)}
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-rose-300 bg-white text-rose-600 hover:bg-rose-50 text-xs font-bold transition cursor-pointer"
                        >
                          <FaTimesCircle className="text-xs" />
                          <span>Decline</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => handleAcceptRequest(req.referenceId)}
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-xs transition cursor-pointer"
                        >
                          <FaCheck className="text-[11px]" />
                          <span>Accept &amp; Confirm</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </DiscoveryStepCard>
          )}

          {/* 2. Outgoing Pending Booking Requests */}
          {showOutgoing && (
            <DiscoveryStepCard
              stepNumber={2}
              badgeVariant="rose"
              title="Sent Booking Requests"
              subtitle="Match requests you have submitted that are awaiting confirmation."
              rightBadge={
                <span className="text-xs font-bold px-3.5 py-1.5 rounded-full bg-amber-50 text-amber-800 border border-amber-200">
                  {outgoingRequests.length} Pending
                </span>
              }
            >
              {outgoingRequests.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-rose-200 bg-rose-50/30 p-6 text-center space-y-3">
                  <p className="text-xs sm:text-sm text-slate-600">
                    You have no pending outgoing booking requests right now.
                  </p>
                  <div className="flex flex-wrap justify-center gap-2">
                    {canFindCare && (
                      <button
                        type="button"
                        onClick={() => navigate("/find-care")}
                        className="px-4 py-2 rounded-full bg-[#E8436E] text-white text-xs font-bold hover:bg-[#d6335d] transition cursor-pointer"
                      >
                        Find Care
                      </button>
                    )}
                    {canFindOpportunities && (
                      <button
                        type="button"
                        onClick={() => navigate("/find-job")}
                        className="px-4 py-2 rounded-full border border-rose-200 bg-white text-[#112540] text-xs font-bold hover:bg-rose-50 transition cursor-pointer"
                      >
                        Find Opportunities
                      </button>
                    )}
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {outgoingRequests.map((req) => (
                    <div
                      key={req.referenceId}
                      className="rounded-2xl border border-amber-200/80 bg-amber-50/25 p-5 flex flex-col justify-between gap-4"
                    >
                      <div className="space-y-2.5">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800">
                              <FaHourglassHalf className="text-[10px]" />
                              <span>
                                Sent to{" "}
                                {req.requestedPerson?.role || "CareNearn Match"}
                              </span>
                            </span>
                            <h3 className="font-bold text-base text-[#112540] mt-1.5 flex items-center gap-1.5">
                              <FaPaperPlane className="text-[#E8436E] text-xs shrink-0" />
                              <span>
                                {req.requestedPerson?.name || "Match Request"}
                              </span>
                            </h3>
                            <p className="text-xs text-[#E8436E] font-semibold">
                              {req.requestedPerson?.title || "CareNearn Match"}
                            </p>
                          </div>
                          <span className="text-[11px] font-mono font-bold text-slate-500 bg-white px-2.5 py-1 rounded-lg border border-slate-200">
                            {req.referenceId}
                          </span>
                        </div>

                        <div className="flex flex-wrap gap-3 text-xs text-slate-600 pt-1">
                          <span className="inline-flex items-center gap-1.5">
                            <FaCalendarAlt className="text-[#E8436E]" />
                            <span>{req.serviceDate}</span>
                          </span>
                          <span className="inline-flex items-center gap-1.5">
                            <FaClock className="text-teal-600" />
                            <span>{req.serviceTime}</span>
                          </span>
                          {req.requestedPerson?.locality && (
                            <span className="inline-flex items-center gap-1.5">
                              <FaMapMarkerAlt className="text-slate-400" />
                              <span>{req.requestedPerson.locality}</span>
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="pt-3 border-t border-amber-200/60 flex items-center justify-end">
                        <button
                          type="button"
                          onClick={() => handleCancelRequest(req.referenceId)}
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-rose-300 bg-white text-rose-600 hover:bg-rose-50 text-xs font-bold transition cursor-pointer"
                        >
                          <FaTimesCircle className="text-xs" />
                          <span>Cancel Request</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </DiscoveryStepCard>
          )}

          {/* 3. Confirmed Bookings */}
          {showConfirmed && (
            <DiscoveryStepCard
              stepNumber={3}
              badgeVariant="navy"
              title="Confirmed Bookings"
              subtitle="Scheduled care and engagement sessions confirmed by both parties."
              rightBadge={
                <span className="text-xs font-bold px-3.5 py-1.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                  {activeBookings.length} Confirmed
                </span>
              }
            >
              {activeBookings.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-slate-200 bg-slate-50/50 p-6 text-center text-xs sm:text-sm text-slate-600">
                  No active confirmed bookings right now.
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {activeBookings.map((bk) => (
                    <div
                      key={bk.id}
                      className="rounded-2xl border border-emerald-200/80 bg-[#edf7f6]/40 p-5 flex flex-col justify-between gap-4"
                    >
                      <div className="space-y-2.5">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                              <FaCheckCircle className="text-[10px]" />
                              <span>Confirmed Booking</span>
                            </span>
                            <h3 className="font-bold text-base text-[#112540] mt-1.5 flex items-center gap-2">
                              <FaUserCheck className="text-teal-600 text-sm shrink-0" />
                              <span>{bk.personName}</span>
                            </h3>
                            <p className="text-xs text-slate-600 font-medium">
                              {bk.personTitle}
                            </p>
                          </div>
                          <span className="text-[11px] font-mono font-bold text-slate-500 bg-white px-2.5 py-1 rounded-lg border border-slate-200">
                            {bk.id}
                          </span>
                        </div>

                        <div className="flex flex-wrap gap-3 text-xs text-slate-600 pt-1">
                          <span className="inline-flex items-center gap-1.5">
                            <FaCalendarAlt className="text-[#E8436E]" />
                            <span>
                              {bk.serviceDate} · {bk.frequency}
                            </span>
                          </span>
                          <span className="inline-flex items-center gap-1.5">
                            <FaClock className="text-teal-600" />
                            <span>
                              {bk.serviceTime} ({bk.connectionMode})
                            </span>
                          </span>
                          <span className="inline-flex items-center gap-1.5">
                            <FaMapMarkerAlt className="text-slate-400" />
                            <span>{bk.locality}</span>
                          </span>
                        </div>
                      </div>

                      <div className="pt-3 border-t border-emerald-200/60 flex items-center justify-end">
                        <button
                          type="button"
                          onClick={() => handleCancelBooking(bk.id)}
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-rose-300 bg-white text-rose-600 hover:bg-rose-50 text-xs font-bold transition cursor-pointer"
                        >
                          <FaTimesCircle className="text-xs" />
                          <span>Cancel Booking</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </DiscoveryStepCard>
          )}

          {/* Cancelled / Declined Tab */}
          {showCancelled && (
            <DiscoveryStepCard
              stepNumber={4}
              badgeVariant="navy"
              title="Cancelled & Declined"
              subtitle="Previously cancelled or declined requests and bookings."
            >
              {pastRequests.length === 0 && cancelledBookings.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-slate-200 bg-slate-50/50 p-6 text-center text-xs sm:text-sm text-slate-600">
                  No cancelled or declined requests or bookings.
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {pastRequests.map((req) => (
                    <div
                      key={req.referenceId}
                      className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 space-y-1.5"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-slate-200 text-slate-700 capitalize">
                          {req.status} Request
                        </span>
                        <span className="text-[11px] font-mono text-slate-500">
                          {req.referenceId}
                        </span>
                      </div>
                      <p className="font-bold text-sm text-[#112540]">
                        {req.requestedPerson?.name || req.booker?.name || "Match Request"}
                      </p>
                      <p className="text-xs text-slate-500">
                        Scheduled for {req.serviceDate} at {req.serviceTime}
                      </p>
                    </div>
                  ))}
                  {cancelledBookings.map((bk) => (
                    <div
                      key={bk.id}
                      className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 space-y-1.5"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-slate-200 text-slate-700">
                          Cancelled Booking
                        </span>
                        <span className="text-[11px] font-mono text-slate-500">
                          {bk.id}
                        </span>
                      </div>
                      <p className="font-bold text-sm text-[#112540]">
                        {bk.personName}
                      </p>
                      <p className="text-xs text-slate-500">
                        Scheduled for {bk.serviceDate} at {bk.serviceTime}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </DiscoveryStepCard>
          )}
        </>
      )}
    </DiscoveryPageShell>
  );
}
