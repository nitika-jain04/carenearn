import React, { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { updateProfile } from "../../store/actions/index.js";
import AuthPromptModal from "../components/AuthPromptModal";
import {
  saveCareGiverToDirectory,
  saveCareGiverSearchPreferences,
  loadCareGiverSearchPreferences,
  findMatchesForSavedCareGiverSearch,
} from "../data/matchDirectory";
import {
  DiscoveryPageShell,
  DiscoveryHero,
  DiscoveryStepCard,
  DiscoveryCtaBar,
  DiscoveryPhilosophyBanner,
  GroupExploreBanner,
} from "../components/CareDiscoveryTemplate";
import {
  AGE_CATEGORY_CARDS,
  getCategoriesForAgeGroups,
} from "../data/ageCategoryServices";
import {
  FaCheck,
  FaArrowRight,
  FaUserFriends,
  FaChild,
  FaUserGraduate,
  FaHandsHelping,
  FaClock,
  FaCalendarAlt,
  FaRupeeSign,
  FaCheckCircle,
  FaEdit,
  FaSave,
  FaInfoCircle,
  FaLaptop,
  FaMapMarkerAlt,
  FaGlobe,
} from "react-icons/fa";
import {
  MdOutlineMenuBook,
  MdOutlineScience,
  MdPalette,
  MdPrecisionManufacturing,
  MdElderly,
} from "react-icons/md";
import { IoExtensionPuzzle } from "react-icons/io5";
import AgeServiceSelector, { activitiesForAge } from "../components/AgeServiceSelector";

// ─── 1. 5 Main Interest Groups with exact sub-activities ────────────────────
const interestCategories = [
  {
    id: "games-puzzles",
    title: "Games & Puzzles",
    desc: "Badminton, tennis, swimming, chess, Ludo, jigsaws, logic puzzles and card games",
    image: "/find_opp/01_chess.avif",
    badgeBg: "bg-orange-100 text-orange-700",
    icon: <IoExtensionPuzzle className="text-xl" />,
    activities: [
      "Badminton",
      "Tennis",
      "Swimming",
      "Outdoor games",
      "Chess",
      "Ludo and other indoor games",
      "Jigsaw puzzles",
      "3D puzzles",
      "Mathematical and logic puzzles",
      "Card games",
    ],
  },
  {
    id: "arts-creative",
    title: "Arts & Creative Expression",
    desc: "Music, dance, theatre, painting, crafts, creative writing and expression",
    image: "/find_opp/02_art_painting.avif",
    badgeBg: "bg-rose-100 text-rose-700",
    icon: <MdPalette className="text-xl" />,
    activities: [
      "Music",
      "Dance",
      "Theatre",
      "Painting and drawing",
      "Arts and crafts",
      "Creative writing",
      "Creative activities in any field",
    ],
  },
  {
    id: "technology-making",
    title: "Technology & Making",
    desc: "Computer games, apps, LEGO, electronics, DIY inventions and cooking",
    image: "/find_opp/03_lego_build.avif",
    badgeBg: "bg-emerald-100 text-emerald-700",
    icon: <MdPrecisionManufacturing className="text-xl" />,
    activities: [
      "Computer games development",
      "App development",
      "LEGO",
      "Electronics",
      "DIY projects and inventions",
      "Cooking and food",
    ],
  },
  {
    id: "reading-communication",
    title: "Reading & Communication",
    desc: "Reading to children or seniors, book clubs, storytelling and publishing",
    image: "/find_opp/04_reading_girl.avif",
    badgeBg: "bg-purple-100 text-purple-700",
    icon: <MdOutlineMenuBook className="text-xl" />,
    activities: [
      "Reading to children",
      "Reading to seniors",
      "Book clubs",
      "Storytelling",
      "Writing and publishing",
    ],
  },
  {
    id: "discovery-exploration",
    title: "Discovery & Exploration",
    desc: "Science experiments, nature exploration, working models and problem-solving",
    image: "/find_opp/05_magnifier_nature.avif",
    badgeBg: "bg-sky-100 text-sky-700",
    icon: <MdOutlineScience className="text-xl" />,
    activities: [
      "Science experiments",
      "Nature exploration",
      "Discover and learn",
      "Hands-on projects",
      "Build working models",
      "Problem-solving and innovation",
      "Other interests or talents",
    ],
  },
];

// ─── 2. What can you share? ─────────────────────────────────────────────────
const contributionWays = [
  "I can teach or guide others",
  "I can participate and engage in activities",
  "I can create or organise activities and projects",
  "A combination of these",
  "I need a company to play a game( eg. Badminton)",
];

const experienceOptions = [
  "Professional experience",
  "Teaching or mentoring",
  "Personal interest or hobby",
  "Practical knowledge and life experience",
  "I am willing to learn and explore",
];

// ─── 3. Who would you like to connect with? ─────────────────────────────────
const connectWithOptions = [
  {
    id: "Children",
    title: "Children",
    icon: <FaChild className="text-xl" />,
    color: "border-sky-200 bg-sky-50/70 text-sky-900",
    activeColor: "border-sky-500 bg-sky-100/80 text-sky-950 ring-2 ring-sky-300",
  },
  {
    id: "Teenagers",
    title: "Teenagers",
    icon: <FaUserGraduate className="text-xl" />,
    color: "border-indigo-200 bg-indigo-50/70 text-indigo-900",
    activeColor: "border-indigo-500 bg-indigo-100/80 text-indigo-950 ring-2 ring-indigo-300",
  },
  {
    id: "Adults",
    title: "Adults",
    icon: <FaHandsHelping className="text-xl" />,
    color: "border-emerald-200 bg-emerald-50/70 text-emerald-900",
    activeColor: "border-emerald-500 bg-emerald-100/80 text-emerald-950 ring-2 ring-emerald-300",
  },
  {
    id: "Seniors",
    title: "Seniors",
    icon: <MdElderly className="text-2xl" />,
    color: "border-purple-200 bg-purple-50/70 text-purple-900",
    activeColor: "border-purple-500 bg-purple-100/80 text-purple-950 ring-2 ring-purple-300",
  },
  {
    id: "Families / mixed age groups",
    title: "Families / mixed age groups",
    icon: <FaUserFriends className="text-xl" />,
    color: "border-amber-200 bg-amber-50/70 text-amber-900",
    activeColor: "border-amber-500 bg-amber-100/80 text-amber-950 ring-2 ring-amber-300",
  },
];

// Age-category mapping for Find Opportunity services
const AGE_CATEGORY_ALLOWED_INTERESTS = {
  Children: [
    "Badminton",
    "Tennis",
    "Swimming",
    "Outdoor games",
    "Chess",
    "Ludo and other indoor games",
    "Jigsaw puzzles",
    "3D puzzles",
    "Mathematical and logic puzzles",
    "Card games",
    "Music",
    "Dance",
    "Theatre",
    "Painting and drawing",
    "Arts and crafts",
    "Creative writing",
    "Creative activities in any field",
    "Computer games development",
    "LEGO",
    "Electronics",
    "DIY projects and inventions",
    "Cooking and food",
    "Reading to children",
    "Storytelling",
    "Science experiments",
    "Nature exploration",
    "Discover and learn",
    "Hands-on projects",
    "Build working models",
    "Problem-solving and innovation",
    "Other interests or talents",
  ],
  Teenagers: [
    "Badminton",
    "Tennis",
    "Swimming",
    "Outdoor games",
    "Chess",
    "Jigsaw puzzles",
    "3D puzzles",
    "Mathematical and logic puzzles",
    "Card games",
    "Music",
    "Dance",
    "Theatre",
    "Painting and drawing",
    "Arts and crafts",
    "Creative writing",
    "Creative activities in any field",
    "Computer games development",
    "App development",
    "LEGO",
    "Electronics",
    "DIY projects and inventions",
    "Cooking and food",
    "Book clubs",
    "Storytelling",
    "Writing and publishing",
    "Science experiments",
    "Nature exploration",
    "Discover and learn",
    "Hands-on projects",
    "Build working models",
    "Problem-solving and innovation",
    "Other interests or talents",
  ],
  Adults: [
    "Badminton",
    "Tennis",
    "Swimming",
    "Outdoor games",
    "Chess",
    "Jigsaw puzzles",
    "Mathematical and logic puzzles",
    "Card games",
    "Music",
    "Dance",
    "Theatre",
    "Painting and drawing",
    "Arts and crafts",
    "Creative writing",
    "Creative activities in any field",
    "Computer games development",
    "App development",
    "Electronics",
    "DIY projects and inventions",
    "Cooking and food",
    "Book clubs",
    "Storytelling",
    "Writing and publishing",
    "Nature exploration",
    "Discover and learn",
    "Problem-solving and innovation",
    "Other interests or talents",
  ],
  Seniors: [
    "Chess",
    "Ludo and other indoor games",
    "Jigsaw puzzles",
    "3D puzzles",
    "Mathematical and logic puzzles",
    "Card games",
    "Music",
    "Painting and drawing",
    "Arts and crafts",
    "Creative writing",
    "Creative activities in any field",
    "Electronics",
    "Cooking and food",
    "Reading to seniors",
    "Book clubs",
    "Storytelling",
    "Writing and publishing",
    "Nature exploration",
    "Discover and learn",
    "Other interests or talents",
  ],
};

// ─── 4. Discover new opportunities ──────────────────────────────────────────
const discoveryGoals = [
  "Share my knowledge and experience",
  "Engage meaningfully with others",
  "Help children learn and grow",
  "Connect with and support seniors",
  "Pursue my hobbies and interests",
  "Learn from other people",
  "Earn through my skills and time",
  "Volunteer and contribute to society",
];

// ─── 5 & 6. Availability & Engagement Options ───────────────────────────────
const participationModes = ["In person", "Online", "Both"];

const engagementFrequencies = ["Regular engagement", "Occasional / flexible"];

const preferredDaysOptions = ["Weekdays", "Weekends", "Flexible"];

const timeContributionOptions = [
  "Under 2 hours per week",
  "2–4 hours per week",
  "4–8 hours per week",
  "More than 8 hours per week",
  "Flexible",
];

const paymentPreferences = [
  "Paid opportunities",
  "Volunteer opportunities",
  "Open to both",
];

const getStoredUser = () => {
  try {
    const raw = localStorage.getItem("user");
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
};

const getUserStorageKey = (user) => {
  if (!user) return null;
  return String(
    user.id || user.phoneNumber || user.email || user.emailId || "default"
  );
};

const checkIsCareGiverProfile = (user, selectedUserType) => {
  if (!user && !selectedUserType) return false;
  const roles = [];
  if (selectedUserType) roles.push(selectedUserType);
  if (user?.selectedRole) roles.push(user.selectedRole);
  if (Array.isArray(user?.userTypes)) {
    user.userTypes.forEach((t) => {
      roles.push(typeof t === "string" ? t : t?.roleName);
    });
  }
  return roles.some((r) => {
    const normalized = String(r || "").toLowerCase();
    return (
      normalized === "care giver" ||
      normalized === "caregiver" ||
      normalized === "both"
    );
  });
};

function FindJob() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const summaryRef = useRef(null);
  const isLoggedIn = useSelector((state) => state.login.login);

  const [currentUser, setCurrentUser] = useState(() => getStoredUser());
  const [selectedUserType, setSelectedUserType] = useState(() =>
    localStorage.getItem("selectedUserType")
  );
  const isCareGiver =
    isLoggedIn && checkIsCareGiverProfile(currentUser, selectedUserType);

  // Auth & Edit state
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [roleWarning, setRoleWarning] = useState("");
  const [formError, setFormError] = useState("");
  const [hasSavedForm, setHasSavedForm] = useState(false);
  const [isEditing, setIsEditing] = useState(true);
  const [lastSavedAt, setLastSavedAt] = useState(null);

  // Step 1 state
  const [customOtherInterest, setCustomOtherInterest] = useState("");

  // Step 2 state
  const [selectedContributions, setSelectedContributions] = useState([]);
  const [selectedExperiences, setSelectedExperiences] = useState([]);
  const [experienceDetails, setExperienceDetails] = useState("");


  const [selectionsByAge, setSelectionsByAge] = useState({ Children: [] });
  const connectWith = Object.keys(selectionsByAge);
  const selectedInterests = [...new Set(Object.values(selectionsByAge).flat())];

  // Step 4 state
  const [selectedGoals, setSelectedGoals] = useState([]);

  // Step 5 & 6 state
  const [participationMode, setParticipationMode] = useState("Both");
  const [engagementType, setEngagementType] = useState("Regular engagement");
  const [preferredDays, setPreferredDays] = useState("Flexible");
  const [timeContribution, setTimeContribution] = useState("2–4 hours per week");
  const [paymentPreference, setPaymentPreference] = useState("Open to both");

  // Submission feedback state
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [savedSearchNotice, setSavedSearchNotice] = useState(null);



  const applyFormSnapshot = (saved) => {
    if (!saved) return;
    if (saved.selectionsByAge) {
      setSelectionsByAge(saved.selectionsByAge);
    } else if (Array.isArray(saved.connectWith)) {
      setSelectionsByAge(Object.fromEntries(saved.connectWith.map((age) => [
        age,
        (saved.selectedInterests || []).filter((a) => activitiesForAge(age).includes(a)),
      ])));
    }
    if (typeof saved.customOtherInterest === "string")
      setCustomOtherInterest(saved.customOtherInterest);
    if (Array.isArray(saved.selectedContributions))
      setSelectedContributions(saved.selectedContributions);
    if (Array.isArray(saved.selectedExperiences))
      setSelectedExperiences(saved.selectedExperiences);
    if (typeof saved.experienceDetails === "string")
      setExperienceDetails(saved.experienceDetails);
    if (Array.isArray(saved.selectedGoals)) setSelectedGoals(saved.selectedGoals);
    if (saved.participationMode) setParticipationMode(saved.participationMode);
    if (saved.engagementType) setEngagementType(saved.engagementType);
    if (saved.preferredDays) setPreferredDays(saved.preferredDays);
    if (saved.timeContribution) setTimeContribution(saved.timeContribution);
    if (saved.paymentPreference) setPaymentPreference(saved.paymentPreference);
    if (saved.updatedAt) setLastSavedAt(saved.updatedAt);
  };

  const loadSavedFormForUser = (user) => {
    const userKey = getUserStorageKey(user);
    if (!userKey) return null;
    try {
      const raw = localStorage.getItem(`careGiverOpportunityForm_${userKey}`);
      if (raw) return JSON.parse(raw);
      if (user?.opportunityForm) return user.opportunityForm;
    } catch {
      return null;
    }
    return null;
  };

  // Load saved Care Giver form details on mount / auth change
  useEffect(() => {
    const user = getStoredUser();
    const role = localStorage.getItem("selectedUserType");
    setCurrentUser(user);
    setSelectedUserType(role);

    if (!isLoggedIn || !user) {
      setHasSavedForm(false);
      setIsEditing(false);
      return;
    }

    const canFill = checkIsCareGiverProfile(user, role);
    if (!canFill) {
      setIsEditing(false);
      return;
    }

    const saved = loadSavedFormForUser(user);
    const lastSearch = loadCareGiverSearchPreferences(user);
    if (saved) {
      applyFormSnapshot(saved);
      setHasSavedForm(true);
      setIsEditing(false);
    } else if (lastSearch) {
      applyFormSnapshot(lastSearch);
      setHasSavedForm(false);
      setIsEditing(true);
    } else {
      setHasSavedForm(false);
      setIsEditing(true);
    }

    if (lastSearch?.hadNoResults) {
      setSavedSearchNotice(lastSearch);
    } else {
      setSavedSearchNotice(null);
    }
  }, [isLoggedIn]);

  // Guard every interactive action: guests see Register/Login prompt;
  // Care Receiver-only users see a role notice; saved Care Givers must click Edit first.
  const ensureCanEdit = () => {
    if (!isLoggedIn) {
      setShowAuthModal(true);
      return false;
    }
    if (!isCareGiver) {
      setRoleWarning(
        "This form is for Care Giver profiles (or users registered as Both). Your current profile is Care Receiver."
      );
      return false;
    }
    if (!isEditing) {
      setFormError(
        'Your service details are currently saved. Click "Edit Details" to make changes.'
      );
      return false;
    }
    setFormError("");
    setRoleWarning("");
    return true;
  };

  const toggleItem = (list, setList, value) => {
    if (!ensureCanEdit()) return;

    setList((prev) =>
      prev.includes(value)
        ? prev.filter((item) => item !== value)
        : [...prev, value]
    );
  };


  const handleSingleSelect = (setter, value) => {
    if (!ensureCanEdit()) return;
    setter(value);
  };

  const handleTextChange = (setter, value) => {
    if (!ensureCanEdit()) return;
    setter(value);
  };

  const buildCurrentPayload = () => ({
    connectWith,
    selectionsByAge,
    selectedInterests,
    customOtherInterest,
    selectedContributions,
    selectedExperiences,
    experienceDetails,
    selectedGoals,
    participationMode,
    engagementType,
    preferredDays,
    timeContribution,
    paymentPreference,
    updatedAt: new Date().toISOString(),
  });

  const handleSaveDetails = () => {
    if (!isLoggedIn) {
      setShowAuthModal(true);
      return;
    }
    if (!isCareGiver) {
      setRoleWarning(
        "Only Care Giver (or Both) profiles can save service details on Find Opportunity."
      );
      return;
    }
    if (!isEditing) {
      setIsEditing(true);
      setIsSubmitted(false);
      setFormError("");
      return;
    }

    if (
      selectedInterests.length === 0 &&
      selectedContributions.length === 0 &&
      selectedExperiences.length === 0 &&
      !experienceDetails.trim()
    ) {
      setFormError(
        "Please select at least one interest, contribution, or experience detail before saving."
      );
      return;
    }

    const payload = buildCurrentPayload();
    const user = getStoredUser();
    const userKey = getUserStorageKey(user);

    if (userKey) {
      localStorage.setItem(
        `careGiverOpportunityForm_${userKey}`,
        JSON.stringify(payload)
      );
    }

    if (user) {
      const updatedUser = { ...user, opportunityForm: payload };
      localStorage.setItem("user", JSON.stringify(updatedUser));
      setCurrentUser(updatedUser);
      dispatch(updateProfile(updatedUser));
      saveCareGiverToDirectory(updatedUser, payload);

      // Sync with registeredUsers if present
      try {
        const registeredUsers = JSON.parse(
          localStorage.getItem("registeredUsers") || "[]"
        );
        const updatedList = registeredUsers.map((u) =>
          String(u.id) === String(user.id) ||
            (u.phoneNumber && u.phoneNumber === user.phoneNumber)
            ? { ...u, opportunityForm: payload }
            : u
        );
        localStorage.setItem("registeredUsers", JSON.stringify(updatedList));
      } catch {
        // Ignore storage parse issues
      }
    }

    setLastSavedAt(payload.updatedAt);
    setHasSavedForm(true);
    setIsEditing(false);
    setIsSubmitted(true);
    setFormError("");

    setTimeout(() => {
      summaryRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 100);
  };

  const handleCancelEdit = () => {
    const saved = loadSavedFormForUser(currentUser);
    if (saved) {
      applyFormSnapshot(saved);
    }
    setIsEditing(false);
    setFormError("");
  };

  const handleDiscoverMatches = () => {
    if (!isLoggedIn) {
      setShowAuthModal(true);
      return;
    }
    const payload = buildCurrentPayload();
    saveCareGiverSearchPreferences(currentUser, payload);
    navigate("/matches", {
      state: {
        mode: "find-opportunity",
        ...payload,
      },
    });
  };

  return (
    <DiscoveryPageShell>
      {/* ══════════════════════════════════════════════════════════════
          HERO HEADER & VALUE BANNER
          ══════════════════════════════════════════════════════════════ */}
      <DiscoveryHero
        badgeText="CareNearn — Find Opportunity"
        eyebrowNote="A Nurturer registration and opportunity discovery form"
        title="Share. Connect. Discover."
        highlightSubtitle="Your experience can make a difference."
        description={
          <div className="space-y-4">
            <p>
              Everyone has something valuable to share. Tell us what you enjoy, or jump straight in to check Care Receivers looking for support.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={handleDiscoverMatches}
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#E8436E] to-rose-500 hover:from-[#d6335d] hover:to-rose-600 px-6 py-2.5 text-xs sm:text-sm font-bold text-white shadow-md shadow-rose-500/25 hover:shadow-lg transition-all cursor-pointer active:scale-95 group"
              >
                <FaUserFriends className="text-sm" />
                <span>Check Care Receivers</span>
                <FaArrowRight className="text-xs group-hover:translate-x-0.5 transition-transform" />
              </button>
              <button
                type="button"
                onClick={() => {
                  const el = document.getElementById("opportunity-form-start");
                  if (el) el.scrollIntoView({ behavior: "smooth" });
                }}
                className="inline-flex items-center gap-2 rounded-full bg-white hover:bg-rose-50 border border-rose-200 px-5 py-2.5 text-xs sm:text-sm font-bold text-[#112540] shadow-2xs transition-all cursor-pointer"
              >
                <span>Set Your Preferences</span>
              </button>
            </div>
          </div>
        }
      />

      {/* ══════════════════════════════════════════════════════════════
          ACCESS / PROFILE / SAVED STATUS BANNERS
          ══════════════════════════════════════════════════════════════ */}
      {!isLoggedIn && (
        <div className="bg-amber-50/90 border border-amber-200 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-start gap-3">
            <FaInfoCircle className="text-amber-600 text-lg mt-0.5 shrink-0" />
            <div className="text-xs sm:text-sm text-amber-950">
              <p className="font-bold">View-Only Mode</p>
              <p className="text-amber-800">
                You can browse this page as a guest. To fill out and save your Care Giver service details, please register or log in.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => navigate("/register")}
              className="px-4 py-2 rounded-full bg-[#E8436E] text-white text-xs font-bold hover:bg-[#d6335d] transition-colors cursor-pointer"
            >
              Register
            </button>
            <button
              type="button"
              onClick={() => navigate("/login")}
              className="px-4 py-2 rounded-full border border-amber-300 bg-white text-amber-950 text-xs font-semibold hover:bg-amber-100/60 transition-colors cursor-pointer"
            >
              Login
            </button>
          </div>
        </div>
      )}

      {isLoggedIn && !isCareGiver && (
        <div className="bg-sky-50 border border-sky-200 rounded-2xl p-4 sm:p-5 flex items-start gap-3">
          <FaInfoCircle className="text-sky-600 text-lg mt-0.5 shrink-0" />
          <div className="text-xs sm:text-sm text-sky-950">
            <p className="font-bold">Care Receiver Profile Active</p>
            <p className="text-sky-800">
              {roleWarning ||
                "The Find Opportunity service form is for Care Giver (or Both) profiles. You can view this page, or visit Find Care to request care services."}
            </p>
          </div>
        </div>
      )}

      {isLoggedIn && isCareGiver && hasSavedForm && (
        <div className="bg-emerald-50/90 border border-emerald-200 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-start gap-3">
            <FaCheckCircle className="text-emerald-600 text-lg mt-0.5 shrink-0" />
            <div className="text-xs sm:text-sm text-emerald-950">
              <p className="font-bold">
                {isEditing
                  ? "Editing Your Saved Service Details"
                  : "Your Care Giver Service Details Are Saved"}
              </p>
              <p className="text-emerald-800">
                {lastSavedAt
                  ? `Last saved on ${new Date(lastSavedAt).toLocaleString()}.`
                  : "Your service preferences are saved."}{" "}
                {isEditing
                  ? "Update any fields below and click Save Changes."
                  : "You can edit your details anytime."}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            {isEditing ? (
              <>
                <button
                  type="button"
                  onClick={handleSaveDetails}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-700 transition-colors cursor-pointer"
                >
                  <FaSave className="text-xs" />
                  <span>Save Changes</span>
                </button>
                <button
                  type="button"
                  onClick={handleCancelEdit}
                  className="px-4 py-2 rounded-full border border-slate-300 bg-white text-slate-700 text-xs font-semibold hover:bg-slate-50 transition-colors cursor-pointer"
                >
                  Cancel
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setIsEditing(true);
                  setIsSubmitted(false);
                  setFormError("");
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#112540] text-white text-xs font-bold hover:bg-[#1b365d] transition-colors cursor-pointer"
              >
                <FaEdit className="text-xs" />
                <span>Edit Details</span>
              </button>
            )}
          </div>
        </div>
      )}

      {formError && (
        <div className="bg-rose-50 border border-rose-200 text-rose-800 rounded-2xl px-4 py-3 text-xs sm:text-sm font-medium">
          {formError}
        </div>
      )}

      {isLoggedIn && isCareGiver && savedSearchNotice && (() => {
        const autoMatches = findMatchesForSavedCareGiverSearch(savedSearchNotice);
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
                  ? `${autoMatches.length} New Care Receiver Match${
                      autoMatches.length === 1 ? "" : "es"
                    } Found for Your Saved Search!`
                  : "Previous Care Receiver Search Saved"}
              </p>
              <p className={hasNewMatches ? "text-emerald-800" : "text-teal-800"}>
                {hasNewMatches
                  ? "A Care Receiver matching your previously saved search preferences is now available."
                  : "Your last search had no matching Care Receivers, so we saved your preferences. Check again anytime for newly registered Care Receivers."}
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                applyFormSnapshot(savedSearchNotice);
                navigate("/matches", {
                  state: {
                    mode: "find-opportunity",
                    ...savedSearchNotice,
                  },
                });
              }}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-white text-xs font-bold transition-colors cursor-pointer shrink-0 ${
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
        );
      })()}

      {/* ══════════════════════════════════════════════════════════════
          1 & 2. WHO WOULD YOU LIKE TO CONNECT WITH? & WHAT DO YOU ENJOY?
          ══════════════════════════════════════════════════════════════ */}
      <div id="opportunity-form-start" className="space-y-8 sm:space-y-10">
        <AgeServiceSelector
        value={selectionsByAge}
        onChange={setSelectionsByAge}
        canEdit={ensureCanEdit}
        otherText={customOtherInterest}
        onOtherTextChange={(v) => handleTextChange(setCustomOtherInterest, v)}
      />
      </div>
      {/* ══════════════════════════════════════════════════════════════
          3. AVAILABILITY AND PREFERENCES
          ══════════════════════════════════════════════════════════════ */}
                    < DiscoveryStepCard
        stepNumber={3}
                  badgeVariant="teal"
                  title="Availability and preferences"
                  subtitle="Choose how you would like to participate and connect."
                  rightBadge={
                    <span className="text-xs font-bold px-3.5 py-1.5 rounded-full bg-[#edf7f6] text-teal-800 border border-teal-200/80">
                      Mode: {participationMode}
                    </span>
                  }
                >
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
                    {participationModes.map((mode) => {
                      const isSelected = participationMode === mode;
                      const meta =
                        mode === "In person"
                          ? {
                            icon: <FaMapMarkerAlt className="text-base" />,
                            desc: "Meet nearby families and community members face-to-face.",
                          }
                          : mode === "Online"
                            ? {
                              icon: <FaLaptop className="text-base" />,
                              desc: "Connect virtually from anywhere via video sessions.",
                            }
                            : {
                              icon: <FaGlobe className="text-base" />,
                              desc: "Open to both local in-person and online sessions.",
                            };

                      return (
              <button
                key={mode}
                type="button"
                onClick={() => handleSingleSelect(setParticipationMode, mode)}
                className={`w-full text-left p-4 rounded-2xl border-2 transition-all duration-200 cursor-pointer flex items-start justify-between gap-3 ${
                  isSelected
                    ? "bg-[#edf7f6] border-teal-500 text-teal-950 ring-2 ring-teal-200/80 shadow-xs"
                    : "bg-slate-50/80 border-slate-200/80 text-slate-700 hover:bg-white hover:border-teal-300"
                }`}
              >
                <div className="flex items-start gap-3 min-w-0">
                  <span
                    className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                      isSelected
                        ? "bg-teal-600 text-white"
                        : "bg-teal-50 text-teal-700 border border-teal-100"
                    }`}
                  >
                    {meta.icon}
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-[#112540] leading-snug">
                      {mode}
                    </p>
                    <p className="text-xs text-slate-600 leading-snug mt-0.5">
                      {meta.desc}
                    </p>
                  </div>
                </div>
                  {isSelected && (
                    <span className="w-5 h-5 rounded-full bg-teal-600 text-white flex items-center justify-center text-[10px] shrink-0 mt-0.5">
                      <FaCheck />
                    </span>
                  )}
                </button>
              );
            })}
          </div>

        <div className="p-3.5 rounded-2xl bg-[#edf7f6] border border-teal-100 text-xs text-teal-900 leading-snug">
          📍 Choose online to connect from anywhere, in person to meet nearby families, or both for maximum flexibility.
        </div>
      </DiscoveryStepCard>

      {/* ══════════════════════════════════════════════════════════════
          4 & 5. ENGAGEMENT & DISCOVER OPPORTUNITIES
          ══════════════════════════════════════════════════════════════ */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <DiscoveryStepCard
          stepNumber={4}
          badgeVariant="rose"
          title="Engagement"
          subtitle="Schedule, hours & payment preference"
          className="lg:col-span-7"
        >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {/* Engagement Type */}
                <div className="space-y-2 p-3.5 rounded-2xl bg-slate-50/70 border border-slate-100">
                  <label className="text-[11px] font-bold text-slate-500 uppercase tracking-[0.15em] flex items-center gap-1.5">
                    <FaCalendarAlt className="text-[#E8436E]" />
                    <span>Engagement Type</span>
                  </label>
                  <div className="flex flex-wrap gap-1.5">
                    {engagementFrequencies.map((freq) => {
                      const isSelected = engagementType === freq;
                      return (
                        <button
                          key={freq}
                          type="button"
                          onClick={() => handleSingleSelect(setEngagementType, freq)}
                          className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer border ${isSelected
                            ? "bg-[#E8436E] text-white border-[#E8436E] shadow-sm shadow-rose-500/20"
                        : "bg-white text-slate-700 border-slate-200/80 hover:bg-rose-50 hover:border-rose-200"
                        }`}
                    >
                    {freq}
                  </button>
                  );
                })}
                </div>
              </div>

              {/* Preferred Days */}
                <div className="space-y-2 p-3.5 rounded-2xl bg-slate-50/70 border border-slate-100">
                  <label className="text-[11px] font-bold text-slate-500 uppercase tracking-[0.15em] flex items-center gap-1.5">
                    <FaCalendarAlt className="text-teal-600" />
                    <span>Preferred days</span>
                  </label>
                  <div className="flex flex-wrap gap-1.5">
                    {preferredDaysOptions.map((day) => {
                      const isSelected = preferredDays === day;
                      return (
                        <button
                          key={day}
                          type="button"
                          onClick={() => handleSingleSelect(setPreferredDays, day)}
                          className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer border ${isSelected
                            ? "bg-teal-600 text-white border-teal-600 shadow-sm shadow-teal-600/20"
                        : "bg-white text-slate-700 border-slate-200/80 hover:bg-teal-50 hover:border-teal-200"
                        }`}
                    >
                    {day}
                  </button>
                  );
                })}
                </div>
              </div>

              {/* Time you can contribute */}
                <div className="space-y-2 p-3.5 rounded-2xl bg-slate-50/70 border border-slate-100">
                  <label className="text-[11px] font-bold text-slate-500 uppercase tracking-[0.15em] flex items-center gap-1.5">
                    <FaClock className="text-[#E8436E]" />
                    <span>Time you can contribute</span>
                  </label>
                  <div className="flex flex-wrap gap-1.5">
                    {timeContributionOptions.map((time) => {
                      const isSelected = timeContribution === time;
                      return (
                        <button
                          key={time}
                          type="button"
                          onClick={() => handleSingleSelect(setTimeContribution, time)}
                          className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer border ${isSelected
                            ? "bg-[#112540] text-white border-[#112540] shadow-xs"
                        : "bg-white text-slate-700 border-slate-200/80 hover:bg-slate-100"
                        }`}
                    >
                    {time}
                  </button>
                  );
                })}
                </div>
              </div>

              {/* Payment preference */}
                <div className="space-y-2 p-3.5 rounded-2xl bg-slate-50/70 border border-slate-100">
                  <label className="text-[11px] font-bold text-slate-500 uppercase tracking-[0.15em] flex items-center gap-1.5">
                    <FaRupeeSign className="text-teal-600" />
                    <span>Payment preference</span>
                  </label>
                  <div className="flex flex-wrap gap-1.5">
                    {paymentPreferences.map((pref) => {
                      const isSelected = paymentPreference === pref;
                      return (
                        <button
                          key={pref}
                          type="button"
                          onClick={() => handleSingleSelect(setPaymentPreference, pref)}
                          className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer border ${isSelected
                            ? "bg-[#E8436E] text-white border-[#E8436E] shadow-sm shadow-rose-500/20"
                        : "bg-white text-slate-700 border-slate-200/80 hover:bg-rose-50 hover:border-rose-200"
                        }`}
                    >
                    {pref}
                  </button>
                  );
                })}
                </div>
              </div>
            </div>
        </DiscoveryStepCard>

        <DiscoveryStepCard
          stepNumber={5}
          badgeVariant="navy"
          title="Discover new opportunities"
          subtitle="Suggest activities beyond your selected skills."
          className="lg:col-span-5"
        >
          <div className="space-y-2 max-h-[340px] overflow-y-auto pr-1">
            {discoveryGoals.map((goal) => {
              const isSelected = selectedGoals.includes(goal);
              return (
                <button
                  key={goal}
                  type="button"
                  onClick={() => toggleItem(selectedGoals, setSelectedGoals, goal)}
                  className={`w-full flex items-center justify-between gap-2 text-left p-2.5 rounded-xl border text-xs transition-all duration-200 cursor-pointer ${isSelected
                    ? "bg-[#edf7f6] border-teal-400 text-teal-950 font-bold ring-1 ring-teal-200"
                    : "bg-slate-50/80 border-slate-200/80 text-slate-700 hover:bg-rose-50/50 hover:border-rose-200"
                    }`}
                >
                  <span className="leading-snug">{goal}</span>
                  {isSelected && (
                    <span className="w-4 h-4 rounded-full bg-teal-600 text-white flex items-center justify-center text-[9px] shrink-0">
                      <FaCheck />
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </DiscoveryStepCard>
      </div >

      {/* ══════════════════════════════════════════════════════════════
          6. WHAT CAN YOU SHARE? & YOUR EXPERIENCE
          ══════════════════════════════════════════════════════════════ */}
      < DiscoveryStepCard
        stepNumber={6}
        badgeVariant="rose"
        title="What can you share?"
        subtitle="There are different ways to contribute. Choose what best describes you."
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Contribution Options */}
          <div className="space-y-3">
            <p className="text-[11px] font-bold text-slate-500 uppercase tracking-[0.15em]">
              Ways to Contribute
            </p>
            <div className="space-y-2.5">
              {contributionWays.map((way) => {
                const isSelected = selectedContributions.includes(way);
                return (
                  <label
                    key={way}
                    className={`flex items-center justify-between gap-3 p-3.5 rounded-2xl border transition-all duration-200 cursor-pointer ${isSelected
                      ? "bg-rose-50/80 border-rose-400 text-[#112540] font-semibold ring-2 ring-rose-200/80"
                      : "bg-slate-50/80 border-slate-200/80 text-slate-700 hover:bg-slate-100/80"
                      }`}
                  >
                    <span className="text-xs sm:text-sm leading-snug">{way}</span>
                    <input
                      type="checkbox"
                      checked={isSelected}
                      onChange={() =>
                        toggleItem(selectedContributions, setSelectedContributions, way)
                      }
                      className="w-4 h-4 rounded text-[#E8436E] focus:ring-rose-500 accent-[#E8436E] cursor-pointer shrink-0"
                    />
                  </label>
                );
              })}
            </div>
          </div>

          {/* Your Experience (Fill in the form) */}
          <div className="space-y-3">
            <p className="text-[11px] font-bold text-slate-500 uppercase tracking-[0.15em]">
              Your Experience (Fill in the form)
            </p>
            <div className="space-y-2">
              {experienceOptions.map((exp) => {
                const isSelected = selectedExperiences.includes(exp);
                return (
                  <label
                    key={exp}
                    className={`flex items-center justify-between gap-3 p-3 rounded-2xl border transition-all duration-200 cursor-pointer ${isSelected
                      ? "bg-[#edf7f6] border-teal-400 text-teal-950 font-semibold ring-2 ring-teal-200/80"
                      : "bg-slate-50/80 border-slate-200/80 text-slate-700 hover:bg-slate-100/80"
                      }`}
                  >
                    <span className="text-xs sm:text-sm leading-snug">{exp}</span>
                    <input
                      type="checkbox"
                      checked={isSelected}
                      onChange={() =>
                        toggleItem(selectedExperiences, setSelectedExperiences, exp)
                      }
                      className="w-4 h-4 rounded text-teal-600 focus:ring-teal-500 accent-teal-600 cursor-pointer shrink-0"
                    />
                  </label>
                );
              })}
            </div>

            <textarea
              rows={3}
              value={experienceDetails}
              onChange={(e) => handleTextChange(setExperienceDetails, e.target.value)}
              placeholder="Briefly describe your background, hobbies, or what you'd love to share..."
              className="w-full px-4 py-3 text-xs sm:text-sm rounded-2xl border border-slate-200 bg-slate-50/80 focus:bg-white focus:outline-none focus:ring-2 focus:ring-rose-400 focus:border-transparent transition-all resize-none"
            />
          </div>
        </div>
      </DiscoveryStepCard >

      {/* ══════════════════════════════════════════════════════════════
          OPPORTUNITY DISCOVERY CTA BAR
          ══════════════════════════════════════════════════════════════ */}
      <DiscoveryCtaBar
        badgeText="Your Care Giver Service Profile"
        title={
          !isLoggedIn
            ? "Ready to share your care services?"
            : !isCareGiver
              ? "Care Giver Service Profile"
              : isEditing
                ? hasSavedForm
                  ? "Update your Care Giver service details"
                  : "Save your Care Giver service details"
                : "Your Care Giver service details are saved"
        }
        description={
          !isLoggedIn
            ? "Register or log in as a Care Giver to save your interests, availability, and find matching Care Receivers."
            : isEditing
              ? "Save all your selected services, availability, and experience, or find matching Care Receivers right away."
              : "Your saved service details are ready. Edit them anytime or discover matching Care Receivers."
        }
        ctaLabel={
          !isLoggedIn
            ? "Register / Login to Save"
            : !isCareGiver
              ? "Care Giver Profile Required"
              : isEditing
                ? hasSavedForm
                  ? "Save Changes"
                  : "Save Service Details"
                : "Edit Service Details"
        }
        onCtaClick={handleSaveDetails}
        secondaryCtaLabel={isLoggedIn && isCareGiver ? "Find Care Receivers" : undefined}
        onSecondaryCtaClick={handleDiscoverMatches}
        selectedLabel="Selected interests"
        selectedItems={selectedInterests}
        emptyMessage="No specific interests chosen yet. Select from Step 2 above."
        onRemoveItem={(act) => {
          if (!ensureCanEdit()) return;
          setSelectionsByAge((prev) => Object.fromEntries(
            Object.entries(prev).map(([age, list]) => [age, list.filter((a) => a !== act)])
          ));
        }}
      />

      <GroupExploreBanner />

      {/* ══════════════════════════════════════════════════════════════
          SUBMISSION CONFIRMATION SUMMARY (IF SAVED)
          ══════════════════════════════════════════════════════════════ */}
      {isSubmitted && (
        <section
          ref={summaryRef}
          className="bg-white rounded-[28px] p-6 sm:p-8 border border-emerald-200 shadow-sm space-y-4 animate-fadeIn"
        >
          <div className="flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center text-lg shrink-0">
              <FaCheckCircle />
            </div>
            <div className="space-y-1">
              <h3 className="font-serif-display text-xl font-bold text-[#112540]">
                Your Care Giver service details have been saved!
              </h3>
              <p className="text-xs sm:text-sm text-slate-600">
                We have saved your {selectedInterests.length} selected interests,{" "}
                {participationMode.toLowerCase()} participation preference,{" "}
                {timeContribution.toLowerCase()} availability, and{" "}
                {paymentPreference.toLowerCase()} preference.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            <button
              type="button"
              onClick={handleDiscoverMatches}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-gradient-to-r from-[#E8436E] to-rose-500 text-white font-bold text-xs sm:text-sm shadow-sm shadow-rose-500/20 hover:from-[#d6335d] hover:to-rose-600 transition-all cursor-pointer"
            >
              <span>Discover Matching Opportunities</span>
              <FaArrowRight className="text-xs" />
            </button>
            <button
              type="button"
              onClick={() => {
                setIsEditing(true);
                setIsSubmitted(false);
              }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-slate-200 text-slate-700 hover:bg-slate-50 font-semibold text-xs sm:text-sm transition-all cursor-pointer"
            >
              <FaEdit className="text-xs" />
              <span>Edit Details</span>
            </button>
          </div>
        </section>
      )}

      <AuthPromptModal
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
        title="Register to Offer Care Services"
        message="You can view the Find Opportunity page as a guest. To fill out and save your Care Giver service details, please register first—or log in if you have already signed up."
      />

      {/* ══════════════════════════════════════════════════════════════
          CLOSING PHILOSOPHY BANNER
          ══════════════════════════════════════════════════════════════ */}
      <DiscoveryPhilosophyBanner
        badgeText="The CareNearn Philosophy"
        title="CareNearn doesn't just find people for available opportunities. It discovers opportunities within people."
      />
    </DiscoveryPageShell >
  );
}

export default FindJob;


