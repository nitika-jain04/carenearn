// ─── Registered Care Nurturers (Care Givers Directory) ───────────────────────
export const mockNurturers = [
  {
    id: "nurturer-1",
    name: "Aarav Patel",
    title: "Computer Science Graduate & Robotics Builder",
    rating: 4.9,
    reviewsCount: 38,
    picture: "/admin1.jpg",
    locality: "Indiranagar, Bengaluru",
    pincode: "560038",
    distance: "1.8 km away",
    connectionModes: ["In person", "Online"],
    targetGroups: ["Child", "Adult", "Family"],
    ageGroups: ["5–12 years", "13–18 years", "19–59 years"],
    skills: [
      "Create computer games",
      "LEGO and construction",
      "Build and invent things",
      "Create apps",
      "Make projects — e.g. create your own vacuum cleaner",
      "Science projects",
    ],
    bio: "Passionate about empowering young minds to build and code. Specializes in LEGO robotics, game creation with Scratch/Python, and building real hardware inventions.",
    maskedPhone: "+91 98•••• ••32",
    maskedAddress: "Flat 304, ••••••• Enclave, 12th Main, Indiranagar",
    fullPhone: "+91 98452 83932",
    fullAddress: "Flat 304, Shanti Enclave, 12th Main, Indiranagar, Bengaluru 560038",
  },
  {
    id: "nurturer-2",
    name: "Dr. Meenakshi Sundaram",
    title: "Retired Professor & Literature Mentor",
    rating: 5.0,
    reviewsCount: 52,
    picture: "/find_opp/08_grandmother_reading.avif",
    locality: "Jayanagar, Bengaluru",
    pincode: "560011",
    distance: "3.2 km away",
    connectionModes: ["In person", "Online"],
    targetGroups: ["Senior", "Child", "Adult"],
    ageGroups: ["5–12 years", "13–18 years", "60+ years"],
    skills: [
      "Reading aloud to children or seniors",
      "Reading books",
      "Book clubs",
      "Creative writing",
      "Indoor games — chess, Ludo, snakes and ladders",
      "Writing and publishing stories",
    ],
    bio: "Over 30 years teaching literature and creative writing. Loves reading aloud, discussing timeless stories, hosting warm book sessions, and playing chess with seniors and youngsters.",
    maskedPhone: "+91 94•••• ••78",
    maskedAddress: "Villa ••, 7th Block, Jayanagar",
    fullPhone: "+91 94481 92878",
    fullAddress: "Villa 22, 4th Cross, 7th Block, Jayanagar, Bengaluru 560011",
  },
  {
    id: "nurturer-3",
    name: "Vikramaditya Sengupta",
    title: "FIDE Rated Chess Coach & Logic Puzzle Master",
    rating: 4.9,
    reviewsCount: 44,
    picture: "/admin3.webp",
    locality: "Koramangala, Bengaluru",
    pincode: "560034",
    distance: "2.4 km away",
    connectionModes: ["In person", "Online"],
    targetGroups: ["Child", "Senior", "Adult", "Family"],
    ageGroups: ["5–12 years", "13–18 years", "60+ years"],
    skills: [
      "Indoor games — chess, Ludo, snakes and ladders",
      "Mathematical and logic puzzles",
      "Jigsaw puzzles — regular and 3D",
      "Card games",
      "Hands-on problem-solving and innovation",
    ],
    bio: "State-level chess coach and puzzle lover. Engages children in strategic thinking and keeps senior minds active and sharp with delightful brain-teasers and board games.",
    maskedPhone: "+91 99•••• ••14",
    maskedAddress: "No. ••, 1st Block, Near Wipro Park, Koramangala",
    fullPhone: "+91 99003 44814",
    fullAddress: "No. 45, 1st Block, Near Wipro Park, Koramangala, Bengaluru 560034",
  },
  {
    id: "nurturer-4",
    name: "Ananya Deshmukh",
    title: "Fine Arts Practitioner & Clay Sculptor",
    rating: 4.8,
    reviewsCount: 29,
    picture: "/admin2.jpg",
    locality: "HSR Layout, Bengaluru",
    pincode: "560102",
    distance: "4.1 km away",
    connectionModes: ["In person", "Online"],
    targetGroups: ["Child", "Adult", "Family"],
    ageGroups: ["5–12 years", "13–18 years", "19–59 years", "Mixed ages"],
    skills: [
      "Painting and drawing",
      "Creative arts and crafts",
      "Creative expression in any field",
      "Theatre and drama",
      "Dance",
    ],
    bio: "Passionate artist offering fun, therapeutic sessions in watercolor, sketching, DIY crafts, and stage expression. Loves bringing colors to people of all age groups.",
    maskedPhone: "+91 97•••• ••60",
    maskedAddress: "Apartment •••, Sector 2, HSR Layout",
    fullPhone: "+91 97412 88160",
    fullAddress: "Apartment 102, Sector 2, 19th Main, HSR Layout, Bengaluru 560102",
  },
  {
    id: "nurturer-5",
    name: "Col. Rajeshwar Verma (Retd.)",
    title: "Science Tinkerer & Nature Discovery Guide",
    rating: 5.0,
    reviewsCount: 61,
    picture: "/find_opp/01_senior_conversation.avif",
    locality: "Whitefield, Bengaluru",
    pincode: "560066",
    distance: "5.5 km away",
    connectionModes: ["In person"],
    targetGroups: ["Child", "Senior", "Family"],
    ageGroups: ["5–12 years", "13–18 years", "60+ years"],
    skills: [
      "Discover and learn",
      "Conduct experiments",
      "Explore nature and the world",
      "Science projects",
      "Make projects — e.g. create your own vacuum cleaner",
      "Hands-on problem-solving and innovation",
      "Explore electronic items",
    ],
    bio: "Ex-Army engineer with an infectious passion for science projects, bird watching, and building working mechanical gadgets like DIY vacuum cleaners, periscopes, and electric circuits.",
    maskedPhone: "+91 96•••• ••49",
    maskedAddress: "Bungalow ••, Palm Meadows, Whitefield",
    fullPhone: "+91 96110 55849",
    fullAddress: "Bungalow 18, Palm Meadows, Ramagondanahalli, Whitefield, Bengaluru 560066",
  },
  {
    id: "nurturer-6",
    name: "Kavita & Suresh Nair",
    title: "Culinary Enthusiasts & Community Storytellers",
    rating: 4.9,
    reviewsCount: 33,
    picture: "/find_opp/12_elderly_couple_walk_2.avif",
    locality: "Malleshwaram, Bengaluru",
    pincode: "560003",
    distance: "3.9 km away",
    connectionModes: ["In person"],
    targetGroups: ["Senior", "Family", "Child"],
    ageGroups: ["5–12 years", "60+ years", "Mixed ages"],
    skills: [
      "Food and cooking activities",
      "Reading aloud to children or seniors",
      "Card games",
      "Outdoor sports — badminton, tennis, swimming",
      "Writing and publishing stories",
    ],
    bio: "Active senior couple who enjoy cooking regional delicacies with families, sharing heartwarming folklore, tending home gardens, and taking walks with fellow elders.",
    maskedPhone: "+91 94•••• ••90",
    maskedAddress: "#••, Margosa Road, Malleshwaram",
    fullPhone: "+91 94480 77190",
    fullAddress: "#112, 8th Cross, Margosa Road, Malleshwaram, Bengaluru 560003",
  },
];

