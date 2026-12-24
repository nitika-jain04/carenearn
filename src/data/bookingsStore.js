const REQUESTS_KEY = "carenearn_connect_requests";
const BOOKINGS_KEY = "carenearn_bookings";

const INITIAL_CONFIRMED_BOOKINGS = [
  {
    id: "BK-401920",
    personName: "Sunita Verma",
    personTitle: "Senior Care & Companionship Nurturer",
    locality: "Indiranagar, Bengaluru",
    serviceDate: "2026-12-26",
    serviceTime: "10:00",
    frequency: "Twice a week",
    connectionMode: "In person",
    status: "confirmed",
    createdAt: "2026-12-20T09:30:00.000Z",
  },
];

export function getUserIdentityTokens(user) {
  if (!user) return [];
  const raw = [
    user.id,
    user.userKey,
    user.phoneNumber,
    user.phone,
    user.email,
    user.emailId,
    user.name,
  ];
  return Array.from(
    new Set(
      raw
        .map((v) => String(v || "").trim().toLowerCase())
        .filter(Boolean)
    )
  );
}

export function loadPendingRequests() {
  try {
    const raw = JSON.parse(localStorage.getItem(REQUESTS_KEY) || "[]");
    if (!Array.isArray(raw)) return [];
    return raw.map((item) => ({
      ...item,
      status: item.status || "pending",
    }));
  } catch {
    return [];
  }
}

export function isIncomingRequestForUser(req, user) {
  if (!req || !user) return false;
  const tokens = getUserIdentityTokens(user);
  if (tokens.length === 0) return false;

  const targetTokens = [
    req.requestedPerson?.userKey,
    req.requestedPerson?.id,
    req.requestedPerson?.email,
    req.requestedPerson?.phone,
    req.requestedPerson?.name,
  ]
    .map((v) => String(v || "").trim().toLowerCase())
    .filter(Boolean);

  return targetTokens.some((t) => tokens.includes(t));
}

export function isOutgoingRequestForUser(req, user) {
  if (!req) return false;
  if (!user) return true;
  if (!req.initiatorKey && !req.booker) return true;

  const tokens = getUserIdentityTokens(user);
  const senderTokens = [
    req.initiatorKey,
    req.booker?.email,
    req.booker?.phone,
    req.booker?.name,
  ]
    .map((v) => String(v || "").trim().toLowerCase())
    .filter(Boolean);

  return senderTokens.some((t) => tokens.includes(t));
}

export function cancelBookingRequest(referenceId) {
  const list = loadPendingRequests();
  const next = list.map((item) =>
    item.referenceId === referenceId
      ? { ...item, status: "cancelled", cancelledAt: new Date().toISOString() }
      : item
  );
  try {
    localStorage.setItem(REQUESTS_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage errors
  }
  return next;
}

export function declineBookingRequest(referenceId) {
  const list = loadPendingRequests();
  const next = list.map((item) =>
    item.referenceId === referenceId
      ? { ...item, status: "declined", declinedAt: new Date().toISOString() }
      : item
  );
  try {
    localStorage.setItem(REQUESTS_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage errors
  }
  return next;
}

export function loadBookings() {
  try {
    const raw = localStorage.getItem(BOOKINGS_KEY);
    if (!raw) {
      localStorage.setItem(
        BOOKINGS_KEY,
        JSON.stringify(INITIAL_CONFIRMED_BOOKINGS)
      );
      return INITIAL_CONFIRMED_BOOKINGS;
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : INITIAL_CONFIRMED_BOOKINGS;
  } catch {
    return INITIAL_CONFIRMED_BOOKINGS;
  }
}

export function acceptBookingRequest(referenceId) {
  const requests = loadPendingRequests();
  const target = requests.find((r) => r.referenceId === referenceId);
  const nextRequests = requests.map((item) =>
    item.referenceId === referenceId
      ? { ...item, status: "accepted", acceptedAt: new Date().toISOString() }
      : item
  );
  try {
    localStorage.setItem(REQUESTS_KEY, JSON.stringify(nextRequests));
  } catch {
    // Ignore storage errors
  }

  let nextBookings = loadBookings();
  if (target) {
    const alreadyExists = nextBookings.some(
      (b) => b.referenceId === referenceId
    );
    if (!alreadyExists) {
      const newBooking = {
        id: `BK-${referenceId.replace(/^CN-/, "")}`,
        referenceId,
        personName: target.booker?.name || "CareNearn Member",
        personTitle: `${target.initiatorRole || "Member"} · Connected with ${
          target.requestedPerson?.name || "Partner"
        }`,
        recipientName: target.requestedPerson?.name || "",
        locality:
          target.booker?.address ||
          target.requestedPerson?.locality ||
          "Local / Online",
        serviceDate: target.serviceDate,
        serviceTime: target.serviceTime,
        frequency: target.frequency || "Scheduled session",
        connectionMode: target.connectionMode || "Flexible",
        initiator: {
          key: target.initiatorKey || "",
          name: target.booker?.name || "",
          email: target.booker?.email || "",
          phone: target.booker?.phone || "",
          role: target.initiatorRole || "",
        },
        recipient: {
          key: target.requestedPerson?.userKey || target.requestedPerson?.id || "",
          name: target.requestedPerson?.name || "",
          email: target.requestedPerson?.email || "",
          phone: target.requestedPerson?.phone || "",
          role: target.requestedPerson?.role || "",
        },
        status: "confirmed",
        createdAt: new Date().toISOString(),
      };
      nextBookings = [newBooking, ...nextBookings];
      try {
        localStorage.setItem(BOOKINGS_KEY, JSON.stringify(nextBookings));
      } catch {
        // Ignore storage errors
      }
    }
  }

  return { requests: nextRequests, bookings: nextBookings };
}

export function isBookingForUser(booking, user) {
  if (!booking) return false;
  if (!user || (!booking.initiator && !booking.recipient)) return true;

  const tokens = getUserIdentityTokens(user);
  const participantTokens = [
    booking.initiator?.key,
    booking.initiator?.email,
    booking.initiator?.phone,
    booking.initiator?.name,
    booking.recipient?.key,
    booking.recipient?.email,
    booking.recipient?.phone,
    booking.recipient?.name,
  ]
    .map((v) => String(v || "").trim().toLowerCase())
    .filter(Boolean);

  return participantTokens.some((t) => tokens.includes(t));
}

export function cancelConfirmedBooking(bookingId) {
  const list = loadBookings();
  const next = list.map((item) =>
    item.id === bookingId
      ? { ...item, status: "cancelled", cancelledAt: new Date().toISOString() }
      : item
  );
  try {
    localStorage.setItem(BOOKINGS_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage errors
  }
  return next;
}
