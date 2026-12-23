const STORAGE_KEY = "careNearnCommunityGroups_v1";
export const MIN_MEMBERS_FOR_PHONE_UNLOCK = 5;

const INITIAL_COMMUNITY_GROUPS = [
  {
    id: "grp-1",
    name: "Jayanagar Morning Walk & Chai",
    category: "wellness",
    categoryLabel: "Wellness & Recreation",
    description:
      "A friendly morning walking circle around Lalbagh followed by light stretching and tea.",
    locality: "Jayanagar, Bengaluru",
    mode: "In person",
    createdAt: "2026-11-10T07:00:00.000Z",
    members: [
      { key: "seed-1", lastName: "Sundaram", phoneNumber: "+91 94481 92878" },
      { key: "seed-2", lastName: "Rao", phoneNumber: "+91 98450 11223" },
      { key: "seed-3", lastName: "Kulkarni", phoneNumber: "+91 99001 33445" },
      { key: "seed-4", lastName: "Menon", phoneNumber: "+91 97402 55667" },
      { key: "seed-5", lastName: "Desai", phoneNumber: "+91 96112 77889" },
    ],
  },
  {
    id: "grp-2",
    name: "Sunday Story & Book Club",
    category: "reading",
    categoryLabel: "Book Reading Clubs",
    description:
      "Weekly fiction and biography discussions open to seniors, young adults, and avid readers.",
    locality: "Online",
    mode: "Online",
    createdAt: "2026-11-14T10:30:00.000Z",
    members: [
      { key: "seed-6", lastName: "Sengupta", phoneNumber: "+91 99003 44814" },
      { key: "seed-7", lastName: "Nair", phoneNumber: "+91 94480 77190" },
      { key: "seed-8", lastName: "Iyer", phoneNumber: "+91 98860 22334" },
    ],
  },
  {
    id: "grp-3",
    name: "Home Bakers & Culinary Exchange",
    category: "skills",
    categoryLabel: "Skill Sharing",
    description:
      "Share regional recipes, baking tips, and weekend cooking sessions with neighbors.",
    locality: "Malleshwaram, Bengaluru",
    mode: "In person",
    createdAt: "2026-11-18T14:00:00.000Z",
    members: [
      { key: "seed-9", lastName: "Nair", phoneNumber: "+91 94480 77190" },
      { key: "seed-10", lastName: "Deshmukh", phoneNumber: "+91 97412 88160" },
      { key: "seed-11", lastName: "Sharma", phoneNumber: "+91 98452 66778" },
      { key: "seed-12", lastName: "Patel", phoneNumber: "+91 99800 44556" },
    ],
  },
  {
    id: "grp-4",
    name: "Caregivers Support & Coffee Circle",
    category: "selfhelp",
    categoryLabel: "Self-Help Groups",
    description:
      "A warm peer-support space for family caregivers and nurturers to share experiences and encouragement.",
    locality: "Indiranagar, Bengaluru",
    mode: "Both",
    createdAt: "2026-11-22T16:00:00.000Z",
    members: [
      { key: "seed-13", lastName: "Verma", phoneNumber: "+91 96110 55849" },
      { key: "seed-14", lastName: "Fernandes", phoneNumber: "+91 98455 12345" },
    ],
  },
  {
    id: "grp-5",
    name: "Handmade Crafts & Micro-Ventures",
    category: "entrepreneurship",
    categoryLabel: "Entrepreneurship & Income Generation",
    description:
      "Collaborate on crochet, pottery, and handmade gift ideas to sell at local community fairs.",
    locality: "HSR Layout, Bengaluru",
    mode: "In person",
    createdAt: "2026-11-25T11:15:00.000Z",
    members: [
      { key: "seed-15", lastName: "Deshmukh", phoneNumber: "+91 97412 88160" },
      { key: "seed-16", lastName: "Bhat", phoneNumber: "+91 99020 99887" },
      { key: "seed-17", lastName: "Joshi", phoneNumber: "+91 97390 11221" },
    ],
  },
  {
    id: "grp-6",
    name: "Evening Chai & Conversations",
    category: "companionship",
    categoryLabel: "Companionship & Conversation",
    description:
      "Lighthearted evening chats, music nostalgia, and board games for anyone looking for friendly company.",
    locality: "Koramangala, Bengaluru",
    mode: "Both",
    createdAt: "2026-12-01T17:30:00.000Z",
    members: [
      { key: "seed-18", lastName: "Kapoor", phoneNumber: "+91 98100 34567" },
      { key: "seed-19", lastName: "Reddy", phoneNumber: "+91 98490 23456" },
      { key: "seed-20", lastName: "Gupta", phoneNumber: "+91 99160 87654" },
      { key: "seed-21", lastName: "Shetty", phoneNumber: "+91 97410 65432" },
      { key: "seed-22", lastName: "Chatterjee", phoneNumber: "+91 98300 19283" },
    ],
  },
];

export function extractLastName(fullName) {
  const parts = String(fullName || "")
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (parts.length === 0) return "Member";
  return parts[parts.length - 1];
}

export function getCurrentGroupMember() {
  try {
    const raw = localStorage.getItem("user");
    if (!raw) return null;
    const user = JSON.parse(raw);
    const key = String(
      user.id || user.phoneNumber || user.email || user.emailId || user.name || ""
    );
    if (!key) return null;
    return {
      key,
      lastName: user.lastName || extractLastName(user.name),
      phoneNumber: user.phoneNumber || "Phone not provided",
    };
  } catch {
    return null;
  }
}

export function loadCommunityGroups() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_COMMUNITY_GROUPS));
      return INITIAL_COMMUNITY_GROUPS;
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0
      ? parsed
      : INITIAL_COMMUNITY_GROUPS;
  } catch {
    return INITIAL_COMMUNITY_GROUPS;
  }
}

export function saveCommunityGroups(groups) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(groups));
  } catch {
    // ignore storage quota errors
  }
}

export function createCommunityGroup(
  { name, category, categoryLabel, description, locality, mode },
  creator
) {
  const groups = loadCommunityGroups();
  const newGroup = {
    id: `grp-${Date.now()}`,
    name: name.trim(),
    category,
    categoryLabel,
    description:
      description?.trim() || "Open community group for shared interests and connection.",
    locality: locality?.trim() || (mode === "Online" ? "Online" : "Local community"),
    mode: mode || "Both",
    createdAt: new Date().toISOString(),
    members: creator ? [creator] : [],
  };
  const next = [newGroup, ...groups];
  saveCommunityGroups(next);
  return next;
}

export function joinCommunityGroup(groupId, member) {
  const groups = loadCommunityGroups();
  const next = groups.map((g) => {
    if (g.id !== groupId) return g;
    if (g.members.some((m) => m.key === member.key)) return g;
    return { ...g, members: [...g.members, member] };
  });
  saveCommunityGroups(next);
  return next;
}

export function leaveCommunityGroup(groupId, memberKey) {
  const groups = loadCommunityGroups();
  const next = groups.map((g) => {
    if (g.id !== groupId) return g;
    return { ...g, members: g.members.filter((m) => m.key !== memberKey) };
  });
  saveCommunityGroups(next);
  return next;
}
