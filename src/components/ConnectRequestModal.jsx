import React, { useState, useEffect } from "react";
import { toast } from "react-toastify";
import {
  FaCalendarAlt,
  FaCheckCircle,
  FaClock,
  FaCopy,
  FaEnvelope,
  FaExclamationTriangle,
  FaMapMarkerAlt,
  FaPaperPlane,
  FaPhone,
  FaTimes,
  FaUser,
} from "react-icons/fa";

const ADMIN_EMAIL = "carenearn1@gmail.com";
const CONTACT_API_URL = "http://192.168.0.205:5001/api/careNearn/user/contactUs";

function getStoredUser() {
  try {
    const raw = localStorage.getItem("user");
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function formatReadableDate(dateStr) {
  if (!dateStr) return "";
  const [year, month, day] = dateStr.split("-").map(Number);
  const dt = new Date(year, month - 1, day);
  return dt.toLocaleDateString("en-IN", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function formatReadableTime(timeStr) {
  if (!timeStr) return "";
  const [h, m] = timeStr.split(":").map(Number);
  const period = h >= 12 ? "PM" : "AM";
  const hour12 = h % 12 || 12;
  return `${hour12}:${String(m).padStart(2, "0")} ${period}`;
}

export default function ConnectRequestModal({
  person,
  isFindCare = true,
  searchContext = {},
  onClose,
}) {
  const todayStr = new Date().toISOString().split("T")[0];

  const [bookerName, setBookerName] = useState("");
  const [bookerEmail, setBookerEmail] = useState("");
  const [bookerPhone, setBookerPhone] = useState("");
  const [bookerAddress, setBookerAddress] = useState("");
  const [userType, setUserType] = useState("");

  const [serviceDate, setServiceDate] = useState(todayStr);
  const [serviceTime, setServiceTime] = useState("10:00");
  const [notes, setNotes] = useState("");

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionResult, setSubmissionResult] = useState(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const user = getStoredUser();
    if (user) {
      setBookerName(user.name || "");
      setBookerEmail(user.emailId || user.email || "");
      setBookerPhone(user.phoneNumber || user.phone || "");
      setBookerAddress(user.address || searchContext.locality || "");
      const types = Array.isArray(user.userTypes)
        ? user.userTypes.map((t) => (typeof t === "string" ? t : t.roleName)).join(", ")
        : user.selectedRole || "";
      setUserType(types);
    } else if (searchContext.locality) {
      setBookerAddress(searchContext.locality);
    }
  }, [person, searchContext.locality]);

  if (!person) return null;

  const validate = () => {
    const nextErrors = {};
    if (!serviceDate) nextErrors.serviceDate = "Please select a date.";
    if (!serviceTime) nextErrors.serviceTime = "Please select a time.";
    if (!bookerName.trim()) nextErrors.bookerName = "Your name is required.";
    if (!bookerEmail.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(bookerEmail.trim())) {
      nextErrors.bookerEmail = "Please enter a valid email address.";
    }
    const digits = bookerPhone.replace(/\D/g, "");
    if (digits.length < 10) {
      nextErrors.bookerPhone = "Please enter a valid 10-digit phone number.";
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    const referenceId = "CN-" + Math.floor(100000 + Math.random() * 900000);
    const readableDate = formatReadableDate(serviceDate);
    const readableTime = formatReadableTime(serviceTime);
    const roleLabel = isFindCare ? "Care Nurturer (Service Provider)" : "Care Receiver";

    const selectedSkillsText =
      searchContext.selectedItems && searchContext.selectedItems.length > 0
        ? searchContext.selectedItems.join(", ")
        : person.skills?.slice(0, 4).join(", ") || "General";

    const receiverEmail = isFindCare ? bookerEmail.trim() : (person.email || "");
    const giverEmail = isFindCare ? (person.email || "") : bookerEmail.trim();
    const ccList = [receiverEmail, giverEmail].filter(
      (em) => em && em !== ADMIN_EMAIL
    );
    const uniqueRecipients = Array.from(new Set([ADMIN_EMAIL, ...ccList]));

    const emailSubject = `[CareNearn] Match Request (${referenceId}) — ${bookerName.trim()} → ${person.name}`;

    const emailBody = [
      `New Match Request — ${referenceId}`,
      `==================================================`,
      ``,
      `EMAIL RECIPIENTS:`,
      `• Admin: ${ADMIN_EMAIL}`,
      `• Care Receiver: ${isFindCare ? bookerName.trim() : person.name} (${receiverEmail || "Registered email on file"})`,
      `• Care Giver: ${isFindCare ? person.name : bookerName.trim()} (${giverEmail || "Registered email on file"})`,
      ``,
      `REQUESTED SCHEDULE:`,
      `• Date: ${readableDate} (${serviceDate})`,
      `• Time: ${readableTime} (${serviceTime})`,
      `• Connection Mode: ${searchContext.connectionMode || person.connectionModes?.join(" / ") || "Flexible"}`,
      searchContext.frequency ? `• Frequency: ${searchContext.frequency}` : null,
      `• Requested Activities/Skills: ${selectedSkillsText}`,
      notes.trim() ? `• Additional Notes: ${notes.trim()}` : null,
      ``,
      `INFO OF PERSON REQUESTING (${isFindCare ? "Care Receiver" : "Care Giver"}):`,
      `• Name: ${bookerName.trim()}`,
      `• Email: ${bookerEmail.trim()}`,
      `• Phone: ${bookerPhone.trim()}`,
      `• Address / Locality: ${bookerAddress.trim() || "Not provided"}`,
      userType ? `• Account Role: ${userType}` : null,
      searchContext.supportFor ? `• Support For: ${searchContext.supportFor}` : null,
      searchContext.ageGroup ? `• Age Group: ${searchContext.ageGroup}` : null,
      ``,
      `INFO OF MATCHED PERSON (${roleLabel}):`,
      `• Name: ${person.name}`,
      `• Profile ID: ${person.id}`,
      `• Title: ${person.title}`,
      `• Locality: ${person.locality} (${person.pincode || ""})`,
      `• Email: ${person.email || "On file with Admin"}`,
      `• Phone: ${person.fullPhone || person.maskedPhone}`,
      `• Address: ${person.fullAddress || person.maskedAddress}`,
      `• Skills: ${(person.skills || []).join(", ")}`,
    ]
      .filter((line) => line !== null)
      .join("\n");

    const ccParam = ccList.length > 0 ? `cc=${encodeURIComponent(ccList.join(","))}&` : "";
    const mailtoUrl = `mailto:${ADMIN_EMAIL}?${ccParam}subject=${encodeURIComponent(
      emailSubject
    )}&body=${encodeURIComponent(emailBody)}`;

    const payload = {
      name: bookerName.trim(),
      email: bookerEmail.trim(),
      phone: bookerPhone.trim(),
      address: bookerAddress.trim() || "Not provided",
      subject: emailSubject,
      message: emailBody,
      adminEmail: ADMIN_EMAIL,
      receiverEmail: receiverEmail || undefined,
      giverEmail: giverEmail || undefined,
      recipients: uniqueRecipients,
    };

    // Persist locally for 2-way Bookings & Requests flow
    try {
      const currentUser = getStoredUser();
      const initiatorKey = String(
        currentUser?.id ||
          currentUser?.phoneNumber ||
          currentUser?.email ||
          currentUser?.emailId ||
          bookerEmail.trim() ||
          bookerPhone.trim()
      );
      const existing = JSON.parse(
        localStorage.getItem("carenearn_connect_requests") || "[]"
      );
      existing.unshift({
        referenceId,
        status: "pending",
        initiatorRole: isFindCare ? "Care Receiver" : "Care Giver",
        initiatorKey,
        connectionMode:
          searchContext.connectionMode ||
          person.connectionModes?.join(" / ") ||
          "Flexible",
        frequency: searchContext.frequency || "Scheduled session",
        createdAt: new Date().toISOString(),
        serviceDate,
        serviceTime,
        booker: {
          name: bookerName.trim(),
          email: bookerEmail.trim(),
          phone: bookerPhone.trim(),
          address: bookerAddress.trim(),
        },
        requestedPerson: {
          id: person.id,
          userKey: person.userKey || person.id,
          role: isFindCare ? "Care Giver" : "Care Receiver",
          name: person.name,
          title: person.title,
          locality: person.locality,
          email: person.email || "",
          phone: person.fullPhone || person.maskedPhone,
        },
      });
      localStorage.setItem("carenearn_connect_requests", JSON.stringify(existing));
    } catch {
      // Ignore storage errors
    }

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 6000);

    try {
      const response = await fetch(CONTACT_API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        signal: controller.signal,
      });

      clearTimeout(timeoutId);

      if (!response.ok) {
        throw new Error(`Server responded with ${response.status}`);
      }

      toast.success("Match request emailed to Admin, Care Receiver & Care Giver! ✉️");
      setSubmissionResult({
        status: "sent",
        referenceId,
        readableDate,
        readableTime,
        emailSubject,
        emailBody,
        mailtoUrl,
        receiverEmail,
        giverEmail,
      });
    } catch (err) {
      clearTimeout(timeoutId);
      console.warn("Admin mail API unreachable, showing email app fallback:", err);
      toast.info("Could not reach mail server. Use the email button below to send to Admin, Receiver & Giver.");
      setSubmissionResult({
        status: "fallback",
        referenceId,
        readableDate,
        readableTime,
        emailSubject,
        emailBody,
        mailtoUrl,
        receiverEmail,
        giverEmail,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCopyDetails = () => {
    if (!submissionResult) return;
    navigator.clipboard.writeText(
      `To: ${ADMIN_EMAIL}\nSubject: ${submissionResult.emailSubject}\n\n${submissionResult.emailBody}`
    );
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fadeIn overflow-y-auto">
      <div className="bg-white rounded-[28px] w-full max-w-lg shadow-2xl border border-rose-100 overflow-hidden relative my-auto">
        {/* Header */}
        <div className="bg-[#112540] text-white px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3 min-w-0">
            <img
              src={person.picture}
              alt={person.name}
              className="w-11 h-11 rounded-xl object-cover border border-white/30 shrink-0"
            />
            <div className="min-w-0">
              <p className="text-[11px] uppercase tracking-wider text-rose-300 font-bold">
                Request to Connect
              </p>
              <h3 className="text-sm sm:text-base font-bold truncate">
                {person.name}
              </h3>
              <p className="text-[11px] text-slate-300 truncate">{person.title}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center cursor-pointer shrink-0"
            aria-label="Close modal"
          >
            <FaTimes className="text-xs" />
          </button>
        </div>

        {/* Body */}
        {submissionResult ? (
          <div className="p-6 space-y-4">
            <div className="text-center space-y-2">
              <div
                className={`w-14 h-14 rounded-2xl flex items-center justify-center text-2xl mx-auto ${
                  submissionResult.status === "sent"
                    ? "bg-emerald-50 text-emerald-600 border border-emerald-200"
                    : "bg-amber-50 text-amber-600 border border-amber-200"
                }`}
              >
                {submissionResult.status === "sent" ? (
                  <FaCheckCircle />
                ) : (
                  <FaExclamationTriangle />
                )}
              </div>

              <h4 className="font-serif-display text-xl font-bold text-[#112540]">
                {submissionResult.status === "sent"
                  ? "Match Request Emailed!"
                  : "Send Match Request via Email App"}
              </h4>

              <p className="text-xs text-slate-600 leading-relaxed">
                {submissionResult.status === "sent" ? (
                  <>
                    Your match request has been emailed to{" "}
                    <span className="font-semibold text-[#112540]">Admin</span> (
                    {ADMIN_EMAIL}),{" "}
                    <span className="font-semibold text-[#112540]">
                      Care Receiver
                    </span>
                    {submissionResult.receiverEmail
                      ? ` (${submissionResult.receiverEmail})`
                      : ""}
                    , and{" "}
                    <span className="font-semibold text-[#112540]">
                      Care Giver
                    </span>
                    {submissionResult.giverEmail
                      ? ` (${submissionResult.giverEmail})`
                      : ""}
                    .
                  </>
                ) : (
                  <>
                    The backend mail server is currently unreachable. Click below to
                    send this pre-filled match request to{" "}
                    <span className="font-semibold text-[#112540]">Admin</span>,{" "}
                    <span className="font-semibold text-[#112540]">
                      Care Receiver
                    </span>
                    , and{" "}
                    <span className="font-semibold text-[#112540]">
                      Care Giver
                    </span>
                    .
                  </>
                )}
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-[#FAF7F5] border border-rose-100 space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-500">Reference ID:</span>
                <span className="font-bold text-[#E8436E]">
                  {submissionResult.referenceId}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Requested Date:</span>
                <span className="font-semibold text-[#112540]">
                  {submissionResult.readableDate}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Requested Time:</span>
                <span className="font-semibold text-[#112540]">
                  {submissionResult.readableTime}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Booking By:</span>
                <span className="font-semibold text-[#112540]">{bookerName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Service Provider:</span>
                <span className="font-semibold text-[#112540]">{person.name}</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-2.5">
              {submissionResult.status === "fallback" && (
                <a
                  href={submissionResult.mailtoUrl}
                  className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-full bg-gradient-to-r from-[#E8436E] to-rose-500 hover:from-[#d6335d] hover:to-rose-600 text-white font-bold text-xs shadow-sm cursor-pointer"
                >
                  <FaEnvelope />
                  <span>Open Email App</span>
                </a>
              )}

              <button
                type="button"
                onClick={handleCopyDetails}
                className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-full bg-slate-100 hover:bg-slate-200 text-[#112540] font-bold text-xs cursor-pointer"
              >
                <FaCopy />
                <span>{copied ? "Copied!" : "Copy Request Details"}</span>
              </button>

              <button
                type="button"
                onClick={onClose}
                className="flex-1 inline-flex items-center justify-center py-2.5 px-4 rounded-full bg-[#112540] hover:bg-[#1E3A5F] text-white font-bold text-xs cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-5 sm:p-6 space-y-4 max-h-[80vh] overflow-y-auto">
            {/* Requested Provider Mini Summary */}
            <div className="p-3 rounded-2xl bg-[#fdf2ee]/80 border border-rose-100 flex items-center justify-between gap-3 text-xs">
              <div className="min-w-0">
                <p className="font-bold text-[#112540] truncate">
                  Requesting: {person.name}
                </p>
                <p className="text-slate-600 flex items-center gap-1 truncate mt-0.5">
                  <FaMapMarkerAlt className="text-[#E8436E] text-[10px] shrink-0" />
                  <span>{person.locality}</span>
                </p>
              </div>
              <span className="px-2.5 py-1 rounded-full bg-white border border-rose-200 text-[11px] font-semibold text-[#E8436E] shrink-0">
                {isFindCare ? "Provider" : "Care Receiver"}
              </span>
            </div>

            {/* Date & Time Selection */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-[#112540] mb-1.5 flex items-center gap-1.5">
                  <FaCalendarAlt className="text-[#E8436E]" />
                  <span>Select Date *</span>
                </label>
                <input
                  type="date"
                  min={todayStr}
                  value={serviceDate}
                  onChange={(e) => setServiceDate(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-rose-400"
                />
                {errors.serviceDate && (
                  <p className="text-[11px] text-rose-600 mt-1">{errors.serviceDate}</p>
                )}
              </div>

              <div>
                <label className="block text-xs font-bold text-[#112540] mb-1.5 flex items-center gap-1.5">
                  <FaClock className="text-[#E8436E]" />
                  <span>Select Time *</span>
                </label>
                <input
                  type="time"
                  value={serviceTime}
                  onChange={(e) => setServiceTime(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-rose-400"
                />
                {errors.serviceTime && (
                  <p className="text-[11px] text-rose-600 mt-1">{errors.serviceTime}</p>
                )}
              </div>
            </div>

            {/* Person Booking Info */}
            <div className="pt-1 border-t border-slate-100 space-y-3">
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                Your Details (Person Booking)
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1 flex items-center gap-1.5">
                    <FaUser className="text-slate-400 text-[10px]" />
                    <span>Full Name *</span>
                  </label>
                  <input
                    type="text"
                    value={bookerName}
                    onChange={(e) => setBookerName(e.target.value)}
                    placeholder="Enter your name"
                    className="w-full px-3.5 py-2 text-xs rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-rose-400"
                  />
                  {errors.bookerName && (
                    <p className="text-[11px] text-rose-600 mt-1">{errors.bookerName}</p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1 flex items-center gap-1.5">
                    <FaPhone className="text-slate-400 text-[10px]" />
                    <span>Phone Number *</span>
                  </label>
                  <input
                    type="tel"
                    value={bookerPhone}
                    onChange={(e) => setBookerPhone(e.target.value)}
                    placeholder="10-digit mobile number"
                    className="w-full px-3.5 py-2 text-xs rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-rose-400"
                  />
                  {errors.bookerPhone && (
                    <p className="text-[11px] text-rose-600 mt-1">{errors.bookerPhone}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1 flex items-center gap-1.5">
                    <FaEnvelope className="text-slate-400 text-[10px]" />
                    <span>Email Address *</span>
                  </label>
                  <input
                    type="email"
                    value={bookerEmail}
                    onChange={(e) => setBookerEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full px-3.5 py-2 text-xs rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-rose-400"
                  />
                  {errors.bookerEmail && (
                    <p className="text-[11px] text-rose-600 mt-1">{errors.bookerEmail}</p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1 flex items-center gap-1.5">
                    <FaMapMarkerAlt className="text-slate-400 text-[10px]" />
                    <span>Locality / Address</span>
                  </label>
                  <input
                    type="text"
                    value={bookerAddress}
                    onChange={(e) => setBookerAddress(e.target.value)}
                    placeholder="Your locality or address"
                    className="w-full px-3.5 py-2 text-xs rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-rose-400"
                  />
                </div>
              </div>
            </div>

            {/* Optional Notes */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Additional Notes (optional)
              </label>
              <textarea
                rows={2}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Any specific activity preferences or instructions..."
                className="w-full px-3.5 py-2 text-xs rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-rose-400 resize-none"
              />
            </div>

            <div className="pt-1 flex items-center gap-3">
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2.5 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-5 rounded-full bg-gradient-to-r from-[#E8436E] to-rose-500 hover:from-[#d6335d] hover:to-rose-600 text-white font-bold text-xs sm:text-sm shadow-md shadow-rose-500/20 cursor-pointer disabled:opacity-60"
              >
                <FaPaperPlane className="text-xs" />
                <span>
                  {isSubmitting ? "Sending Request to Admin..." : "Send Request to Admin"}
                </span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
