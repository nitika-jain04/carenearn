import React, { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import {
  DiscoveryPageShell,
  DiscoveryHero,
  DiscoveryStepCard,
  SkillCategoryGrid,
  DiscoveryCtaBar,
  DiscoveryPhilosophyBanner,
} from "../components/CareDiscoveryTemplate";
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
} from "react-icons/fa";
import {
  MdOutlineMenuBook,
  MdOutlineScience,
  MdPalette,
  MdPrecisionManufacturing,
  MdElderly,
} from "react-icons/md";
import { IoExtensionPuzzle } from "react-icons/io5";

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

function FindJob() {
  const navigate = useNavigate();
  const summaryRef = useRef(null);

  // Step 1 state
  const [expandedCategory, setExpandedCategory] = useState("games-puzzles");
  const [selectedInterests, setSelectedInterests] = useState([]);
  const [customOtherInterest, setCustomOtherInterest] = useState("");

  // Step 2 state
  const [selectedContributions, setSelectedContributions] = useState([]);
  const [selectedExperiences, setSelectedExperiences] = useState([]);
  const [experienceDetails, setExperienceDetails] = useState("");

  // Step 3 state
  const [connectWith, setConnectWith] = useState(["Children"]);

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

  const toggleItem = (list, setList, value) => {
    setList((prev) =>
      prev.includes(value) ? prev.filter((item) => item !== value) : [...prev, value]
    );
  };

  const handleCategoryPictureClick = (catId) => {
    setExpandedCategory((prev) => (prev === catId ? null : catId));
  };

  const selectAllInCategory = (cat) => {
    setSelectedInterests((prev) => {
      const next = new Set(prev);
      cat.activities.forEach((act) => next.add(act));
      return Array.from(next);
    });
  };

  const clearCategoryActivities = (cat) => {
    setSelectedInterests((prev) =>
      prev.filter((act) => !cat.activities.includes(act))
    );
  };

  const handleSubmit = () => {
    navigate("/matches", {
      state: {
        mode: "find-opportunity",
        connectWith,
        selectedInterests,
        participationMode,
        engagementType,
        preferredDays,
        timeContribution,
        paymentPreference,
        selectedGoals,
        selectedContributions,
        selectedExperiences,
        experienceDetails,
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
        description="Everyone has something valuable to share. Tell us what you enjoy, and let us help you discover meaningful opportunities."
      />

      {/* ══════════════════════════════════════════════════════════════
          1. WHO WOULD YOU LIKE TO CONNECT WITH?
          ══════════════════════════════════════════════════════════════ */}
      <DiscoveryStepCard
        stepNumber={1}
        badgeVariant="rose"
        title="Who would you like to connect with?"
        subtitle="Select one or more groups you would enjoy engaging with."
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
          {connectWithOptions.map((opt) => {
            const isSelected = connectWith.includes(opt.id);
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => toggleItem(connectWith, setConnectWith, opt.id)}
                className={`flex flex-col text-left p-4 rounded-2xl border transition-all duration-200 cursor-pointer ${isSelected ? `${opt.activeColor} shadow-sm -translate-y-0.5` : opt.color
                  } hover:shadow-xs hover:-translate-y-0.5`}
              >
                <div className="flex items-center justify-between w-full mb-3">
                  <span className="p-2.5 rounded-xl bg-white/90 shadow-2xs">
                    {opt.icon}
                  </span>
                  {isSelected && (
                    <span className="w-5 h-5 rounded-full bg-[#112540] text-white flex items-center justify-center text-[10px] shadow-2xs">
                      <FaCheck />
                    </span>
                  )}
                </div>
                <h3 className="font-bold text-sm text-[#112540] leading-snug">
                  {opt.title}
                </h3>
              </button>
            );
          })}
        </div>
      </DiscoveryStepCard>

      {/* ══════════════════════════════════════════════════════════════
          2. WHAT DO YOU ENJOY?
          ══════════════════════════════════════════════════════════════ */}
      <DiscoveryStepCard
        stepNumber={2}
        badgeVariant="rose"
        title="What do you enjoy?"
        subtitle="Select all the interests, skills or activities you enjoy. You don't need to be an expert."
        rightBadge={
          <span className="text-xs font-bold px-3.5 py-1.5 rounded-full bg-rose-50 text-[#E8436E] border border-rose-200/80">
            {selectedInterests.length} interests selected
          </span>
        }
      >
        <SkillCategoryGrid
          categories={interestCategories}
          expandedCategory={expandedCategory}
          onCategoryClick={handleCategoryPictureClick}
          selectedItems={selectedInterests}
          onToggleItem={(act) =>
            toggleItem(selectedInterests, setSelectedInterests, act)
          }
          onSelectAll={selectAllInCategory}
          onClearCategory={clearCategoryActivities}
          customInputConfig={{
            categoryId: "discovery-exploration",
            triggerActivity: "Other interests or talents",
            value: customOtherInterest,
            onChange: setCustomOtherInterest,
            placeholder: "Tell us your other interests or talents...",
          }}
        />
      </DiscoveryStepCard>

      {/* ══════════════════════════════════════════════════════════════
          3, 4 & 5. AVAILABILITY, ENGAGEMENT & DISCOVER OPPORTUNITIES
          ══════════════════════════════════════════════════════════════ */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <DiscoveryStepCard
          stepNumber={3}
          badgeVariant="teal"
          title="Availability and preferences"
          subtitle="How would you like to participate?"
          className="lg:col-span-4 flex flex-col justify-between"
        >
          <div className="space-y-2.5">
            {participationModes.map((mode) => {
              const isSelected = participationMode === mode;
              return (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setParticipationMode(mode)}
                  className={`w-full text-left p-3.5 rounded-2xl border transition-all duration-200 cursor-pointer flex items-center justify-between text-xs sm:text-sm ${
                    isSelected
                      ? "bg-[#edf7f6] border-teal-400 text-teal-950 font-bold ring-2 ring-teal-200/80"
                      : "bg-slate-50/80 border-slate-200/80 text-slate-700 hover:bg-slate-100/80"
                  }`}
                >
                  <span>{mode}</span>
                  {isSelected && (
                    <span className="w-5 h-5 rounded-full bg-teal-600 text-white flex items-center justify-center text-[10px] shrink-0">
                      <FaCheck />
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          <div className="p-3.5 rounded-2xl bg-[#edf7f6] border border-teal-100 text-[11px] text-teal-900 leading-snug">
            📍 Choose online to connect from anywhere, in person to meet nearby families, or both for maximum flexibility.
          </div>
        </DiscoveryStepCard>

        <DiscoveryStepCard
          stepNumber={4}
          badgeVariant="rose"
          title="Engagement"
          subtitle="Schedule, hours & payment preference"
          className="lg:col-span-4"
        >
            <div className="space-y-4">
              {/* Engagement Type */}
                <div className="space-y-1.5">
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
                            onClick={() => setEngagementType(freq)}
                            className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer border ${isSelected
                                  ? "bg-[#E8436E] text-white border-[#E8436E] shadow-sm shadow-rose-500/20"
                                  : "bg-slate-50/80 text-slate-700 border-slate-200/80 hover:bg-rose-50 hover:border-rose-200"
                                }`}
                    >
                      {freq}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Preferred Days */}
            <div className="space-y-1.5">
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
                      onClick={() => setPreferredDays(day)}
                      className = {`px-3 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer border ${isSelected
                                ? "bg-teal-600 text-white border-teal-600 shadow-sm shadow-teal-600/20"
                                : "bg-slate-50/80 text-slate-700 border-slate-200/80 hover:bg-teal-50 hover:border-teal-200"
                              }`}
                          >
                            {day}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Time you can contribute */}
                    <div className="space-y-1.5">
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
                                onClick={() => setTimeContribution(time)}
                                className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer border ${isSelected
                                      ? "bg-[#112540] text-white border-[#112540] shadow-xs"
                                      : "bg-slate-50/80 text-slate-700 border-slate-200/80 hover:bg-slate-100"
                                    }`}
                    >
                      {time}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Payment preference */}
            <div className="space-y-1.5">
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
                      onClick={() => setPaymentPreference(pref)}
                              className = {`px-3 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer border ${isSelected
                                  ? "bg-[#E8436E] text-white border-[#E8436E] shadow-sm shadow-rose-500/20"
                                  : "bg-slate-50/80 text-slate-700 border-slate-200/80 hover:bg-rose-50 hover:border-rose-200"
                                }`
                            }
                    >
                              { pref }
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
                  className="lg:col-span-4"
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
  stepNumber = { 6}
  badgeVariant = "rose"
  title = "What can you share?"
  subtitle = "There are different ways to contribute. Choose what best describes you."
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
          onChange={(e) => setExperienceDetails(e.target.value)}
          placeholder="Briefly describe your background, hobbies, or what you'd love to share..."
          className="w-full px-4 py-3 text-xs sm:text-sm rounded-2xl border border-slate-200 bg-slate-50/80 focus:bg-white focus:outline-none focus:ring-2 focus:ring-rose-400 focus:border-transparent transition-all resize-none"
        />
      </div>
    </div>
              </DiscoveryStepCard >

  {/* ══════════════════════════════════════════════════════════════
          OPPORTUNITY DISCOVERY CTA BAR
          ══════════════════════════════════════════════════════════════ */}
    < DiscoveryCtaBar
  badgeText = "Your Nurturer Profile"
  title = "Ready to discover meaningful opportunities?"
  description = "CareNearn matches your interests, experience, availability, and goals with families and communities looking for someone like you."
  ctaLabel = "Discover Opportunities"
  onCtaClick = { handleSubmit }
  selectedLabel = "Selected interests"
  selectedItems = { selectedInterests }
  emptyMessage = "No specific interests chosen yet. Select from Step 1 above."
  onRemoveItem = {(act) =>
  toggleItem(selectedInterests, setSelectedInterests, act)
}
              />

{/* ══════════════════════════════════════════════════════════════
          SUBMISSION CONFIRMATION SUMMARY (IF SUBMITTED)
          ══════════════════════════════════════════════════════════════ */}
{
  isSubmitted && (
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
            Your Nurturer preferences are ready!
          </h3>
          <p className="text-xs sm:text-sm text-slate-600">
            We have captured your {selectedInterests.length} selected interests,{" "}
            {participationMode.toLowerCase()} participation preference,{" "}
            {timeContribution.toLowerCase()} availability, and{" "}
            {paymentPreference.toLowerCase()} preference.
          </p>
        </div>
      </div>

      <div className="flex flex-wrap gap-3 pt-2">
        <button
          type="button"
          onClick={() => navigate("/register")}
          className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-gradient-to-r from-[#E8436E] to-rose-500 text-white font-bold text-xs sm:text-sm shadow-sm shadow-rose-500/20 hover:from-[#d6335d] hover:to-rose-600 transition-all cursor-pointer"
        >
          <span>Complete Nurturer Registration</span>
          <FaArrowRight className="text-xs" />
        </button>
        <button
          type="button"
          onClick={() => setIsSubmitted(false)}
          className="px-5 py-2.5 rounded-full border border-slate-200 text-slate-600 hover:bg-slate-50 font-semibold text-xs sm:text-sm transition-all cursor-pointer"
        >
          Edit Preferences
        </button>
      </div>
    </section>
  )
}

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
