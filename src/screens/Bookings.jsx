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
  loadBookings,
  cancelConfirmedBooking,
} from "../data/bookingsStore";
import {
  FaCalendarAlt,
  FaCheckCircle,
  FaClock,
  FaHourglassHalf,
  FaMapMarkerAlt,
  FaTimesCircle,
  FaUserCheck,
} from "react-icons/fa";

export default function Bookings() {
  const navigate = useNavigate();
  const isLoggedIn = useSelector((state) => state.login.login);

  const [requests, setRequests] = useState(() => loadPendingRequests());
  const [bookings, setBookings] = useState(() => loadBookings());
  const [activeTab, setActiveTab] = useState("all"); // all | pending | confirmed | cancelled

  const pendingRequests = requests.filter((r) => r.status === "pending");
  const activeBookings = bookings.filter((b) => b.status === "confirmed");
  const cancelledRequests = requests.filter((r) => r.status === "cancelled");
  const cancelledBookings = bookings.filter((b) => b.status === "cancelled");

  const handleCancelRequest = (referenceId) => {
    setRequests(cancelBookingRequest(referenceId));
  };

  const handleCancelBooking = (bookingId) => {
    setBookings(cancelConfirmedBooking(bookingId));
  };

  const showPending = activeTab === "all" || activeTab === "pending";
  const showConfirmed = activeTab === "all" || activeTab === "confirmed";
  const showCancelled = activeTab === "cancelled";

  return (
    <DiscoveryPageShell>
      <DiscoveryHero
        badgeText="CareNearn — Bookings & Requests"
        eyebrowNote="Manage your scheduled sessions and pending match requests"
        title="My Bookings & Requests"
        highlightSubtitle={`${pendingRequests.length} pending request${
          pendingRequests.length === 1 ? "" : "s"
        } · ${activeBookings.length} confirmed booking${
          activeBookings.length === 1 ? "" : "s"
        }`}
        description="Track your pending match requests and confirmed bookings in one place. You can cancel any pending request or active booking anytime."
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
                label: `All Active (${pendingRequests.length + activeBookings.length})`,
              },
              {
                id: "pending",
                label: `Pending Requests (${pendingRequests.length})`,
              },
              {
                id: "confirmed",
                label: `Bookings (${activeBookings.length})`,
              },
              {
                id: "cancelled",
                label: `Cancelled (${cancelledRequests.length + cancelledBookings.length})`,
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

          {/* Pending Booking Requests */}
          {showPending && (
            <DiscoveryStepCard
              stepNumber={1}
              badgeVariant="rose"
              title="Pending Booking Requests"
              subtitle="Match requests you have submitted that are awaiting confirmation."
              rightBadge={
                <span className="text-xs font-bold px-3.5 py-1.5 rounded-full bg-amber-50 text-amber-800 border border-amber-200">
                  {pendingRequests.length} Pending
                </span>
              }
            >
              {pendingRequests.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-rose-200 bg-rose-50/30 p-6 text-center space-y-3">
                  <p className="text-xs sm:text-sm text-slate-600">
                    You have no pending booking requests right now.
                  </p>
                  <div className="flex flex-wrap justify-center gap-2">
                    <button
                      type="button"
                      onClick={() => navigate("/find-care")}
                      className="px-4 py-2 rounded-full bg-[#E8436E] text-white text-xs font-bold hover:bg-[#d6335d] transition cursor-pointer"
                    >
                      Find Care
                    </button>
                    <button
                      type="button"
                      onClick={() => navigate("/find-job")}
                      className="px-4 py-2 rounded-full border border-rose-200 bg-white text-[#112540] text-xs font-bold hover:bg-rose-50 transition cursor-pointer"
                    >
                      Find Opportunities
                    </button>
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {pendingRequests.map((req) => (
                    <div
                      key={req.referenceId}
                      className="rounded-2xl border border-amber-200/80 bg-amber-50/25 p-5 flex flex-col justify-between gap-4"
                    >
                      <div className="space-y-2.5">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800">
                              <FaHourglassHalf className="text-[10px]" />
                              <span>Pending Request</span>
                            </span>
                            <h3 className="font-bold text-base text-[#112540] mt-1.5">
                              {req.requestedPerson?.name || "Match Request"}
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

          {/* Confirmed Bookings */}
          {showConfirmed && (
            <DiscoveryStepCard
              stepNumber={2}
              badgeVariant="teal"
              title="Confirmed Bookings"
              subtitle="Your scheduled care and engagement sessions."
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

          {/* Cancelled Tab */}
          {showCancelled && (
            <DiscoveryStepCard
              stepNumber={3}
              badgeVariant="navy"
              title="Cancelled Requests & Bookings"
              subtitle="Previously cancelled booking requests and sessions."
            >
              {cancelledRequests.length === 0 && cancelledBookings.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-slate-200 bg-slate-50/50 p-6 text-center text-xs sm:text-sm text-slate-600">
                  No cancelled requests or bookings.
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {cancelledRequests.map((req) => (
                    <div
                      key={req.referenceId}
                      className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 space-y-1.5"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-slate-200 text-slate-700">
                          Cancelled Request
                        </span>
                        <span className="text-[11px] font-mono text-slate-500">
                          {req.referenceId}
                        </span>
                      </div>
                      <p className="font-bold text-sm text-[#112540]">
                        {req.requestedPerson?.name || "Match Request"}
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
