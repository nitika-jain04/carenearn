import React, { useState, useMemo } from "react";
import { useSelector } from "react-redux";
import AuthPromptModal from "../components/AuthPromptModal";
import {
  DiscoveryPageShell,
  DiscoveryHero,
  DiscoveryStepCard,
  DiscoveryPhilosophyBanner,
} from "../components/CareDiscoveryTemplate";
import {
  MIN_MEMBERS_FOR_PHONE_UNLOCK,
  loadCommunityGroups,
  createCommunityGroup,
  joinCommunityGroup,
  leaveCommunityGroup,
  getCurrentGroupMember,
} from "../data/communityGroups";
import {
  FaArrowRight,
  FaHeart,
  FaUsers,
  FaUserFriends,
  FaStar,
  FaPlus,
  FaBook,
  FaSearch,
  FaCalendarAlt,
  FaGraduationCap,
  FaCheckCircle,
  FaMapMarkerAlt,
  FaUnlockAlt,
} from "react-icons/fa";
import { MdGroups } from "react-icons/md";
import { TbBulbFilled } from "react-icons/tb";
import { IoMusicalNoteSharp } from "react-icons/io5";
import { FiLock, FiPhone } from "react-icons/fi";

// ─── 6 activity photo cards ──────────────────────────────────────────────────
const activityCards = [
  {
    categoryId: "companionship",
    title: "Companionship & Conversation",
    desc: "Talk, listen, share and connect.",
    image: "/find_opp/06_friends_conversation.avif",
    iconBg: "bg-sky-100",
    iconColor: "text-sky-600",
    icon: <FaUserFriends />,
  },
  {
    categoryId: "wellness",
    title: "Wellness & Recreation",
    desc: "Stay active, enjoy and have fun.",
    image: "/find_opp/everyone_wellness.jpg",
    iconBg: "bg-emerald-100",
    iconColor: "text-emerald-600",
    icon: <IoMusicalNoteSharp />,
  },
  {
    categoryId: "selfhelp",
    title: "Self-Help Groups",
    desc: "Create or join a group. Learn, share and grow together.",
    image: "/find_opp/07_learning_together.avif",
    iconBg: "bg-purple-100",
    iconColor: "text-purple-600",
    icon: <FaUsers />,
  },
  {
    categoryId: "skills",
    title: "Skill Sharing",
    desc: "Share skills in cooking, handicrafts, arts and everyday creativity.",
    image: "/find_opp/02_art_painting.avif",
    iconBg: "bg-rose-100",
    iconColor: "text-rose-500",
    icon: <FaStar />,
  },
  {
    categoryId: "entrepreneurship",
    title: "Entrepreneurship & Income Generation",
    desc: "Turn skills and ideas into opportunities to earn and grow.",
    image: "/find_opp/everyone_entrepreneurship.jpg",
    iconBg: "bg-amber-100",
    iconColor: "text-amber-600",
    icon: <TbBulbFilled />,
  },
  {
    categoryId: "reading",
    title: "Book Reading Clubs",
    desc: "Read together, discuss ideas and build a vibrant reading community.",
    image: "/find_opp/everyone_reading.jpg",
    iconBg: "bg-indigo-100",
    iconColor: "text-indigo-600",
    icon: <FaBook />,
  },
];

// ─── Bottom quick-action strip ───────────────────────────────────────────────
const quickActions = [
  {
    icon: <FaSearch className="w-5 h-5" />,
    iconColor: "text-emerald-600",
    iconBg: "bg-emerald-50",
    title: "Find an Activity",
    desc: "Discover opportunities near you or online.",
  },
  {
    icon: <MdGroups className="w-6 h-6" />,
    iconColor: "text-emerald-600",
    iconBg: "bg-emerald-50",
    title: "Join a Group",
    desc: "Be part of a community that shares your interests.",
  },
  {
    icon: <FaPlus className="w-5 h-5" />,
    iconColor: "text-emerald-600",
    iconBg: "bg-emerald-50",
    title: "Create a Group",
    desc: "Any registered member can start a group.",
  },
  {
    icon: <FaGraduationCap className="w-5 h-5" />,
    iconColor: "text-emerald-600",
    iconBg: "bg-emerald-50",
    title: "Share a Skill",
    desc: "Teach what you know and learn from others.",
  },
  {
    icon: <FaCalendarAlt className="w-5 h-5" />,
    iconColor: "text-emerald-600",
    iconBg: "bg-emerald-50",
    title: "List the Event",
    desc: "Share your event and invite others to participate.",
  },
];