// ─── Care Receivers / Opportunity Requests Directory ─────────────────────────
export const mockCareReceivers = [
  {
    id: "receiver-1",
    name: "Rohan & Priya Kapoor",
    title: "Parents looking for weekend LEGO & Chess mentor for 9-year-old",
    rating: 4.9,
    reviewsCount: 14,
    picture: "/acti1.jpg",
    locality: "Indiranagar, Bengaluru",
    pincode: "560038",
    distance: "1.4 km away",
    connectionModes: ["In person", "Online"],
    targetGroups: ["Children", "Families / mixed age groups"],
    engagementType: "Regular engagement",
    preferredDays: "Weekends",
    timeContribution: "2–4 hours per week",
    paymentType: "Paid opportunities",
    compensationNote: "₹500 / session",
    skills: [
      "LEGO",
      "Chess",
      "Build working models",
      "Science experiments",
      "Mathematical and logic puzzles",
    ],
    bio: "Our 9-year-old son loves building LEGO machines, playing chess, and asking how things work. Looking for a warm, patient Nurturer for weekend hands-on sessions.",
    maskedPhone: "+91 98•••• ••11",
    maskedAddress: "Apt •••, 100 Feet Road, Indiranagar",
    fullPhone: "+91 98450 11211",
    fullAddress: "Apt 4B, Palm Grove, 100 Feet Road, Indiranagar, Bengaluru 560038",
  },
  {
    id: "receiver-2",
    name: "Mr. Subramanian Iyer",
    title: "Senior seeking reading aloud, chess & morning walk companion",
    rating: 5.0,
    reviewsCount: 21,
    picture: "/find_opp/01_senior_conversation.avif",
    locality: "Jayanagar, Bengaluru",
    pincode: "560011",
    distance: "2.7 km away",
    connectionModes: ["In person"],
    targetGroups: ["Seniors"],
    engagementType: "Regular engagement",
    preferredDays: "Weekdays",
    timeContribution: "4–8 hours per week",
    paymentType: "Paid opportunities",
    compensationNote: "₹400 / visit",
    skills: [
      "Reading to seniors",
      "Chess",
      "Card games",
      "Book clubs",
      "Storytelling",
    ],
    bio: "Retired bank manager (74) who enjoys classic literature, chess, and lively conversations over filter coffee. Looking for a friendly companion 3 mornings a week.",
    maskedPhone: "+91 94•••• ••25",
    maskedAddress: "House ••, 4th Block, Jayanagar",
    fullPhone: "+91 94482 33025",
    fullAddress: "House 19, 11th Main, 4th Block, Jayanagar, Bengaluru 560011",
  },
  {
    id: "receiver-3",
    name: "Aadhya Sharma",
    title: "Teenager eager to learn App & Game Development",
    rating: 4.8,
    reviewsCount: 9,
    picture: "/find_opp/07_learning_together.avif",
    locality: "Koramangala, Bengaluru",
    pincode: "560034",
    distance: "Online / 2.1 km",
    connectionModes: ["Online", "In person"],
    targetGroups: ["Teenagers", "Children"],
    engagementType: "Regular engagement",
    preferredDays: "Weekends",
    timeContribution: "2–4 hours per week",
    paymentType: "Paid opportunities",
    compensationNote: "₹600 / session",
    skills: [
      "Computer games development",
      "App development",
      "Electronics",
      "Problem-solving and innovation",
      "Hands-on projects",
    ],
    bio: "Class 9 student excited to build her first mobile app and 2D game. Looking for a mentor who can guide project-based learning on weekends.",
    maskedPhone: "+91 99•••• ••82",
    maskedAddress: "Block •, 6th Block, Koramangala",
    fullPhone: "+91 99001 77482",
    fullAddress: "Block C-204, 6th Block, Koramangala, Bengaluru 560034",
  },
  {
    id: "receiver-4",
    name: "Sneha & Community Kids Club",
    title: "Neighborhood Art, Storytelling & Craft Circle",
    rating: 4.9,
    reviewsCount: 27,
    picture: "/find_opp/02_art_painting.avif",
    locality: "HSR Layout, Bengaluru",
    pincode: "560102",
    distance: "3.5 km away",
    connectionModes: ["In person"],
    targetGroups: ["Children", "Families / mixed age groups"],
    engagementType: "Occasional / flexible",
    preferredDays: "Weekends",
    timeContribution: "Under 2 hours per week",
    paymentType: "Volunteer opportunities",
    compensationNote: "Community Volunteer",
    skills: [
      "Painting and drawing",
      "Arts and crafts",
      "Reading to children",
      "Storytelling",
      "Music",
      "Dance",
      "Theatre",
    ],
    bio: "A joyful Saturday morning circle of 6 neighborhood children who love painting, origami, music, and storytime. Volunteers and hobbyists warmly welcome!",
    maskedPhone: "+91 97•••• ••54",
    maskedAddress: "Parkview •••, Sector 1, HSR Layout",
    fullPhone: "+91 97410 22954",
    fullAddress: "Parkview 12, Sector 1, 27th Main, HSR Layout, Bengaluru 560102",
  },
  {
    id: "receiver-5",
    name: "Arjun Menon",
    title: "Looking for a Badminton & Outdoor Games partner",
    rating: 4.9,
    reviewsCount: 16,
    picture: "/find_opp/06_friends_conversation.avif",
    locality: "Whitefield, Bengaluru",
    pincode: "560066",
    distance: "4.0 km away",
    connectionModes: ["In person"],
    targetGroups: ["Adults", "Teenagers"],
    engagementType: "Regular engagement",
    preferredDays: "Flexible",
    timeContribution: "2–4 hours per week",
    paymentType: "Volunteer opportunities",
    compensationNote: "Shared Hobby / Free",
    skills: [
      "Badminton",
      "Tennis",
      "Outdoor games",
      "Swimming",
      "Nature exploration",
    ],
    bio: "Working professional looking for a regular badminton partner on weekday evenings or weekend mornings near Whitefield.",
    maskedPhone: "+91 98•••• ••67",
    maskedAddress: "Tower •, Prestige Shantiniketan, Whitefield",
    fullPhone: "+91 98804 55367",
    fullAddress: "Tower 4, Prestige Shantiniketan, Whitefield, Bengaluru 560066",
  },
  {
    id: "receiver-6",
    name: "Nandini & Family",
    title: "Intergenerational Cooking, Gardening & Puzzle Evenings",
    rating: 5.0,
    reviewsCount: 19,
    picture: "/find_opp/09_grandparent_child_gardening.avif",
    locality: "Malleshwaram, Bengaluru",
    pincode: "560003",
    distance: "3.1 km away",
    connectionModes: ["In person", "Online"],
    targetGroups: ["Families / mixed age groups", "Seniors", "Children"],
    engagementType: "Occasional / flexible",
    preferredDays: "Flexible",
    timeContribution: "2–4 hours per week",
    paymentType: "Open to both",
    compensationNote: "Paid or Volunteer",
    skills: [
      "Cooking and food",
      "Jigsaw puzzles",
      "3D puzzles",
      "Ludo and other indoor games",
      "Nature exploration",
      "Creative writing",
      "Writing and publishing",
    ],
    bio: "Three-generation household looking to host creative cooking, jigsaw puzzle, and nature/gardening sessions together.",
    maskedPhone: "+91 94•••• ••43",
    maskedAddress: "#••, 11th Cross, Malleshwaram",
    fullPhone: "+91 94489 10243",
    fullAddress: "#84, 11th Cross, Sampige Road, Malleshwaram, Bengaluru 560003",
  },
];

