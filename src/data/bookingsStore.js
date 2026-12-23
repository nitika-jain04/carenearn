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