// ─── Main Component ──────────────────────────────────────────────────────────
export default function ForEveryone() {
  const isLoggedIn = useSelector((state) => state.login.login);
  const [groups, setGroups] = useState(() => loadCommunityGroups());
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [joinTargetGroup, setJoinTargetGroup] = useState(null);
  const [activeGroupDetails, setActiveGroupDetails] = useState(null);

  const currentMember = isLoggedIn ? getCurrentGroupMember() : null;

  const requireAuth = (action) => {
    if (!isLoggedIn) {
      setShowAuthModal(true);
      return;
    }
    action();
  };

  const scrollToGroups = (categoryId) => {
    if (categoryId) setSelectedCategory(categoryId);
    const el = document.getElementById("existing-groups");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const filteredGroups = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return groups.filter((grp) => {
      const matchesCat =
        selectedCategory === "all" || grp.category === selectedCategory;
      const matchesQuery =
        !q ||
        grp.name.toLowerCase().includes(q) ||
        grp.description.toLowerCase().includes(q) ||
        grp.locality.toLowerCase().includes(q) ||
        grp.categoryLabel.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [groups, selectedCategory, searchQuery]);

  const handleCreateGroup = (formData) => {
    const cat = activityCategories.find((c) => c.id === formData.category);
    const updated = createCommunityGroup(
      {
        ...formData,
        categoryLabel: cat?.label || "Community Group",
      },
      currentMember
    );
    setGroups(updated);
    setSelectedCategory("all");
  };

  const handleConfirmJoin = (group) => {
    if (!currentMember) {
      setShowAuthModal(true);
      return;
    }
    const updated = joinCommunityGroup(group.id, currentMember);
    setGroups(updated);
    setJoinTargetGroup(null);
    const refreshed = updated.find((g) => g.id === group.id);
    if (refreshed) setActiveGroupDetails(refreshed);
  };

  const handleLeaveGroup = (groupId) => {
    if (!currentMember) return;
    const updated = leaveCommunityGroup(groupId, currentMember.key);
    setGroups(updated);
    if (activeGroupDetails?.id === groupId) {
      setActiveGroupDetails(null);
    }
  };

  return (
    <DiscoveryPageShell>
      {/* ══════════════════════════════════════════════════════════════
          HERO HEADER
          ══════════════════════════════════════════════════════════════ */}
      <DiscoveryHero
        badgeText="CareNearn — For Everyone"
        eyebrowNote="Community groups, shared interests & meaningful connections"
        title="Explore, Connect & Grow."
        highlightSubtitle="Have an idea? Start a group!"
        description={
          <div className="space-y-4">
            <p>
              Any registered member can create a group around an interest, activity, skill, or shared purpose. Registered members can join existing groups and connect with people who share their passions.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => requireAuth(() => setShowCreateModal(true))}
                className="inline-flex items-center gap-2 rounded-full bg-[#E8436E] hover:bg-[#d6335d] px-6 py-2.5 text-xs sm:text-sm font-bold text-white shadow-sm shadow-rose-500/25 transition-all cursor-pointer"
              >
                <FaPlus className="text-[11px]" />
                <span>Create a Group</span>
              </button>
              <button
                type="button"
                onClick={() => scrollToGroups("all")}
                className="inline-flex items-center gap-2 rounded-full bg-white hover:bg-rose-50 border border-rose-200 px-5 py-2.5 text-xs sm:text-sm font-bold text-[#112540] transition-all cursor-pointer"
              >
                <span>Browse Existing Groups ({groups.length})</span>
                <FaArrowRight className="text-[11px] text-[#E8436E]" />
              </button>
            </div>
          </div>
        }
        calloutCards={[
          {
            accent: "rose",
            icon: <FaUsers />,
            title: "Create or Join a Group",
            description:
              "Start a group around any shared interest or join an existing community circle below.",
          },
          {
            accent: "teal",
            icon: <FiLock />,
            title: "Built-In Group Privacy",
            description:
              "Members share their last name when joining. Phone numbers unlock only after 5 members join.",
          },
        ]}
      />

      {/* ══════════════════════════════════════════════════════════════
          1. EXPLORE COMMUNITY & GROUP CATEGORIES
          ══════════════════════════════════════════════════════════════ */}
      <div id="everyone-categories">
        <DiscoveryStepCard
          stepNumber={1}
          badgeVariant="rose"
          title="Explore Community & Group Categories"
          subtitle="Click any category to filter existing groups below."
          rightBadge={
            <button
              type="button"
              onClick={() => scrollToGroups("all")}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-rose-200 bg-rose-50 text-[#E8436E] hover:bg-[#E8436E] hover:text-white font-bold text-xs transition-colors cursor-pointer"
            >
              <span>View All Groups ({groups.length})</span>
              <FaArrowRight className="text-[10px]" />
            </button>
          }
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-3.5">
            {activityCards.map((card, idx) => {
              const isSelectedCat = selectedCategory === card.categoryId;
              const groupCount = groups.filter(
                (g) => g.category === card.categoryId
              ).length;
              return (
                <div
                  key={idx}
                  onClick={() => scrollToGroups(card.categoryId)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      scrollToGroups(card.categoryId);
                    }
                  }}
                  className={`group flex flex-col rounded-2xl border bg-white shadow-xs hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 overflow-hidden cursor-pointer ${
                    isSelectedCat
                      ? "border-[#E8436E] ring-2 ring-rose-200"
                      : "border-slate-200/80 hover:border-rose-300"
                  }`}
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">
                    <img
                      src={card.image}
                      alt={card.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent" />
                    <span className="absolute bottom-2 left-2.5 text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-black/50 text-white backdrop-blur-xs">
                      {groupCount} {groupCount === 1 ? "group" : "groups"}
                    </span>
                  </div>

                  <div className="p-3.5 flex flex-col justify-between flex-1">
                    <div>
                      <div className="flex items-start gap-2">
                        <span
                          className={`p-1.5 rounded-lg shrink-0 ${card.iconBg} ${card.iconColor}`}
                        >
                          {card.icon}
                        </span>
                        <h3 className="font-bold text-sm text-[#112540] group-hover:text-[#E8436E] transition-colors leading-snug">
                          {card.title}
                        </h3>
                      </div>
                      <p className="text-[11px] text-slate-500 mt-1.5 leading-snug">
                        {card.desc}
                      </p>
                    </div>

                    <div className="flex items-center justify-between text-xs font-semibold text-[#E8436E] pt-2.5 mt-2.5 border-t border-slate-100">
                      <span>{isSelectedCat ? "Filtered" : "View groups"}</span>
                      <FaArrowRight className="text-[10px] group-hover:translate-x-0.5 transition-transform" />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </DiscoveryStepCard>
      </div>

      {/* ══════════════════════════════════════════════════════════════
          2. EXISTING GROUPS — BROWSE & JOIN
          ══════════════════════════════════════════════════════════════ */}
      <div id="existing-groups">
        <DiscoveryStepCard
          stepNumber={2}
          badgeVariant="teal"
          title="Existing Groups"
          subtitle="Browse active groups, see member last names, and join a group that matches your interest."
          rightBadge={
            <button
              type="button"
              onClick={() => requireAuth(() => setShowCreateModal(true))}
              className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#E8436E] hover:bg-[#d6335d] text-white font-bold text-xs shadow-xs transition-colors cursor-pointer"
            >
              <FaPlus className="text-[10px]" />
              <span>Create a Group</span>
            </button>
          }
        >
          {/* Search & Category Filter Bar */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
            <div className="relative flex-1 max-w-md">
              <FaSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-xs" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search groups by name, topic, or locality..."
                className="w-full pl-9 pr-4 py-2 text-xs sm:text-sm rounded-full border border-slate-200 bg-slate-50/80 focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-400 transition-all"
              />
            </div>

            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => setSelectedCategory("all")}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer border ${
                  selectedCategory === "all"
                    ? "bg-teal-600 text-white border-teal-600"
                    : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-teal-50"
                }`}
              >
                All ({groups.length})
              </button>
              {activityCards.map((c) => (
                <button
                  key={c.categoryId}
                  type="button"
                  onClick={() => setSelectedCategory(c.categoryId)}
                  className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer border ${
                    selectedCategory === c.categoryId
                      ? "bg-[#E8436E] text-white border-[#E8436E]"
                      : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-rose-50"
                  }`}
                >
                  {c.title}
                </button>
              ))}
            </div>
          </div>

          {/* Groups Grid */}
          {filteredGroups.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-200 bg-slate-50/60 p-8 text-center space-y-3">
              <p className="text-sm font-semibold text-slate-700">
                No existing groups match this filter yet.
              </p>
              <button
                type="button"
                onClick={() => requireAuth(() => setShowCreateModal(true))}
                className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#E8436E] text-white text-xs font-bold hover:bg-[#d6335d] transition-colors cursor-pointer"
              >
                <FaPlus className="text-[10px]" />
                <span>Start the first group</span>
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredGroups.map((grp) => {
                const memberCount = grp.members.length;
                const isUnlocked = memberCount >= MIN_MEMBERS_FOR_PHONE_UNLOCK;
                const isJoined =
                  Boolean(currentMember) &&
                  grp.members.some((m) => m.key === currentMember.key);
                const progressPct = Math.min(
                  100,
                  Math.round((memberCount / MIN_MEMBERS_FOR_PHONE_UNLOCK) * 100)
                );

                return (
                  <div
                    key={grp.id}
                    className={`flex flex-col justify-between rounded-2xl border p-5 transition-all duration-200 ${
                      isJoined
                        ? "border-teal-300 bg-[#edf7f6]/40 shadow-xs"
                        : "border-slate-200/80 bg-white hover:border-rose-300 hover:shadow-sm"
                    }`}
                  >
                    <div className="space-y-3">
                      <div className="flex items-start justify-between gap-2">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-rose-50 border border-rose-200/70 text-[#E8436E] text-[10px] font-bold">
                          {grp.categoryLabel}
                        </span>
                        <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-500 shrink-0">
                          <FaMapMarkerAlt className="text-teal-600 text-[10px]" />
                          <span>{grp.locality}</span>
                        </span>
                      </div>

                      <div>
                        <h3 className="font-bold text-base text-[#112540] leading-snug">
                          {grp.name}
                        </h3>
                        <p className="text-xs text-slate-600 leading-relaxed mt-1">
                          {grp.description}
                        </p>
                      </div>

                      {/* Member Progress & Privacy Status */}
                      <div className="p-3 rounded-xl bg-slate-50/90 border border-slate-100 space-y-2">
                        <div className="flex items-center justify-between text-[11px] font-semibold">
                          <span className="text-[#112540]">
                            {memberCount}{" "}
                            {memberCount === 1 ? "member" : "members"}
                          </span>
                          {isUnlocked ? (
                            <span className="inline-flex items-center gap-1 text-emerald-700">
                              <FaUnlockAlt className="text-[10px]" />
                              <span>Contacts unlocked</span>
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 text-amber-700">
                              <FiLock className="text-[10px]" />
                              <span>
                                {MIN_MEMBERS_FOR_PHONE_UNLOCK - memberCount} more to unlock phones
                              </span>
                            </span>
                          )}
                        </div>
                        <div className="w-full h-1.5 rounded-full bg-slate-200 overflow-hidden">
                          <div
                            className={`h-full rounded-full transition-all ${
                              isUnlocked ? "bg-emerald-500" : "bg-[#E8436E]"
                            }`}
                            style={{ width: `${progressPct}%` }}
                          />
                        </div>
                        <div className="flex flex-wrap gap-1 pt-0.5">
                          {grp.members.map((m) => (
                            <span
                              key={m.key}
                              className="px-2 py-0.5 rounded-full bg-white border border-slate-200/80 text-[10px] font-medium text-slate-700"
                            >
                              {m.lastName}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between gap-2">
                      {isJoined ? (
                        <>
                          <button
                            type="button"
                            onClick={() => setActiveGroupDetails(grp)}
                            className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold transition-colors cursor-pointer"
                          >
                            <FaCheckCircle className="text-xs" />
                            <span>
                              {isUnlocked ? "View Contacts" : "Joined · View"}
                            </span>
                          </button>
                          <button
                            type="button"
                            onClick={() => handleLeaveGroup(grp.id)}
                            className="px-3.5 py-2 rounded-full border border-slate-200 bg-white text-slate-600 hover:text-rose-600 hover:border-rose-200 text-xs font-semibold transition-colors cursor-pointer"
                          >
                            Leave
                          </button>
                        </>
                      ) : (
                        <>
                          <button
                            type="button"
                            onClick={() =>
                              requireAuth(() => setJoinTargetGroup(grp))
                            }
                            className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full bg-[#E8436E] hover:bg-[#d6335d] text-white text-xs font-bold shadow-xs transition-colors cursor-pointer"
                          >
                            <FaUsers className="text-xs" />
                            <span>Join Group</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => setActiveGroupDetails(grp)}
                            className="px-3.5 py-2 rounded-full border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 text-xs font-semibold transition-colors cursor-pointer"
                          >
                            Details
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </DiscoveryStepCard>
      </div>

      {/* ══════════════════════════════════════════════════════════════
          3. WAYS TO PARTICIPATE
          ══════════════════════════════════════════════════════════════ */}
      <DiscoveryStepCard
        stepNumber={3}
        badgeVariant="rose"
        title="Create, Join & Participate"
        subtitle="Choose how you would like to engage with the CareNearn community."
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
          {quickActions.map((item, i) => (
            <button
              key={i}
              type="button"
              onClick={() => {
                if (
                  item.title === "Create a Group" ||
                  item.title === "Share a Skill" ||
                  item.title === "List the Event"
                ) {
                  requireAuth(() => setShowCreateModal(true));
                } else {
                  scrollToGroups("all");
                }
              }}
              className="flex flex-col justify-between gap-3 p-4 rounded-2xl border border-slate-200/80 bg-slate-50/70 hover:bg-white hover:border-teal-300 hover:shadow-sm transition-all duration-200 text-left cursor-pointer group"
            >
              <div className="space-y-2.5">
                <div
                  className={`w-10 h-10 rounded-xl ${item.iconBg} ${item.iconColor} flex items-center justify-center shrink-0 shadow-2xs group-hover:scale-105 transition-transform`}
                >
                  {item.icon}
                </div>
                <div>
                  <p className="font-bold text-[#112540] text-sm leading-tight group-hover:text-teal-700 transition-colors">
                    {item.title}
                  </p>
                  <p className="text-xs text-slate-500 leading-snug mt-1">
                    {item.desc}
                  </p>
                </div>
              </div>
              <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-teal-700">
                <span>Get started</span>
                <FaArrowRight className="text-[9px] group-hover:translate-x-0.5 transition-transform" />
              </span>
            </button>
          ))}
        </div>
      </DiscoveryStepCard>

      {/* ══════════════════════════════════════════════════════════════
          PHILOSOPHY BANNER
          ══════════════════════════════════════════════════════════════ */}
      <DiscoveryPhilosophyBanner
        badgeText="Two needs. One meaningful connection."
        title="Families need trusted support. Skilled, caring individuals need meaningful opportunities."
        subtitle="CareNearn brings them together — for a better, brighter tomorrow."
      />

      {/* ─── Create Group Modal ─── */}
      {showCreateModal && (
        <CreateGroupModal
          onClose={() => setShowCreateModal(false)}
          onCreateGroup={handleCreateGroup}
        />
      )}

      {/* ─── Join Group Confirmation Modal ─── */}
      {joinTargetGroup && (
        <JoinGroupModal
          group={joinTargetGroup}
          member={currentMember}
          onClose={() => setJoinTargetGroup(null)}
          onConfirm={() => handleConfirmJoin(joinTargetGroup)}
        />
      )}

      {/* ─── Group Details & Contacts Modal ─── */}
      {activeGroupDetails && (
        <GroupDetailsModal
          group={
            groups.find((g) => g.id === activeGroupDetails.id) ||
            activeGroupDetails
          }
          currentMember={currentMember}
          onClose={() => setActiveGroupDetails(null)}
          onJoin={() => {
            const target = activeGroupDetails;
            setActiveGroupDetails(null);
            requireAuth(() => setJoinTargetGroup(target));
          }}
          onLeave={() => handleLeaveGroup(activeGroupDetails.id)}
        />
      )}

      <AuthPromptModal
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
        title="Register to Connect with Others"
        message="You can scroll and explore For Everyone as a guest. To create or join groups and connect with members, please register first—or log in if you have already signed up."
      />
    </DiscoveryPageShell>
  );
}

// ─── Create Group Modal ───────────────────────────────────────────────────────
const activityCategories = [
  { id: "companionship", label: "Companionship & Conversation" },
  { id: "wellness", label: "Wellness & Recreation" },
  { id: "selfhelp", label: "Self-Help Groups" },
  { id: "skills", label: "Skill Sharing" },
  { id: "entrepreneurship", label: "Entrepreneurship & Income Generation" },
  { id: "reading", label: "Book Reading Clubs" },
  { id: "learning", label: "Learning & Mentoring" },
  { id: "hobbies", label: "Hobbies & Interests" },
  { id: "other", label: "Other" },
];

function CreateGroupModal({ onClose, onCreateGroup }) {
  const [form, setForm] = useState({
    name: "",
    category: "",
    locality: "",
    mode: "Both",
    description: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    onCreateGroup(form);
    setSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-md p-7 relative max-h-[90vh] overflow-y-auto">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-xl text-gray-400 hover:bg-slate-100 hover:text-gray-700 transition cursor-pointer"
          aria-label="Close"
        >
          ✕
        </button>

        {submitted ? (
          <div className="text-center py-8 space-y-4">
            <div className="w-16 h-16 rounded-full bg-emerald-50 flex items-center justify-center mx-auto">
              <FaHeart className="w-7 h-7 text-emerald-500" />
            </div>
            <h3 className="text-xl font-extrabold text-slate-900">Group Created!</h3>
            <p className="text-slate-500 text-sm leading-relaxed">
              Your group <span className="font-bold text-slate-800">"{form.name}"</span> is now live in Existing Groups.
              Registered members can join and share their last name. Phone numbers unlock once 5 members join.
            </p>
            <button
              onClick={onClose}
              className="mt-2 px-6 py-2.5 rounded-full bg-[#E8436E] text-white font-bold text-sm hover:bg-[#d6335d] transition cursor-pointer"
            >
              View in Existing Groups
            </button>
          </div>
        ) : (
          <>
            <div className="flex items-center gap-3 mb-5">
              <div className="w-11 h-11 rounded-full bg-purple-100 text-purple-700 flex items-center justify-center text-xl shadow-xs">
                <MdGroups />
              </div>
              <div>
                <h3 className="font-bold text-slate-900 text-base leading-tight">Create a Group</h3>
                <p className="text-slate-400 text-xs mt-0.5">Open to all registered CareNearn members</p>
              </div>
            </div>

            {/* Privacy note */}
            <div className="flex items-start gap-2.5 p-3 rounded-xl bg-amber-50 border border-amber-100 mb-5">
              <FiLock className="text-amber-500 w-4 h-4 mt-0.5 flex-shrink-0" />
              <p className="text-xs text-amber-700 leading-relaxed">
                Members share their <span className="font-bold">last name</span> when joining.
                Phone numbers are only shared once{" "}
                <span className="font-bold">5 members</span> have joined.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Group Name <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  name="name"
                  required
                  value={form.name}
                  onChange={handleChange}
                  placeholder="e.g. Morning Walkers of Pune"
                  className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#E8436E]/30 focus:border-[#E8436E] transition"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Category <span className="text-rose-500">*</span>
                </label>
                <select
                  name="category"
                  required
                  value={form.category}
                  onChange={handleChange}
                  className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#E8436E]/30 focus:border-[#E8436E] transition bg-white"
                >
                  <option value="">Select a category…</option>
                  {activityCategories.map((cat) => (
                    <option key={cat.id} value={cat.id}>{cat.label}</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Mode
                  </label>
                  <select
                    name="mode"
                    value={form.mode}
                    onChange={handleChange}
                    className="w-full border border-slate-200 rounded-xl px-3 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#E8436E]/30 focus:border-[#E8436E] transition bg-white"
                  >
                    <option value="In person">In person</option>
                    <option value="Online">Online</option>
                    <option value="Both">Both</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Locality / City
                  </label>
                  <input
                    type="text"
                    name="locality"
                    value={form.locality}
                    onChange={handleChange}
                    placeholder="e.g. Indiranagar"
                    className="w-full border border-slate-200 rounded-xl px-3 py-2.5 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#E8436E]/30 focus:border-[#E8436E] transition"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Brief Description{" "}
                  <span className="text-slate-400 font-normal">(optional)</span>
                </label>
                <textarea
                  name="description"
                  rows={3}
                  value={form.description}
                  onChange={handleChange}
                  placeholder="What is this group about? Who should join?"
                  className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#E8436E]/30 focus:border-[#E8436E] transition resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-full bg-[#E8436E] hover:bg-[#d6335d] text-white font-bold text-sm shadow-md shadow-rose-500/20 active:scale-95 transition-all duration-200 cursor-pointer"
              >
                Create Group
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}

function JoinGroupModal({ group, member, onClose, onConfirm }) {
  const afterJoinCount = group.members.length + 1;
  const willUnlock = afterJoinCount >= MIN_MEMBERS_FOR_PHONE_UNLOCK;

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-md p-7 relative space-y-5">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-xl text-gray-400 hover:bg-slate-100 hover:text-gray-700 transition cursor-pointer"
          aria-label="Close"
        >
          ✕
        </button>

        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-full bg-rose-100 text-[#E8436E] flex items-center justify-center text-xl shrink-0">
            <FaUsers />
          </div>
          <div>
            <h3 className="font-bold text-slate-900 text-base leading-tight">
              Join "{group.name}"
            </h3>
            <p className="text-slate-500 text-xs mt-0.5">
              {group.categoryLabel} · {group.locality}
            </p>
          </div>
        </div>

        <div className="p-3.5 rounded-2xl bg-amber-50 border border-amber-100 flex items-start gap-2.5">
          <FiLock className="text-amber-600 w-4 h-4 mt-0.5 shrink-0" />
          <div className="text-xs text-amber-800 leading-relaxed space-y-1">
            <p>
              Your last name (
              <span className="font-bold">{member?.lastName || "Member"}</span>)
              will be visible to other members of this group.
            </p>
            <p>
              {willUnlock
                ? "Joining makes 5+ members — phone numbers will unlock for everyone in this group!"
                : `Phone numbers stay private until ${MIN_MEMBERS_FOR_PHONE_UNLOCK} members join (${afterJoinCount}/${MIN_MEMBERS_FOR_PHONE_UNLOCK} after you join).`}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onClose}
            className="flex-1 py-2.5 rounded-full border border-slate-200 text-slate-700 font-semibold text-sm hover:bg-slate-50 transition cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="flex-1 py-2.5 rounded-full bg-[#E8436E] hover:bg-[#d6335d] text-white font-bold text-sm shadow-md shadow-rose-500/20 transition cursor-pointer"
          >
            Confirm & Join
          </button>
        </div>
      </div>
    </div>
  );
}

function GroupDetailsModal({ group, currentMember, onClose, onJoin, onLeave }) {
  const memberCount = group.members.length;
  const isUnlocked = memberCount >= MIN_MEMBERS_FOR_PHONE_UNLOCK;
  const isJoined =
    Boolean(currentMember) &&
    group.members.some((m) => m.key === currentMember.key);

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-md p-7 relative space-y-5 max-h-[90vh] overflow-y-auto">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-xl text-gray-400 hover:bg-slate-100 hover:text-gray-700 transition cursor-pointer"
          aria-label="Close"
        >
          ✕
        </button>

        <div className="space-y-1.5 pr-6">
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-rose-50 border border-rose-200 text-[#E8436E] text-[10px] font-bold">
            {group.categoryLabel}
          </span>
          <h3 className="font-bold text-slate-900 text-lg leading-snug">
            {group.name}
          </h3>
          <p className="text-xs text-slate-500">
            {group.mode} · {group.locality}
          </p>
        </div>

        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
          {group.description}
        </p>

        <div className="space-y-2.5">
          <div className="flex items-center justify-between text-xs font-bold text-slate-700">
            <span>Members ({memberCount})</span>
            {isUnlocked && isJoined ? (
              <span className="text-emerald-700 inline-flex items-center gap-1">
                <FaUnlockAlt className="text-[11px]" />
                <span>Phones unlocked</span>
              </span>
            ) : (
              <span className="text-amber-700 inline-flex items-center gap-1">
                <FiLock className="text-[11px]" />
                <span>
                  {isUnlocked
                    ? "Join group to view phones"
                    : `${MIN_MEMBERS_FOR_PHONE_UNLOCK - memberCount} more needed to unlock phones`}
                </span>
              </span>
            )}
          </div>

          <div className="space-y-2 max-h-52 overflow-y-auto pr-1">
            {group.members.map((m) => (
              <div
                key={m.key}
                className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 border border-slate-100 text-xs"
              >
                <span className="font-bold text-[#112540]">{m.lastName}</span>
                {isUnlocked && isJoined ? (
                  <span className="inline-flex items-center gap-1.5 text-emerald-700 font-semibold">
                    <FiPhone className="text-[11px]" />
                    <span>{m.phoneNumber}</span>
                  </span>
                ) : (
                  <span className="text-slate-400 inline-flex items-center gap-1">
                    <FiLock className="text-[10px]" />
                    <span>Hidden</span>
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-3 pt-2">
          {isJoined ? (
            <button
              type="button"
              onClick={onLeave}
              className="flex-1 py-2.5 rounded-full border border-rose-200 text-rose-600 font-bold text-sm hover:bg-rose-50 transition cursor-pointer"
            >
              Leave Group
            </button>
          ) : (
            <button
              type="button"
              onClick={onJoin}
              className="flex-1 py-2.5 rounded-full bg-[#E8436E] hover:bg-[#d6335d] text-white font-bold text-sm transition cursor-pointer"
            >
              Join Group
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            className="flex-1 py-2.5 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold text-sm transition cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