// ─── Saved Care Givers (Registered Users from Find Opportunity) ─────────────
const TARGET_GROUP_MAP = {
  Children: "Child",
  Teenagers: "Child",
  Adults: "Adult",
  Seniors: "Senior",
  Everyone: "Family",
  "Families / mixed age groups": "Family",
};

const ACTIVITY_TO_FIND_CARE_MAP = {
  Badminton: ["Outdoor sports — badminton, tennis, swimming"],
  Tennis: ["Outdoor sports — badminton, tennis, swimming"],
  Swimming: ["Outdoor sports — badminton, tennis, swimming"],
  "Outdoor games": ["Outdoor sports — badminton, tennis, swimming"],
  Chess: ["Indoor games — chess, Ludo, snakes and ladders"],
  "Ludo and other indoor games": ["Indoor games — chess, Ludo, snakes and ladders"],
  "Jigsaw puzzles": ["Jigsaw puzzles — regular and 3D"],
  "3D puzzles": ["Jigsaw puzzles — regular and 3D"],
  "Mathematical and logic puzzles": ["Mathematical and logic puzzles"],
  "Card games": ["Card games"],
  Music: ["Music"],
  Dance: ["Dance"],
  Theatre: ["Theatre and drama"],
  "Painting and drawing": ["Painting and drawing"],
  "Arts and crafts": ["Creative arts and crafts"],
  "Creative writing": ["Creative writing"],
  "Creative activities in any field": ["Creative expression in any field"],
  "Computer games development": ["Create computer games"],
  "App development": ["Create apps"],
  LEGO: ["LEGO and construction"],
  Electronics: ["Explore electronic items"],
  "DIY projects and inventions": [
    "Build and invent things",
    "Make projects — e.g. create your own vacuum cleaner",
  ],
  "Cooking and food": ["Food and cooking activities"],
  "Reading to children": ["Reading aloud to children or seniors", "Reading books"],
  "Reading to seniors": ["Reading aloud to children or seniors", "Reading books"],
  "Book clubs": ["Book clubs"],
  Storytelling: ["Reading books", "Writing and publishing stories"],
  "Writing and publishing": ["Writing and publishing stories"],
  "Science experiments": ["Conduct experiments", "Science projects"],
  "Nature exploration": ["Explore nature and the world"],
  "Discover and learn": ["Discover and learn"],
  "Hands-on projects": ["Make projects — e.g. create your own vacuum cleaner"],
  "Build working models": [
    "Build and invent things",
    "Make projects — e.g. create your own vacuum cleaner",
  ],
  "Problem-solving and innovation": ["Hands-on problem-solving and innovation"],
  "Other interests or talents": ["Something else you would like to explore"],
};

