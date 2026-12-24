import React, { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import AuthPromptModal from "../components/AuthPromptModal";
import {
  getAllNurturers,
  saveCareReceiverToDirectory,
  loadCareReceiverSearchPreferences,
  findMatchesForSavedCareReceiverSearch,
} from "../data/matchDirectory";
import {
  DiscoveryPageShell,
  DiscoveryHero,
  DiscoveryStepCard,
  AgeCategoryCardsGrid,
  SkillCategoryGrid,
  DiscoveryCtaBar,
  DiscoveryPhilosophyBanner,
  GroupExploreBanner,
} from "../components/CareDiscoveryTemplate";
import {
  AGE_CATEGORY_CARDS,
  getCategoriesForAgeGroups,
} from "../data/ageCategoryServices";
import {
  FaChild,
  FaUserFriends,
  FaUserGraduate,
  FaCheck,
  FaLock,
  FaPhone,
  FaMapMarkerAlt,
  FaComments,
  FaSearch,
  FaStar,
  FaTimes,
  FaArrowRight,
  FaShieldAlt,
  FaSeedling,
  FaRegClock,
  FaLaptopHouse,
  FaRegCheckCircle,
  FaCopy,
  FaCheckCircle,
} from "react-icons/fa";
import {
  MdElderly,
  MdGroups,
  MdOutlineScience,
  MdOutlineMenuBook,
  MdPalette,
  MdPrecisionManufacturing,
} from "react-icons/md";
import {
  FiChevronDown,
  FiChevronUp,
  FiLock,
  FiSend,
  FiSearch,
  FiInfo,
  FiCheckCircle,
} from "react-icons/fi";
import { LuBaby } from "react-icons/lu";
import { IoExtensionPuzzle, IoSparkles } from "react-icons/io5";

// ─── 5 Main Skill Groups with exact sub-activities ───────────────────────────
const skillCategories = [
  {
    id: "games-puzzles",
    title: "Games & Puzzles",
    desc: "Outdoor sports, indoor games, jigsaws, 3D puzzles, maths puzzles, card games",
    image: "/find_opp/01_chess.avif",
    accentColor: "from-amber-500/10 to-orange-500/10 border-orange-200 text-orange-600",
    badgeBg: "bg-orange-100 text-orange-700",
    icon: <IoExtensionPuzzle className="text-xl" />,
    activities: [
      "Outdoor sports — badminton, tennis, swimming",
      "Indoor games — chess, Ludo, snakes and ladders",
      "Jigsaw puzzles — regular and 3D",
      "Mathematical and logic puzzles",
      "Card games",
    ],
  },
  {
    id: "arts-performance",
    title: "Arts & Performance",
    desc: "Music, dance, theatre, painting, crafts and creative expression",
    image: "/find_opp/02_art_painting.avif",
    accentColor: "from-rose-500/10 to-pink-500/10 border-rose-200 text-rose-600",
    badgeBg: "bg-rose-100 text-rose-700",
    icon: <MdPalette className="text-xl" />,
    activities: [
      "Music",
      "Dance",
      "Theatre and drama",
      "Painting and drawing",
      "Creative arts and crafts",
      "Creative expression in any field",
    ],
  },
  {
    id: "tech-making",
    title: "Technology & Making",
    desc: "Computer games, apps, LEGO, electronics, cooking and invention",
    image: "/find_opp/03_lego_build.avif",
    accentColor: "from-emerald-500/10 to-teal-500/10 border-emerald-200 text-emerald-600",
    badgeBg: "bg-emerald-100 text-emerald-700",
    icon: <MdPrecisionManufacturing className="text-xl" />,
    activities: [
      "Create computer games",
      "Create apps",
      "LEGO and construction",
      "Explore electronic items",
      "Build and invent things",
      "Food and cooking activities",
    ],
  },
  {
    id: "reading-writing",
    title: "Reading & Writing",
    desc: "Reading aloud, book clubs, creative writing and publishing",
    image: "/find_opp/04_reading_girl.avif",
    accentColor: "from-purple-500/10 to-indigo-500/10 border-purple-200 text-purple-600",
    badgeBg: "bg-purple-100 text-purple-700",
    icon: <MdOutlineMenuBook className="text-xl" />,
    activities: [
      "Reading books",
      "Reading aloud to children or seniors",
      "Book clubs",
      "Creative writing",
      "Writing and publishing stories",
    ],
  },
  {
    id: "discovery-experiments",
    title: "Discovery & Experiments",
    desc: "Exploration, science experiments, projects and hands-on learning",
    image: "/find_opp/05_magnifier_nature.avif",
    accentColor: "from-sky-500/10 to-cyan-500/10 border-sky-200 text-sky-600",
    badgeBg: "bg-sky-100 text-sky-700",
    icon: <MdOutlineScience className="text-xl" />,
    activities: [
      "Discover and learn",
      "Conduct experiments",
      "Explore nature and the world",
      "Science projects",
      "Make projects — e.g. create your own vacuum cleaner",
      "Hands-on problem-solving and innovation",
      "Something else you would like to explore",
    ],
  },
];

// ─── Support Target Options ──────────────────────────────────────────────────
const supportTargetOptions = [
  {
    id: "Child",
    title: "Child",
    subtitle: "Connect with a Nurturer",
    icon: <FaChild className="text-xl" />,
    color: "border-sky-300 bg-sky-50/70 text-sky-800",
    activeColor: "border-sky-500 bg-sky-100 text-sky-900 ring-2 ring-sky-400",
  },
  {
    id: "Senior",
    title: "Senior",
    subtitle: "Connect through interests and activities",
    icon: <MdElderly className="text-2xl" />,
    color: "border-purple-300 bg-purple-50/70 text-purple-800",
    activeColor: "border-purple-500 bg-purple-100 text-purple-900 ring-2 ring-purple-400",
  },
  {
    id: "Adult",
    title: "Adult",
    subtitle: "Learn, explore or share an interest",
    icon: <FaUserGraduate className="text-xl" />,
    color: "border-emerald-300 bg-emerald-50/70 text-emerald-800",
    activeColor: "border-emerald-500 bg-emerald-100 text-emerald-900 ring-2 ring-emerald-400",
  },
  {
    id: "Family",
    title: "Family / mixed age group",
    subtitle: "Intergenerational shared learning & fun",
    icon: <FaUserFriends className="text-xl" />,
    color: "border-amber-300 bg-amber-50/70 text-amber-800",
    activeColor: "border-amber-500 bg-amber-100 text-amber-900 ring-2 ring-amber-400",
  },
];

// ─── Age Group Options ────────────────────────────────────────────────────────
const ageGroupOptions = [
  "Under 5 years",
  "5–12 years",
  "13–18 years",
  "19–59 years",
  "60+ years",
  "Mixed ages",
];

const DEFAULT_AGE_BY_TARGET = {
  Child: "5–12 years",
  Senior: "60+ years",
  Adult: "19–59 years",
  Family: "Mixed ages",
};

const AGE_GROUP_ALLOWED_ACTIVITIES = {
  "Under 5 years": new Set([
    "Indoor games — chess, Ludo, snakes and ladders",
    "Jigsaw puzzles — regular and 3D",
    "Music",
    "Dance",
    "Painting and drawing",
    "Creative arts and crafts",
    "Creative expression in any field",
    "LEGO and construction",
    "Food and cooking activities",
    "Reading books",
    "Reading aloud to children or seniors",
    "Discover and learn",
    "Explore nature and the world",
    "Something else you would like to explore",
  ]),
  "5–12 years": new Set([
    "Outdoor sports — badminton, tennis, swimming",
    "Indoor games — chess, Ludo, snakes and ladders",
    "Jigsaw puzzles — regular and 3D",
    "Mathematical and logic puzzles",
    "Card games",
    "Music",
    "Dance",
    "Theatre and drama",
    "Painting and drawing",
    "Creative arts and crafts",
    "Creative expression in any field",
    "Create computer games",
    "LEGO and construction",
    "Explore electronic items",
    "Build and invent things",
    "Food and cooking activities",
    "Reading books",
    "Reading aloud to children or seniors",
    "Creative writing",
    "Writing and publishing stories",
    "Discover and learn",
    "Conduct experiments",
    "Explore nature and the world",
    "Science projects",
    "Make projects — e.g. create your own vacuum cleaner",
    "Hands-on problem-solving and innovation",
    "Something else you would like to explore",
  ]),
  "13–18 years": new Set([
    "Outdoor sports — badminton, tennis, swimming",
    "Indoor games — chess, Ludo, snakes and ladders",
    "Jigsaw puzzles — regular and 3D",
    "Mathematical and logic puzzles",
    "Card games",
    "Music",
    "Dance",
    "Theatre and drama",
    "Painting and drawing",
    "Creative arts and crafts",
    "Creative expression in any field",
    "Create computer games",
    "Create apps",
    "LEGO and construction",
    "Explore electronic items",
    "Build and invent things",
    "Food and cooking activities",
    "Reading books",
    "Book clubs",
    "Creative writing",
    "Writing and publishing stories",
    "Discover and learn",
    "Conduct experiments",
    "Explore nature and the world",
    "Science projects",
    "Make projects — e.g. create your own vacuum cleaner",
    "Hands-on problem-solving and innovation",
    "Something else you would like to explore",
  ]),
  "19–59 years": new Set([
    "Outdoor sports — badminton, tennis, swimming",
    "Indoor games — chess, Ludo, snakes and ladders",
    "Jigsaw puzzles — regular and 3D",
    "Mathematical and logic puzzles",
    "Card games",
    "Music",
    "Dance",
    "Theatre and drama",
    "Painting and drawing",
    "Creative arts and crafts",
    "Creative expression in any field",
    "Create computer games",
    "Create apps",
    "Explore electronic items",
    "Build and invent things",
    "Food and cooking activities",
    "Reading books",
    "Book clubs",
    "Creative writing",
    "Writing and publishing stories",
    "Discover and learn",
    "Explore nature and the world",
    "Hands-on problem-solving and innovation",
    "Something else you would like to explore",
  ]),
  "60+ years": new Set([
    "Indoor games — chess, Ludo, snakes and ladders",
    "Jigsaw puzzles — regular and 3D",
    "Mathematical and logic puzzles",
    "Card games",
    "Music",
    "Painting and drawing",
    "Creative arts and crafts",
    "Creative expression in any field",
    "Explore electronic items",
    "Food and cooking activities",
    "Reading books",
    "Reading aloud to children or seniors",
    "Book clubs",
    "Creative writing",
    "Writing and publishing stories",
    "Discover and learn",
    "Explore nature and the world",
    "Something else you would like to explore",
  ]),
};

// ─── Connection Mode Options ──────────────────────────────────────────────────
const connectionModes = [
  { id: "In person", title: "In person", desc: "Face-to-face sessions in your locality" },
  { id: "Online", title: "Online", desc: "Interactive video sessions and mentoring" },
  { id: "Either — online or in person", title: "Either — online or in person", desc: "Flexible depending on the activity" },
];

// ─── Frequency Options ────────────────────────────────────────────────────────
const frequencyOptions = [
  "One-time activity or project",
  "Regular engagement",
  "Flexible / occasional",
];

// ─── Registered Care Nurturers (Mock Directory) ──────────────────────────────
const mockNurturers = [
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

export default function FindHelp() {
  const navigate = useNavigate();
  const resultsRef = useRef(null);
  const isLoggedIn = useSelector((state) => state.login.login);
  const [showAuthModal, setShowAuthModal] = useState(false);

  // ─── Filter States ─────────────────────────────────────────────────────────
  const [supportFor, setSupportFor] = useState("");
  const [ageGroup, setAgeGroup] = useState("");
  const [selectedActivities, setSelectedActivities] = useState([]);
  const [expandedCategory, setExpandedCategory] = useState(null);
  const [customExplorationText, setCustomExplorationText] = useState("");
  const [connectionMode, setConnectionMode] = useState("");
  const [frequency, setFrequency] = useState("");
  const [doTogether, setDoTogether] = useState(false);
  const [locality, setLocality] = useState("");
  const [activeCategoryFilter, setActiveCategoryFilter] = useState("All");
  const [savedSearchNotice, setSavedSearchNotice] = useState(null);

  useEffect(() => {
    try {
      const user = isLoggedIn
        ? JSON.parse(localStorage.getItem("user") || "null")
        : null;
      const lastSearch = loadCareReceiverSearchPreferences(user);
      setSavedSearchNotice(lastSearch?.hadNoResults ? lastSearch : null);
    } catch {
      setSavedSearchNotice(null);
    }
  }, [isLoggedIn]);

  const applySavedCareSearch = (saved) => {
    if (!saved) return;
    const resolvedId =
      saved.supportForId ||
      AGE_CATEGORY_CARDS.find(
        (c) => c.matchGroup === saved.supportFor || c.id === saved.supportFor
      )?.id ||
      "";
    setSupportFor(resolvedId);
    const card = AGE_CATEGORY_CARDS.find((c) => c.id === resolvedId);
    setAgeGroup(saved.ageGroup || card?.subtitle || "");
    if (Array.isArray(saved.selectedActivities)) {
      setSelectedActivities(saved.selectedActivities);
    }
    if (typeof saved.customExplorationText === "string") {
      setCustomExplorationText(saved.customExplorationText);
    }
    if (saved.connectionMode) setConnectionMode(saved.connectionMode);
    if (saved.frequency) setFrequency(saved.frequency);
    if (typeof saved.doTogether === "boolean") setDoTogether(saved.doTogether);
    if (typeof saved.locality === "string") setLocality(saved.locality);
  };

  // ─── Interactive UI States ─────────────────────────────────────────────────
  const [unlockedNurturers, setUnlockedNurturers] = useState(new Set());
  const [unlockModalNurturer, setUnlockModalNurturer] = useState(null);
  const [isProcessingPayment, setIsProcessingPayment] = useState(false);
  const [activeChatNurturer, setActiveChatNurturer] = useState(null);
  const [chatInput, setChatInput] = useState("");
  const [copiedId, setCopiedId] = useState(null);
  const [chatMessages, setChatMessages] = useState({});

  // Get 6 age-tailored skill categories for the selected group
  const filteredSkillCategories = getCategoriesForAgeGroups(supportFor);

  const hasSelectedOptions =
    Boolean(supportFor) ||
    selectedActivities.length > 0 ||
    Boolean(connectionMode) ||
    Boolean(frequency) ||
    doTogether ||
    Boolean(locality.trim());

  const handleSelectSupportFor = (groupId) => {
    setSupportFor(groupId);
    const card = AGE_CATEGORY_CARDS.find((c) => c.id === groupId);
    if (card) setAgeGroup(card.subtitle);
  };

  // Prune selected activities that do not belong to the active age group
  useEffect(() => {
    const allowed = new Set(
      filteredSkillCategories.flatMap((cat) => cat.activities)
    );
    setSelectedActivities((prev) => prev.filter((act) => allowed.has(act)));
    if (
      expandedCategory &&
      !filteredSkillCategories.some((cat) => cat.id === expandedCategory)
    ) {
      setExpandedCategory(filteredSkillCategories[0]?.id || null);
    }
  }, [supportFor]);

  // Toggle activity checkbox
  const toggleActivity = (activity) => {
    setSelectedActivities((prev) => {
      if (prev.includes(activity)) {
        return prev.filter((a) => a !== activity);
      } else {
        return [...prev, activity];
      }
    });
  };

  // Toggle category picture / accordion click
  const handleCategoryPictureClick = (categoryId) => {
    if (expandedCategory === categoryId) {
      setExpandedCategory(null);
    } else {
      setExpandedCategory(categoryId);
    }
  };

  // Select all activities in a category
  const selectAllInCategory = (category) => {
    const allActivities = category.activities;
    setSelectedActivities((prev) => {
      const set = new Set([...prev, ...allActivities]);
      return Array.from(set);
    });
  };

  // Clear all activities in a category
  const clearCategoryActivities = (category) => {
    const allActivities = new Set(category.activities);
    setSelectedActivities((prev) => prev.filter((a) => !allActivities.has(a)));
  };

  // Remove a single activity chip
  const removeActivity = (activity) => {
    setSelectedActivities((prev) => prev.filter((a) => a !== activity));
  };

  // Navigate to results page with selected values (requires selection + registration/login)
  const handleFindMyMatch = () => {
    if (!hasSelectedOptions) {
      return;
    }
    if (!isLoggedIn) {
      setShowAuthModal(true);
      return;
    }
    const selectedCard = AGE_CATEGORY_CARDS.find((c) => c.id === supportFor);
    navigate("/matches", {
      state: {
        mode: "find-care",
        supportFor: selectedCard?.matchGroup || supportFor,
        supportForId: supportFor,
        ageGroup,
        selectedActivities,
        customExplorationText,
        connectionMode,
        frequency,
        doTogether,
        locality,
      },
    });
  };

  // Filter matched nurturers
  const matchedNurturers = getAllNurturers().filter((nurturer) => {
    // Target group filter
    const matchesTarget =
      !supportFor || nurturer.targetGroups.includes(supportFor) || nurturer.targetGroups.includes("Family");

    // Mode filter
    const matchesMode =
      !connectionMode ||
      connectionMode === "Either — online or in person" ||
      nurturer.connectionModes.includes(connectionMode);

    // Locality filter
    const matchesLocality =
      !locality.trim() ||
      nurturer.locality.toLowerCase().includes(locality.trim().toLowerCase()) ||
      nurturer.pincode.includes(locality.trim());

    // Skills match calculation
    const hasMatchingSkill =
      selectedActivities.length === 0 ||
      nurturer.skills.some((skill) => selectedActivities.includes(skill));

    return matchesTarget && matchesMode && matchesLocality && hasMatchingSkill;
  });

  // Handle ₹20 Unlock Modal
  const handleOpenUnlockModal = (nurturer) => {
    if (!isLoggedIn) {
      setShowAuthModal(true);
      return;
    }
    setUnlockModalNurturer(nurturer);
  };

  const handleConfirmUnlock = () => {
    if (!unlockModalNurturer) return;
    setIsProcessingPayment(true);
    setTimeout(() => {
      setUnlockedNurturers((prev) => new Set([...prev, unlockModalNurturer.id]));
      setIsProcessingPayment(false);
      setUnlockModalNurturer(null);
    }, 900);
  };

  // Handle Chat
  const handleOpenChat = (nurturer) => {
    if (!isLoggedIn) {
      setShowAuthModal(true);
      return;
    }
    setActiveChatNurturer(nurturer);
    if (!chatMessages[nurturer.id]) {
      const initialMessage = {
        sender: "nurturer",
        text: `Hello! I would love to connect and share activities with you or your family. I specialize in ${nurturer.skills.slice(0, 2).join(" and ")}. How can I help?`,
        time: "Just now",
      };
      setChatMessages((prev) => ({
        ...prev,
        [nurturer.id]: [initialMessage],
      }));
    }
  };

  const handleSendMessage = () => {
    if (!chatInput.trim() || !activeChatNurturer) return;
    const userMsg = {
      sender: "user",
      text: chatInput.trim(),
      time: "Just now",
    };
    const nurturerId = activeChatNurturer.id;

    setChatMessages((prev) => ({
      ...prev,
      [nurturerId]: [...(prev[nurturerId] || []), userMsg],
    }));
    setChatInput("");

    // Simulated reply
    setTimeout(() => {
      const reply = {
        sender: "nurturer",
        text: `Thank you for sharing! That sounds like a wonderful plan. I am available for ${connectionMode.toLowerCase()} sessions. Feel free to unlock my contact details so we can speak directly!`,
        time: "Just now",
      };
      setChatMessages((prev) => ({
        ...prev,
        [nurturerId]: [...(prev[nurturerId] || []), reply],
      }));
    }, 1200);
  };

  const copyToClipboard = (text, id) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <DiscoveryPageShell>
      {/* ══════════════════════════════════════════════════════════════
          HERO HEADER & VALUE BANNER
          ══════════════════════════════════════════════════════════════ */}
      <DiscoveryHero
        badgeText="CareNearn — Identify Your Need"
        title="What would you like to explore?"
        description={
          <>
            Choose the activities or skills you are looking for. You can select more than one.{" "}
            <span className="text-[#E8436E] font-semibold">
              (Hit the picture of any category to open and select activities)
            </span>
          </>
        }
        calloutCards={[
          {
            accent: "teal",
            icon: <FaComments />,
            title: "Chat & Connect Seamlessly",
            description:
              "Connect directly via chat to know which Nurturer is the best fit for your requirement.",
          },
          {
            accent: "rose",
            icon: <FaShieldAlt />,
            title: "Protected Contact Privacy",
            description:
              "Phone numbers and exact addresses are hidden. Care seekers can unlock verified direct details for a nominal ₹20/-.",
          },
        ]}
      />

              {savedSearchNotice && (() => {
                const autoMatches = findMatchesForSavedCareReceiverSearch(savedSearchNotice);
                const hasNewMatches = autoMatches.length > 0;
                return (
          <div
            className={`rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border ${
              hasNewMatches
                ? "bg-emerald-50/95 border-emerald-300"
                : "bg-teal-50/90 border-teal-200"
            }`}
          >
            <div
              className={`text-xs sm:text-sm ${
                hasNewMatches ? "text-emerald-950" : "text-teal-950"
              }`}
            >
              <p className="font-bold">
                {hasNewMatches
                  ? `${autoMatches.length} New Care Nurturer Match${
                      autoMatches.length === 1 ? "" : "es"
                    } Found for Your Saved Search!`
                  : "Previous Care Search Saved"}
              </p>
              <p className={hasNewMatches ? "text-emerald-800" : "text-teal-800"}>
                {hasNewMatches
                  ? "A Care Nurturer matching your previously saved filters is now available. View matches to send a request."
                  : "Your last search returned 0 results, so we saved your filters. Load them into the form or check again for new Care Nurturers."}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => applySavedCareSearch(savedSearchNotice)}
                className="px-4 py-2 rounded-full border border-teal-300 bg-white text-teal-900 hover:bg-teal-100/60 text-xs font-bold transition-colors cursor-pointer"
              >
                Load Saved Filters
              </button>
              <button
                type="button"
                onClick={() => {
                  applySavedCareSearch(savedSearchNotice);
                  navigate("/matches", {
                    state: {
                      mode: "find-care",
                      ...savedSearchNotice,
                    },
                  });
                }}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-white text-xs font-bold transition-colors cursor-pointer ${
                  hasNewMatches
                    ? "bg-emerald-600 hover:bg-emerald-700"
                    : "bg-teal-600 hover:bg-teal-700"
                }`}
              >
                <span>
                  {hasNewMatches
                    ? `View ${autoMatches.length} Match${
                        autoMatches.length === 1 ? "" : "es"
                      }`
                    : "Check Saved Search"}
                </span>
                <FaArrowRight className="text-[10px]" />
              </button>
            </div>
          </div>
      );
      })()}

      {/* ══════════════════════════════════════════════════════════════
          STEP 1: WHO IS THIS SUPPORT FOR?
          ══════════════════════════════════════════════════════════════ */}
      <DiscoveryStepCard
        stepNumber={1}
        badgeVariant="rose"
        title="Who is this support for?"
        subtitle="Select the group you want to explore."
      >
        <AgeCategoryCardsGrid
          options={AGE_CATEGORY_CARDS}
          selectedIds={supportFor}
          onSelect={handleSelectSupportFor}
        />
      </DiscoveryStepCard>

      {/* ══════════════════════════════════════════════════════════════
          STEP 2: SELECT THE SKILLS AND ACTIVITIES YOU WANT
          ══════════════════════════════════════════════════════════════ */}
      <DiscoveryStepCard
        stepNumber={2}
        badgeVariant="rose"
        title="Select the skills and activities you want"
        subtitle="Open each category and tick as many activities as you need. Tap the picture to expand."
        rightBadge={
          <span className="text-xs font-bold px-3.5 py-1.5 rounded-full bg-rose-50 text-[#E8436E] border border-rose-200/80">
            {selectedActivities.length} activities chosen
          </span>
        }
      >
        <SkillCategoryGrid
          categories={filteredSkillCategories}
          expandedCategory={expandedCategory}
          onCategoryClick={handleCategoryPictureClick}
          selectedItems={selectedActivities}
          onToggleItem={toggleActivity}
          onSelectAll={selectAllInCategory}
          onClearCategory={clearCategoryActivities}
          customInputConfig={{
            categoryId: "discovery-experiments",
            triggerActivity: "Something else you would like to explore",
            value: customExplorationText,
            onChange: setCustomExplorationText,
            placeholder: "Tell us what project or topic...",
          }}
        />
      </DiscoveryStepCard>

      {/* ══════════════════════════════════════════════════════════════
          STEP 3, 4 & 5: CONNECTION MODE, FREQUENCY & LOCALITY
          ══════════════════════════════════════════════════════════════ */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <DiscoveryStepCard
          stepNumber={3}
          badgeVariant="teal"
          title="How would you like to connect?"
          className="lg:col-span-4 flex flex-col justify-between"
        >
          <div className="space-y-2.5">
            {connectionModes.map((mode) => {
              const isSelected = connectionMode === mode.id;
              return (
                <button
                  key={mode.id}
                  type="button"
                  onClick={() => setConnectionMode(mode.id)}
                  className={`w-full text-left p-3.5 rounded-2xl border transition-all duration-200 cursor-pointer flex items-center justify-between ${isSelected
                    ? "bg-[#edf7f6] border-teal-400 text-teal-950 font-bold ring-2 ring-teal-200/80"
                    : "bg-slate-50/80 border-slate-200/80 text-slate-700 hover:bg-slate-100/80"
                    }`}
                >
                  <div>
                    <p className="text-xs sm:text-sm font-semibold">{mode.title}</p>
                    <p className="text-[11px] text-slate-500 font-normal leading-snug mt-0.5">
                      {mode.desc}
                    </p>
                  </div>
                  {isSelected && (
                    <span className="w-5 h-5 rounded-full bg-teal-600 text-white flex items-center justify-center text-[10px] shrink-0">
                      <FaCheck />
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </DiscoveryStepCard>

        <DiscoveryStepCard
          stepNumber={4}
          badgeVariant="rose"
          title="How often?"
          className="lg:col-span-4 flex flex-col justify-between"
        >
          <div className="space-y-2">
            {frequencyOptions.map((freq) => {
              const isSelected = frequency === freq;
              return (
                <button
                  key={freq}
                  type="button"
                  onClick={() => setFrequency(freq)}
                  className={`w-full text-left p-3 rounded-2xl border text-xs sm:text-sm transition-all duration-200 cursor-pointer flex items-center justify-between ${isSelected
                    ? "bg-rose-50/80 border-rose-400 text-[#112540] font-bold ring-2 ring-rose-200/80"
                    : "bg-slate-50/80 border-slate-200/80 text-slate-700 hover:bg-slate-100/80"
                    }`}
                >
                  <span>{freq}</span>
                  {isSelected && (
                    <span className="w-4 h-4 rounded-full bg-[#E8436E] text-white flex items-center justify-center text-[9px] shrink-0">
                      <FaCheck />
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          <div className="pt-3.5 border-t border-slate-100">
            <label className="flex items-center gap-2.5 p-3 rounded-2xl bg-[#fdf2ee]/70 border border-rose-100 cursor-pointer hover:bg-[#fdf2ee] transition-colors">
              <input
                type="checkbox"
                checked={doTogether}
                onChange={(e) => setDoTogether(e.target.checked)}
                className="w-4 h-4 rounded text-[#E8436E] focus:ring-rose-500 accent-[#E8436E] cursor-pointer"
              />
              <span className="text-xs sm:text-sm font-medium text-slate-800 leading-snug">
                I want someone to do this activity with me
              </span>
            </label>
          </div>
        </DiscoveryStepCard>

        <DiscoveryStepCard
          stepNumber={5}
          badgeVariant="navy"
          title="Locality or PIN Code"
          subtitle="For in-person matching"
          className="lg:col-span-4 flex flex-col justify-between"
        >
          <div className="space-y-3">
            <div className="relative">
              <FaMapMarkerAlt className="absolute left-3.5 top-1/2 -translate-y-1/2 text-rose-400 text-sm" />
              <input
                type="text"
                value={locality}
                onChange={(e) => setLocality(e.target.value)}
                placeholder="E.g. Indiranagar, 560038, Koramangala..."
                className="w-full pl-9 pr-3 py-2.5 text-xs sm:text-sm rounded-2xl border border-slate-200 bg-slate-50/80 focus:bg-white focus:outline-none focus:ring-2 focus:ring-rose-400 focus:border-transparent transition-all"
              />
            </div>

            <div className="flex flex-wrap gap-1.5">
              <span className="text-[11px] text-slate-400 font-medium">
                Quick suggestions:
              </span>
              {["Indiranagar", "Koramangala", "Jayanagar", "Whitefield"].map((loc) => (
                <button
                  key={loc}
                  type="button"
                  onClick={() => setLocality(loc)}
                  className="text-[11px] px-2.5 py-0.5 rounded-full bg-slate-100 hover:bg-rose-50 hover:text-[#E8436E] text-slate-700 transition-colors cursor-pointer"
                >
                  {loc}
                </button>
              ))}
            </div>
          </div>

          <div className="p-3.5 rounded-2xl bg-[#edf7f6] border border-teal-100 text-[11px] text-teal-900 leading-snug">
            📍 Online connections work across any location. In-person connections prioritize nearest active Care Nurturers.
          </div>
        </DiscoveryStepCard>
      </div>

      {/* ══════════════════════════════════════════════════════════════
          YOUR CARENEARN MATCH BAR & CTA
          ══════════════════════════════════════════════════════════════ */}
      <DiscoveryCtaBar
        badgeText="Your CareNearn match"
        title="Ready to find suitable Care Nurturers?"
        description="CareNearn will look for a suitable Nurturer or activity partner based on your selected interests, age group, availability and location."
        ctaLabel="Find My Match"
        ctaIcon={<FaSearch className="text-sm group-hover:scale-110 transition-transform" />}
        onCtaClick={handleFindMyMatch}
        ctaDisabled={!hasSelectedOptions}
        disabledHint="Select at least one option above to find your match."
        selectedLabel="Selected activities"
        selectedItems={selectedActivities}
        emptyMessage="No specific activities chosen yet. (All skills will be matched)"
        onRemoveItem={removeActivity}
      />

      <GroupExploreBanner />

      {/* ══════════════════════════════════════════════════════════════
          THE IMPORTANT MATCHING PRINCIPLE (FEATURE SECTION)
          ══════════════════════════════════════════════════════════════ */}
      <DiscoveryPhilosophyBanner
        badgeText="The Important Matching Principle"
        title="A care seeker chooses what they want to experience; a Nurturer registers what they can offer."
        subtitle="CareNearn compares both sets of filters to find a suitable match across generations and interests."
      >
        {/* 3 Real Matching Scenarios */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white/95 rounded-2xl p-5 border border-rose-100/80 shadow-xs hover:shadow-md transition-all space-y-2.5">
            <div className="w-10 h-10 rounded-xl bg-amber-100/80 text-amber-700 flex items-center justify-center text-lg">
              <MdPrecisionManufacturing />
            </div>
            <h4 className="font-bold text-sm text-[#112540]">
              LEGO & Construction
            </h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              A child interested in LEGO and building projects can connect with a Nurturer who enjoys construction and invention.
            </p>
          </div>

          <div className="bg-white/95 rounded-2xl p-5 border border-rose-100/80 shadow-xs hover:shadow-md transition-all space-y-2.5">
            <div className="w-10 h-10 rounded-xl bg-purple-100/80 text-purple-700 flex items-center justify-center text-lg">
              <IoExtensionPuzzle />
            </div>
            <h4 className="font-bold text-sm text-[#112540]">
              Chess, Reading & Reminiscing
            </h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              A senior who enjoys chess and reading can connect with someone who shares those interests for rich, joyful companionship.
            </p>
          </div>

          <div className="bg-white/95 rounded-2xl p-5 border border-rose-100/80 shadow-xs hover:shadow-md transition-all space-y-2.5">
            <div className="w-10 h-10 rounded-xl bg-teal-100/80 text-teal-700 flex items-center justify-center text-lg">
              <MdOutlineScience />
            </div>
            <h4 className="font-bold text-sm text-[#112540]">
              Computer Games & Coding
            </h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              A child who wants to create a computer game or app can connect with a skilled Nurturer who can guide their project.
            </p>
          </div>
        </div>

        {/* Cross-Generational Note */}
        <div className="p-4 sm:p-5 rounded-2xl bg-white/90 border border-rose-200/70 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs sm:text-sm text-slate-700">
          <p className="leading-relaxed">
            <strong className="text-[#E8436E]">Not restricted to children:</strong> Jigsaw puzzles, reading aloud, book clubs, cooking, music and discovery activities connect people across generations.
          </p>
          <button
            onClick={() => navigate("/about-us")}
            className="inline-flex items-center gap-1.5 font-bold text-[#E8436E] hover:text-rose-700 shrink-0 cursor-pointer"
          >
            <span>Learn our vision</span>
            <FaArrowRight className="text-xs" />
          </button>
        </div>
      </DiscoveryPhilosophyBanner>

      {/* ══════════════════════════════════════════════════════════════
          MODAL: UNLOCK CONTACT DETAILS (₹20 PAYMENT SIMULATION)
          ══════════════════════════════════════════════════════════════ */}
      {unlockModalNurturer && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fadeIn">
          <div className="bg-white rounded-[28px] w-full max-w-md p-6 sm:p-7 shadow-2xl border border-rose-100 space-y-5 relative">
            <button
              type="button"
              onClick={() => setUnlockModalNurturer(null)}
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
                  {unlockModalNurturer.name}
                </span>
                .
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-[#FAF7F5] border border-rose-100 space-y-2 text-xs">
              <div className="flex justify-between text-slate-600">
                <span>Nurturer Verification & Privacy:</span>
                <span className="font-semibold text-[#112540]">Verified ID</span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>Direct Calling & Location Access:</span>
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
                  <span>Pay ₹20 & Reveal Contact</span>
                )}
              </button>
              <p className="text-[11px] text-center text-slate-400">
                🔒 Protected by 256-bit CareNearn Privacy Protocol
              </p>
            </div>
          </div>
        </div>
      )}

      {/* ══════════════════════════════════════════════════════════════
          MODAL / DRAWER: CHAT WITH NURTURER
          ══════════════════════════════════════════════════════════════ */}
      {activeChatNurturer && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fadeIn">
          <div className="bg-white rounded-[28px] w-full max-w-lg h-[550px] shadow-2xl border border-rose-100 flex flex-col overflow-hidden relative">
            {/* Chat Header */}
            <div className="bg-[#112540] text-white p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <img
                  src={activeChatNurturer.picture}
                  alt={activeChatNurturer.name}
                  className="w-10 h-10 rounded-full object-cover border border-white/40"
                />
                <div>
                  <h4 className="text-sm font-bold leading-tight">
                    {activeChatNurturer.name}
                  </h4>
                  <p className="text-[11px] text-emerald-400 flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    <span>Online now • Care Nurturer</span>
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setActiveChatNurturer(null)}
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center cursor-pointer"
              >
                <FaTimes className="text-xs" />
              </button>
            </div>

            {/* Chat Body */}
            <div className="flex-1 p-4 overflow-y-auto bg-[#FAF7F5] space-y-3 text-xs">
              <div className="text-center">
                <span className="text-[10px] px-3 py-1 rounded-full bg-rose-100/70 text-[#E8436E] font-medium">
                  Chatting regarding {supportFor} support & selected activities
                </span>
              </div>

              {(chatMessages[activeChatNurturer.id] || []).map((msg, idx) => (
                <div
                  key={idx}
                  className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[80%] p-3 rounded-2xl ${msg.sender === "user"
                      ? "bg-gradient-to-r from-[#E8436E] to-rose-500 text-white rounded-tr-xs"
                      : "bg-white text-slate-800 rounded-tl-xs border border-rose-100 shadow-2xs"
                      }`}
                  >
                    <p className="leading-relaxed">{msg.text}</p>
                    <span
                      className={`text-[9px] block text-right mt-1 ${msg.sender === "user" ? "text-rose-100" : "text-slate-400"
                        }`}
                    >
                      {msg.time}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Chat Input */}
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
        title="Register to Find Care Givers"
        message="You can browse and scroll as a guest. To search and connect with Care Givers, please register first—or log in if you have already signed up."
      />

    </DiscoveryPageShell>
  );
}
