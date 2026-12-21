import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import Navbar from "../components/Navbar";
import Footer from "../components/footer";
import AuthPromptModal from "../components/AuthPromptModal";
import {
  FaArrowRight,
  FaHeart,
  FaRegHeart,
  FaSeedling,
  FaUsers,
  FaUserFriends,
  FaStar,
  FaPlus,
  FaBook,
  FaSearch,
  FaCalendarAlt,
  FaGraduationCap,
} from "react-icons/fa";
import { MdGroups } from "react-icons/md";
import { TbBulbFilled } from "react-icons/tb";
import { IoMusicalNoteSharp } from "react-icons/io5";
import { FiUsers, FiLock, FiPhone } from "react-icons/fi";

// ─── 6 activity photo cards ──────────────────────────────────────────────────
const activityCards = [
  {
    title: "Companionship & Conversation",
    desc: "Talk, listen, share and connect.",
    image: "/find_opp/06_friends_conversation.avif",
    iconBg: "bg-sky-100",
    iconColor: "text-sky-600",
    icon: <FaUserFriends />,
  },
  {
    title: "Wellness & Recreation",
    desc: "Stay active, enjoy and have fun.",
    image: "/find_opp/09_grandparent_child_gardening.avif",
    iconBg: "bg-emerald-100",
    iconColor: "text-emerald-600",
    icon: <IoMusicalNoteSharp />,
  },
  {
    title: "Self-Help Groups",
    desc: "Create or join a group. Learn, share and grow together.",
    image: "/find_opp/07_learning_together.avif",
    iconBg: "bg-purple-100",
    iconColor: "text-purple-600",
    icon: <FaUsers />,
  },
  {
    title: "Skill Sharing",
    desc: "Share skills in cooking, handicrafts, arts and everyday creativity.",
    image: "/find_opp/02_art_painting.avif",
    iconBg: "bg-rose-100",
    iconColor: "text-rose-500",
    icon: <FaStar />,
  },
  {
    title: "Entrepreneurship & Income Generation",
    desc: "Turn skills and ideas into opportunities to earn and grow.",
    image: "/find_opp/05_magnifier_nature.avif",
    iconBg: "bg-amber-100",
    iconColor: "text-amber-600",
    icon: <TbBulbFilled />,
  },
  {
    title: "Book Reading Clubs",
    desc: "Read together, discuss ideas and build a vibrant reading community.",
    image: "/find_opp/08_grandmother_reading.avif",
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
  const navigate = useNavigate();
  const isLoggedIn = useSelector((state) => state.login.login);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);

  const requireAuth = (action) => {
    if (!isLoggedIn) {
      setShowAuthModal(true);
      return;
    }
    action();
  };

  return (
    <div className="flex flex-col min-h-screen bg-white font-sans overflow-x-hidden">
      <Navbar />

      <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-8 lg:px-14 py-4 sm:py-6 w-full space-y-5">

        <section className="relative isolate overflow-hidden rounded-[2rem] min-h-[250px] bg-gradient-to-r from-[#FFF7F3] via-[#FFF9F4] to-[#FFF0F2]">
          {/* Warm, softly blended background accents */}
          <div className="absolute -left-16 top-8 h-52 w-52 rounded-full bg-[#FFE3DA]/70 blur-3xl pointer-events-none" />
          <div className="absolute right-[-3rem] top-[-4rem] h-64 w-64 rounded-full bg-[#F9DCE4]/75 blur-3xl pointer-events-none" />
          <div className="absolute bottom-[-5rem] left-[35%] h-52 w-72 rounded-full bg-[#FCE9D5]/70 blur-3xl pointer-events-none" />

          {/* The photo fades into the warm background instead of sitting in a separate card */}
          <div className="absolute inset-y-0 left-[35%] right-[30%] hidden lg:block pointer-events-none">
            <img
              src="/find_opp/07_learning_together.avif"
              alt="Mother and daughter sharing a warm loving moment"
              className="h-full w-full object-cover object-center"
              style={{
                WebkitMaskImage: "linear-gradient(to right, transparent 0%, black 14%, black 78%, transparent 100%)",
                maskImage: "linear-gradient(to right, transparent 0%, black 14%, black 78%, transparent 100%)",
                opacity: 0.98,
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#FFF8F4]/30 via-transparent to-[#FFF8F4]/10" />
          </div>

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 items-center gap-6 lg:gap-4 px-6 py-8 sm:px-8 sm:py-10 lg:px-8 lg:py-9 min-h-[330px] sm:min-h-[360px] lg:min-h-[390px]">

            {/* Headline and CTA */}
            <div className="lg:col-span-5 flex flex-col items-start">
              <span className="mb-1.5 text-[12px] font-bold uppercase tracking-[0.22em] text-[#F04470]">
                FOR EVERYONE
              </span>

              <h1 className="max-w-[390px] font-serif-display text-[28px] sm:text-[32px] lg:text-[34px] font-bold leading-[1.1] tracking-[-0.035em] text-[#173653]">
                Explore, Connect & Grow.
                {/* <br />
                support, engage and care
                <br />
                for someone you love. */}
              </h1>

              <p className="mt-3 max-w-[390px] text-[14px] leading-[1.45] font-normal text-[#64839A]">
                Have an idea? Start a group!
                Any registered member can create a group around an interest, activity, skill or shared purpose.
                All registered people can add them selves in the group and share the last name

              </p>

              <button
                onClick={() => {
                  const el = document.getElementById("sec-children");
                  if (el) el.scrollIntoView({ behavior: "smooth" });
                }}
                className="mt-3 inline-flex items-center gap-2 rounded-full bg-[#F04470] px-6 py-2 text-[12px] font-semibold text-white transition-colors hover:bg-[#D93460]"
              >
                <span>Explore Groups</span>
                <FaArrowRight className="text-[10px]" />
              </button>
            </div>

            {/* Mobile photo stays in flow; desktop uses the softly faded background photo */}
            <div className="lg:col-span-4 lg:hidden">
              <div className="overflow-hidden rounded-[2rem]">
                <img
                  src="/find_opp/07_learning_together.avif"
                  alt="Mother and daughter sharing a warm loving moment"
                  className="w-full max-h-[260px] object-cover object-center"
                />
              </div>
            </div>

            {/* Tagline and supporting copy */}
            <div className="lg:col-span-3 lg:col-start-10 flex flex-col items-center justify-center text-center">
              {/* Script heading */}
              <div
                className="text-left text-[#2F4A63] text-[32px] font-medium leading-[1.12] tracking-[0.01em]"
                style={{
                  fontFamily: "'Caveat', 'Segoe Script', cursive",
                  transform: "rotate(-5deg)",
                  transformOrigin: "center",
                }}
              >
                <p>Care.</p>
                <p className="pl-2">Connect.</p>
                <p className="pl-4">Contribute.</p>

                {/* Outlined heart, nudged right like the image */}
                <div className="mt-1 mb-4 ml-14 text-[#F2557A]">
                  <svg
                    width="34"
                    height="32"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M12 20.5C6 16 3 12.8 3 9.2 3 6.6 5 4.6 7.5 4.6c1.8 0 3.5 1 4.5 2.6 1-1.6 2.7-2.6 4.5-2.6C19 4.6 21 6.6 21 9.2c0 3.6-3 6.8-9 11.3z" />
                  </svg>
                </div>
              </div>


              {/* Paragraph */}
              <p
                className="text-sm leading-[1.6] font-medium text-[#3F5F7A]"
                style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
              >
                <span className="font-semibold">CareNearn</span> brings people together
                <br />
                to make everyday life more
                <br />
                caring, connected and meaningful.
              </p>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════════════
            MAIN SECTION — purple tinted, sidebar + 6 cards + "Do What They Love"
            ═══════════════════════════════════════════════════════════════════ */}
        <section className="bg-[#fbf7fd] border border-purple-100/80 rounded-[28px] p-4 sm:p-5 shadow-2xs">
          <div className="flex flex-col lg:flex-row gap-5 items-stretch">

            {/* ── Left Sidebar ── */}
            <div className="lg:w-[190px] xl:w-[210px] shrink-0 flex flex-col justify-between py-1">
              <div>
                {/* Purple group icon */}
                <div className="w-12 h-12 rounded-full bg-purple-100 text-purple-600 flex items-center justify-center text-2xl mb-3 shadow-xs">
                  <FaUsers />
                </div>

                <h2 className="text-xl font-bold text-slate-900 leading-tight">
                  For Everyone
                </h2>
                <p className="text-xs text-slate-500 leading-relaxed mt-2">
                  Meaningful activities and opportunities that bring people together.
                </p>
              </div>

              {/* Explore All pill — matches the image: outlined pill with arrow */}
              <button
                onClick={() =>
                  requireAuth(() =>
                    navigate("/caretakers", { state: { category: "Activities" } })
                  )
                }
                className="inline-flex items-center gap-2 px-5 py-2 mt-5 rounded-full border-2 border-purple-300 bg-white text-purple-700 font-bold text-xs hover:bg-purple-50 active:scale-95 transition-all w-fit shadow-2xs"
              >
                Explore All <FaArrowRight className="text-[9px]" />
              </button>
            </div>

            {/* ── 6 Photo Cards ── */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 flex-1">
              {activityCards.map((card, idx) => (
                <div
                  key={idx}
                  onClick={() =>
                    requireAuth(() =>
                      navigate("/caretakers", {
                        state: { searchCriteria: card.title, category: "Activities" },
                      })
                    )
                  }
              className="group bg-white rounded-2xl p-2 flex flex-col items-center text-center shadow-xs border border-purple-100/60 hover:shadow-md hover:-translate-y-1 transition-all duration-200 cursor-pointer"
                >
              {/* Photo */}
              <div className="w-full aspect-[4/3] rounded-xl overflow-hidden bg-slate-100 shadow-2xs">
                <img
                  src={card.image}
                  alt={card.title}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>

              {/* Floating circular badge */}
              <div
                className={`-mt-3.5 mb-2 w-7 h-7 sm:w-8 sm:h-8 rounded-full ${card.iconBg} ${card.iconColor} flex items-center justify-center text-xs border-2 border-white shadow-xs group-hover:scale-110 transition-transform`}
              >
                {card.icon}
              </div>

              <h3 className="font-bold text-xs sm:text-[13px] text-slate-900 leading-tight">
                {card.title}
              </h3>
              <p className="text-[11px] text-slate-500 leading-snug mt-1.5">
                {card.desc}
              </p>
            </div>
              ))}
          </div>


        </div>
      </section>



      {/* ═══════════════════════════════════════════════════════════════════
            BOTTOM QUICK-ACTION STRIP
            ═══════════════════════════════════════════════════════════════════ */}
      <div className="bg-white border border-slate-100 rounded-2xl shadow-2xs px-4 sm:px-6 py-4">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {quickActions.map((item, i) => (
            <button
              key={i}
              onClick={() => {
                if (item.title === "Create a Group") {
                  requireAuth(() => setShowCreateModal(true));
                } else if (item.title === "Find an Activity") {
                  requireAuth(() =>
                    navigate("/caretakers", { state: { category: "Activities" } })
                  );
                } else if (item.title === "Join a Group") {
                  requireAuth(() => setShowCreateModal(true));
                }
              }}
              className="flex items-start gap-3 group hover:bg-slate-50 rounded-xl p-2 transition-colors text-left"
            >
              {/* Circle icon */}
              <div
                className={`w-9 h-9 sm:w-10 sm:h-10 rounded-full ${item.iconBg} ${item.iconColor} flex items-center justify-center shrink-0 shadow-xs group-hover:scale-105 transition-transform`}
              >
                {item.icon}
              </div>
              <div>
                <p className="font-bold text-slate-900 text-xs sm:text-[13px] leading-tight">
                  {item.title}
                </p>
                <p className="text-[11px] text-slate-500 leading-snug mt-0.5">
                  {item.desc}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* ═══════════════════════════════════════════════════════════════════
            GREEN BANNER — "Two needs. One meaningful connection."
            ═══════════════════════════════════════════════════════════════════ */}
      <div className="bg-[#e9f5f0] border border-emerald-200/60 rounded-2xl p-4 sm:p-5 flex flex-col md:flex-row items-center justify-between gap-4 shadow-2xs">
        {/* Left: icon + title */}
        <div className="flex items-center gap-3 shrink-0">
          <div className="text-emerald-700 text-2xl">
            <FaSeedling />
          </div>
          <h3 className="font-bold text-slate-900 text-sm sm:text-base whitespace-nowrap">
            Two needs. One meaningful connection.
          </h3>
        </div>

        {/* Centre: divider + text */}
        <div className="hidden md:block w-px h-10 bg-emerald-200 shrink-0" />
        <div className="text-slate-600 text-[11px] sm:text-xs text-center md:text-left leading-relaxed flex-1">
          <p>Families need trusted support. Skilled, caring individuals need meaningful opportunities.</p>
          <p className="font-medium text-slate-700">
            CareNearn brings them together — for a better, brighter tomorrow.
          </p>
        </div>



        {/* Right: CTA */}
        <button
          onClick={() => navigate("/about-us")}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#1e6153] hover:bg-[#164d42] active:scale-95 text-white text-xs sm:text-sm font-semibold shadow-xs transition-all shrink-0 whitespace-nowrap"
        >
          Learn More <FaArrowRight className="text-[10px]" />
        </button>
      </div>

      {/* ── "Do What They Love" card — right column ── */}
      <div
        onClick={() =>
          requireAuth(() =>
            navigate("/caretakers", { state: { category: "Activities" } })
          )
        }
        className="lg:w-[150px] xl:w-[160px] shrink-0 bg-[#fef1f3] rounded-2xl p-4 sm:p-5 flex flex-col justify-between shadow-xs border border-rose-200/70 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 cursor-pointer group"
      >
        <div>
          <div className="flex items-center gap-2 text-rose-500 mb-3">
            <FaRegHeart className="text-base" />
            <span className="font-bold text-sm text-rose-600 leading-tight">
              Do What They Love
            </span>
          </div>
          <p className="text-[11px] text-slate-600 leading-relaxed">
            Whether it's gardening, music, cooking, reading, sports or simply
            talking — connections begin with shared interests.
          </p>
        </div>
        <div className="pt-3">
          <span className="text-rose-500 text-sm group-hover:translate-x-1 inline-block transition-transform">
            &rarr;
          </span>
        </div>
      </div>

    </main>

      {/* ─── Create Group Modal ─── */ }
  {
    showCreateModal && (
      <CreateGroupModal onClose={() => setShowCreateModal(false)} />
    )
  }

      <AuthPromptModal
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
        title="Register to Connect with Others"
        message="You can scroll and explore For Everyone as a guest. To create or join groups and connect with members, please register first—or log in if you have already signed up."
      />

      <Footer />
    </div >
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

function CreateGroupModal({ onClose }) {
  const [form, setForm] = useState({ name: "", category: "", description: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-md p-7 relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-xl text-gray-400 hover:bg-slate-100 hover:text-gray-700 transition"
          aria-label="Close"
        >
          ✕
        </button>

        {submitted ? (
          <div className="text-center py-8 space-y-4">
            <div className="w-16 h-16 rounded-full bg-emerald-50 flex items-center justify-center mx-auto">
              <FaHeart className="w-7 h-7 text-emerald-500" />
            </div>
            <h3 className="text-xl font-extrabold text-slate-900">Group Request Sent!</h3>
            <p className="text-slate-500 text-sm leading-relaxed">
              Your group <span className="font-bold text-slate-800">"{form.name}"</span> has been submitted.
              Once approved, all registered members can join and share their last name.
              Phone numbers will be unlocked after 5 members join.
            </p>
            <button
              onClick={onClose}
              className="mt-2 px-6 py-2.5 rounded-full bg-[#F04470] text-white font-bold text-sm hover:bg-[#D93460] transition"
            >
              Done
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
                  className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#F04470]/30 focus:border-[#F04470] transition"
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
                  className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#F04470]/30 focus:border-[#F04470] transition bg-white"
                >
                  <option value="">Select a category…</option>
                  {activityCategories.map((cat) => (
                    <option key={cat.id} value={cat.id}>{cat.label}</option>
                  ))}
                </select>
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
                  className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#F04470]/30 focus:border-[#F04470] transition resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-full bg-[#F04470] hover:bg-[#D93460] text-white font-bold text-sm shadow-md shadow-rose-500/20 active:scale-95 transition-all duration-200"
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