const maskPhone = (phone) => {
  const digits = String(phone || "").trim();
  if (digits.length < 4) return "Protected";
  return `+91 ${digits.slice(0, 2)}•••• ••${digits.slice(-2)}`;
};

const maskAddress = (address, city) => {
  if (city) return `••••, ${city}`;
  if (address) return "••••••, Protected Locality";
  return "Protected Address";
};

export function buildNurturerFromOpportunityForm(user, opportunityForm) {
  if (!user || !opportunityForm) return null;

  const userKey = String(
    user.id || user.phoneNumber || user.email || user.emailId || "member"
  );

  const targetGroups = Array.from(
    new Set(
      (opportunityForm.connectWith || [])
        .map((g) => TARGET_GROUP_MAP[g] || g)
        .filter(Boolean)
    )
  );

  const mode = opportunityForm.participationMode;
  const connectionModes =
    mode === "Both" || !mode ? ["In person", "Online"] : [mode];

  const skillSet = new Set();
  (opportunityForm.selectedInterests || []).forEach((interest) => {
    skillSet.add(interest);
    const mapped = ACTIVITY_TO_FIND_CARE_MAP[interest] || [];
    mapped.forEach((m) => skillSet.add(m));
  });
  if (opportunityForm.customOtherInterest?.trim()) {
    skillSet.add(opportunityForm.customOtherInterest.trim());
  }

  const city = user.city || "";
  const address = user.address || "";
  const pincode = user.pincode || "";
  const locality = [address, city].filter(Boolean).join(", ") || "India";
  const fullPhone = user.phoneNumber ? `+91 ${user.phoneNumber}` : "Not provided";
  const fullAddress =
    [address, city, pincode].filter(Boolean).join(", ") || "Not provided";

  const bioParts = [];
  if (opportunityForm.experienceDetails?.trim()) {
    bioParts.push(opportunityForm.experienceDetails.trim());
  }
  if (opportunityForm.selectedContributions?.length > 0) {
    bioParts.push(
      `Ways to contribute: ${opportunityForm.selectedContributions.join(", ")}.`
    );
  }
  if (opportunityForm.timeContribution) {
    bioParts.push(
      `Available ${opportunityForm.timeContribution} (${opportunityForm.preferredDays || "Flexible"}).`
    );
  }

  return {
    id: `saved-caregiver-${userKey}`,
    userKey,
    isRegisteredMember: true,
    name: user.name || "CareNearn Nurturer",
    title: user.profession || "Registered Care Giver",
    rating: 5.0,
    reviewsCount: 1,
    picture: user.picture || "/default-profile.svg",
    locality,
    pincode,
    distance: "Registered Member",
    connectionModes,
    targetGroups: targetGroups.length > 0 ? targetGroups : ["Family"],
    ageGroups: ["All ages"],
    skills: Array.from(skillSet),
    bio:
      bioParts.join(" ") ||
      "Registered CareNearn Care Giver ready to share skills, time, and meaningful engagement.",
    compensationNote: opportunityForm.paymentPreference || "Open to both",
    maskedPhone: maskPhone(user.phoneNumber),
    maskedAddress: maskAddress(address, city),
    fullPhone,
    fullAddress,
    email: user.emailId || user.email || "",
    updatedAt: opportunityForm.updatedAt || new Date().toISOString(),
  };
}

export function saveCareGiverToDirectory(user, opportunityForm) {
  const entry = buildNurturerFromOpportunityForm(user, opportunityForm);
  if (!entry) return;
  try {
    const existing = JSON.parse(localStorage.getItem("savedCareGivers") || "[]");
    const filtered = existing.filter((item) => item.id !== entry.id);
    localStorage.setItem(
      "savedCareGivers",
      JSON.stringify([entry, ...filtered])
    );
  } catch {
    // Ignore storage errors
  }
}

export function getAllNurturers() {
  const savedMap = new Map();
  try {
    const saved = JSON.parse(localStorage.getItem("savedCareGivers") || "[]");
    saved.forEach((entry) => {
      if (entry?.id) savedMap.set(entry.id, entry);
    });

    const registeredUsers = JSON.parse(
      localStorage.getItem("registeredUsers") || "[]"
    );
    registeredUsers.forEach((u) => {
      if (u?.opportunityForm) {
        const entry = buildNurturerFromOpportunityForm(u, u.opportunityForm);
        if (entry && !savedMap.has(entry.id)) {
          savedMap.set(entry.id, entry);
        }
      }
    });
  } catch {
    // Ignore storage errors
  }
  return [...Array.from(savedMap.values()), ...mockNurturers];
}

// ─── Care Receivers Directory Persistence ────────────────────────────────────
const RECEIVER_TARGET_MAP = {
  Child: "Children",
  Senior: "Seniors",
  Children: "Children",
  Seniors: "Seniors",
  Family: "Families / mixed age groups",
};

export function buildCareReceiverFromSearch(user, careRequest) {
  if (!user || !careRequest) return null;

  const userKey = String(
    user.id || user.phoneNumber || user.email || user.emailId || "member"
  );
  const targetGroup =
    RECEIVER_TARGET_MAP[careRequest.supportFor] ||
    careRequest.supportFor ||
    "Children";

  const mode = careRequest.connectionMode;
  const connectionModes =
    !mode || mode === "Either — online or in person"
      ? ["In person", "Online"]
      : [mode];

  const city = user.city || "";
  const address = user.address || careRequest.locality || "";
  const pincode = user.pincode || "";
  const locality = [address, city].filter(Boolean).join(", ") || "India";

  return {
    id: `saved-carereceiver-${userKey}`,
    userKey,
    isRegisteredMember: true,
    name: user.name || "CareNearn Member",
    title: `Care Receiver looking for ${targetGroup} support`,
    rating: 5.0,
    reviewsCount: 1,
    picture: user.picture || "/default-profile.svg",
    locality,
    pincode,
    distance: "Registered Member",
    connectionModes,
    targetGroups: [targetGroup],
    engagementType: careRequest.frequency || "Flexible",
    preferredDays: "Flexible",
    timeContribution: "Flexible",
    paymentType: "Open to both",
    compensationNote: "Discuss on connect",
    skills: careRequest.selectedActivities || [],
    bio:
      careRequest.customExplorationText?.trim() ||
      `Looking for a Care Giver for ${targetGroup} (${careRequest.ageGroup || "All ages"}).`,
    email: user.emailId || user.email || "",
    maskedPhone: maskPhone(user.phoneNumber),
    maskedAddress: maskAddress(address, city),
    fullPhone: user.phoneNumber ? `+91 ${user.phoneNumber}` : "Not provided",
    fullAddress:
      [address, city, pincode].filter(Boolean).join(", ") || "Not provided",
    updatedAt: new Date().toISOString(),
  };
}

export function saveCareReceiverToDirectory(user, careRequest) {
  const entry = buildCareReceiverFromSearch(user, careRequest);
  if (!entry) return;
  try {
    const existing = JSON.parse(
      localStorage.getItem("savedCareReceivers") || "[]"
    );
    const filtered = existing.filter((item) => item.id !== entry.id);
    localStorage.setItem(
      "savedCareReceivers",
      JSON.stringify([entry, ...filtered])
    );
  } catch {
    // Ignore storage errors
  }
}

export function getAllCareReceivers() {
  const savedMap = new Map();
  try {
    const saved = JSON.parse(
      localStorage.getItem("savedCareReceivers") || "[]"
    );
    saved.forEach((entry) => {
      if (entry?.id) savedMap.set(entry.id, entry);
    });
  } catch {
    // Ignore storage errors
  }
  return [...Array.from(savedMap.values()), ...mockCareReceivers];
}

// ─── Saved Care Giver Search Preferences (when no relevant Care Receivers) ───
function getCareGiverSearchKey(user) {
  if (!user) return "guest";
  return (
    String(
      user.id || user.phoneNumber || user.email || user.emailId || user.name || ""
    ).trim() || "guest"
  );
}

export function saveCareGiverSearchPreferences(user, searchData) {
  try {
    const key = `careGiverLastCareReceiverSearch_${getCareGiverSearchKey(user)}`;
    const payload = {
      ...searchData,
      savedAt: new Date().toISOString(),
    };
    localStorage.setItem(key, JSON.stringify(payload));
    return payload;
  } catch {
    return null;
  }
}

export function loadCareGiverSearchPreferences(user) {
  try {
    const key = `careGiverLastCareReceiverSearch_${getCareGiverSearchKey(user)}`;
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

// ─── Saved Care Receiver Search Preferences (when Find Care returns 0 results) ─
export function saveCareReceiverSearchPreferences(user, searchData) {
  try {
    const key = `careReceiverLastCareGiverSearch_${getCareGiverSearchKey(user)}`;
    const payload = {
      ...searchData,
      savedAt: new Date().toISOString(),
    };
    localStorage.setItem(key, JSON.stringify(payload));
    return payload;
  } catch {
    return null;
  }
}

export function loadCareReceiverSearchPreferences(user) {
  try {
    const key = `careReceiverLastCareGiverSearch_${getCareGiverSearchKey(user)}`;
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function findMatchesForSavedCareReceiverSearch(savedSearch) {
  if (!savedSearch) return [];
  const supportFor = savedSearch.supportFor || "";
  const connectionMode =
    savedSearch.connectionMode || "Either — online or in person";
  const locality = (savedSearch.locality || "").trim().toLowerCase();
  const selectedItems = savedSearch.selectedActivities || [];

  return getAllNurturers().filter((person) => {
    const matchesTarget =
      !supportFor ||
      person.targetGroups.includes(supportFor) ||
      person.targetGroups.includes("Family");
    const matchesMode =
      connectionMode === "Either — online or in person" ||
      person.connectionModes.includes(connectionMode);
    const matchesLocality =
      !locality ||
      person.locality.toLowerCase().includes(locality) ||
      (person.pincode && person.pincode.includes(locality));
    const hasMatchingSkill =
      selectedItems.length === 0 ||
      person.skills.some((skill) => selectedItems.includes(skill));

    return matchesTarget && matchesMode && matchesLocality && hasMatchingSkill;
  });
}

export function findMatchesForSavedCareGiverSearch(savedSearch) {
  if (!savedSearch) return [];
  const connectWith = savedSearch.connectWith || [];
  const mode = savedSearch.participationMode;
  const connectionMode =
    !mode || mode === "Both" ? "Either — online or in person" : mode;
  const paymentPreference = savedSearch.paymentPreference || "Open to both";
  const selectedItems = savedSearch.selectedInterests || [];

  return getAllCareReceivers().filter((person) => {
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

    return (
      matchesTarget && matchesMode && matchesPayment && hasMatchingInterest
    );
  });
}
