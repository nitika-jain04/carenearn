import React from "react";
import { FaChild, FaUserFriends, FaHeartbeat } from "react-icons/fa";
import {
  MdElderly,
  MdOutlineMenuBook,
  MdOutlineScience,
  MdPalette,
  MdPrecisionManufacturing,
} from "react-icons/md";
import { IoExtensionPuzzle } from "react-icons/io5";

export const AGE_CATEGORY_CARDS = [
  {
    id: "Children",
    title: "Children",
    subtitle: "6 months to 12 years",
    matchGroup: "Child",
    image: "/find_opp/07_learning_together.avif",
    icon: <FaChild className="text-xl" />,
    headerBg: "bg-sky-50/90",
    iconBg: "bg-sky-100 text-sky-600",
    borderClass: "border-sky-200/80 hover:border-rose-300",
    activeClass: "border-[#E8436E] ring-2 ring-[#E8436E]/25 shadow-md",
    checkBg: "bg-[#E8436E]",
  },
  {
    id: "Seniors",
    title: "Seniors",
    subtitle: "65 years and above",
    matchGroup: "Senior",
    image: "/find_opp/01_senior_conversation.avif",
    icon: <MdElderly className="text-2xl" />,
    headerBg: "bg-emerald-50/90",
    iconBg: "bg-emerald-100 text-emerald-700",
    borderClass: "border-emerald-200/80 hover:border-emerald-400",
    activeClass: "border-emerald-600 ring-2 ring-emerald-500/25 shadow-md",
    checkBg: "bg-emerald-600",
  },
  {
    id: "Everyone",
    title: "Everyone",
    subtitle: "All age groups together",
    matchGroup: "Family",
    image: "/find_opp/09_grandparent_child_gardening.avif",
    icon: <FaUserFriends className="text-xl" />,
    headerBg: "bg-amber-50/90",
    iconBg: "bg-amber-100 text-amber-700",
    borderClass: "border-amber-200/80 hover:border-amber-400",
    activeClass: "border-amber-500 ring-2 ring-amber-400/25 shadow-md",
    checkBg: "bg-amber-500",
  },
];

const CATEGORIES_BY_AGE = {
  Children: [
    {
      id: "games-puzzles",
      title: "Games & Puzzles",
      desc: "Board games, logic puzzles, building blocks, strategy games and more.",
      image: "/find_opp/01_chess.avif",
      badgeBg: "bg-orange-100 text-orange-700",
      icon: <IoExtensionPuzzle className="text-lg" />,
      activities: [
        "Board games — chess, Ludo, snakes and ladders",
        "Jigsaw puzzles — regular and 3D",
        "Mathematical and logic puzzles",
        "Building blocks and strategy games",
        "Card games",
      ],
    },
    {
      id: "arts-performance",
      title: "Arts & Performance",
      desc: "Music, dance, theatre, painting, crafts and creative expression.",
      image: "/find_opp/02_art_painting.avif",
      badgeBg: "bg-rose-100 text-rose-700",
      icon: <MdPalette className="text-lg" />,
      activities: [
        "Music and rhythm",
        "Dance",
        "Theatre and drama",
        "Painting and drawing",
        "Creative arts and crafts",
        "Creative expression in any field",
      ],
    },
    {
      id: "technology-making",
      title: "Technology & Making",
      desc: "Coding, robotics, DIY projects, LEGO, electronics and more.",
      image: "/find_opp/03_lego_build.avif",
      badgeBg: "bg-emerald-100 text-emerald-700",
      icon: <MdPrecisionManufacturing className="text-lg" />,
      activities: [
        "Create computer games",
        "Create apps and coding basics",
        "LEGO and robotics",
        "Explore electronic items",
        "Build and invent DIY projects",
        "Kids cooking and baking activities",
      ],
    },
    {
      id: "reading-writing",
      title: "Reading & Writing",
      desc: "Story reading, book clubs, creative writing and publishing.",
      image: "/find_opp/04_reading_girl.avif",
      badgeBg: "bg-purple-100 text-purple-700",
      icon: <MdOutlineMenuBook className="text-lg" />,
      activities: [
        "Reading books together",
        "Storytelling and reading aloud",
        "Kids book clubs",
        "Creative writing",
        "Writing and publishing stories",
      ],
    },
    {
      id: "wellness-fitness",
      title: "Wellness & Fitness",
      desc: "Yoga, sports, outdoor play, dance, mindfulness and well-being.",
      image: "/find_opp/child_wellness.jpg",
      badgeBg: "bg-lime-100 text-lime-700",
      icon: <FaHeartbeat className="text-lg" />,
      activities: [
        "Kids yoga and stretching",
        "Outdoor sports — badminton, tennis, swimming",
        "Outdoor play and team games",
        "Movement and dance fitness",
        "Mindfulness and breathing",
        "Healthy habits and well-being",
      ],
    },
    {
      id: "discovery-experiments",
      title: "Discovery & Experiments",
      desc: "Hands-on science, nature exploration, simple experiments and projects.",
      image: "/find_opp/05_magnifier_nature.avif",
      badgeBg: "bg-sky-100 text-sky-700",
      icon: <MdOutlineScience className="text-lg" />,
      activities: [
        "Discover and learn",
        "Conduct simple science experiments",
        "Explore nature and the world",
        "School science projects",
        "Make working models",
        "Hands-on problem-solving",
        "Something else you would like to explore",
      ],
    },
  ],
  Seniors: [
    {
      id: "games-puzzles",
      title: "Games & Puzzles",
      desc: "Chess, carrom, word games, sudoku, bridge and more.",
      image: "/find_opp/senior_games.jpg",
      badgeBg: "bg-orange-100 text-orange-700",
      icon: <IoExtensionPuzzle className="text-lg" />,
      activities: [
        "Chess and strategy games",
        "Carrom and indoor board games",
        "Word games and crosswords",
        "Sudoku and logic puzzles",
        "Bridge and card games",
      ],
    },
    {
      id: "arts-performance",
      title: "Arts & Performance",
      desc: "Painting, music, singing, theatre, crafts and creative expression.",
      image: "/find_opp/senior_arts_painting.jpg",
      badgeBg: "bg-rose-100 text-rose-700",
      icon: <MdPalette className="text-lg" />,
      activities: [
        "Painting and sketching",
        "Classical and light music",
        "Singing and bhajan groups",
        "Theatre and cultural clubs",
        "Knitting, crafts and DIY decor",
        "Creative expression in any field",
      ],
    },
    {
      id: "technology-making",
      title: "Technology & Making",
      desc: "Digital skills, smartphones, online services, photography and creative projects.",
      image: "/find_opp/senior_tech.jpg",
      badgeBg: "bg-emerald-100 text-emerald-700",
      icon: <MdPrecisionManufacturing className="text-lg" />,
      activities: [
        "Smartphone and tablet basics",
        "Online banking and digital payments safety",
        "Video calling and social apps",
        "Digital photography and photo albums",
        "Online services and bookings",
        "Creative home and hobby projects",
      ],
    },
    {
      id: "reading-writing",
      title: "Reading & Writing",
      desc: "Book clubs, literature discussions, memoir writing and storytelling.",
      image: "/find_opp/08_grandmother_reading.avif",
      badgeBg: "bg-purple-100 text-purple-700",
      icon: <MdOutlineMenuBook className="text-lg" />,
      activities: [
        "Reading aloud and audio books",
        "Senior book clubs",
        "Literature and poetry discussions",
        "Memoir and life-story writing",
        "Storytelling and sharing wisdom",
      ],
    },
    {
      id: "wellness-fitness",
      title: "Wellness & Fitness",
      desc: "Yoga, walking groups, physiotherapy, mindfulness and well-being.",
      image: "/find_opp/12_elderly_couple_walk_2.avif",
      badgeBg: "bg-lime-100 text-lime-700",
      icon: <FaHeartbeat className="text-lg" />,
      activities: [
        "Gentle yoga and pranayama",
        "Morning walking groups",
        "Physiotherapy and mobility support",
        "Chair exercises and balance",
        "Mindfulness and meditation",
        "Nutrition and holistic well-being",
      ],
    },
    {
      id: "discovery-experiments",
      title: "Discovery & Experiments",
      desc: "Gardening, nature walks, hobby projects, bird watching and lifelong learning.",
      image: "/find_opp/senior_discovery.jpg",
      badgeBg: "bg-sky-100 text-sky-700",
      icon: <MdOutlineScience className="text-lg" />,
      activities: [
        "Home and terrace gardening",
        "Nature walks and park meetups",
        "Bird watching",
        "Lifelong learning workshops",
        "Cultural heritage exploration",
        "Hobby projects and mentoring",
        "Something else you would like to explore",
      ],
    },
  ],
  Everyone: [
    {
      id: "games-puzzles",
      title: "Games & Puzzles",
      desc: "Board games, chess, carrom, puzzles, card games and family fun.",
      image: "/find_opp/everyone_games.jpg",
      badgeBg: "bg-orange-100 text-orange-700",
      icon: <IoExtensionPuzzle className="text-lg" />,
      activities: [
        "Indoor games — chess, Ludo, carrom",
        "Jigsaw puzzles — regular and 3D",
        "Mathematical and logic puzzles",
        "Card games and family tournaments",
        "Outdoor sports — badminton, tennis, swimming",
      ],
    },
    {
      id: "arts-performance",
      title: "Arts & Performance",
      desc: "Music, dance, theatre, painting, crafts and shared creative sessions.",
      image: "/find_opp/02_art_painting.avif",
      badgeBg: "bg-rose-100 text-rose-700",
      icon: <MdPalette className="text-lg" />,
      activities: [
        "Music and group singing",
        "Dance and movement",
        "Theatre and storytelling",
        "Painting and drawing",
        "Creative arts and crafts",
        "Creative expression in any field",
      ],
    },
    {
      id: "technology-making",
      title: "Technology & Making",
      desc: "Digital skills, coding, LEGO, photography, cooking and DIY projects.",
      image: "/find_opp/everyone_tech.jpg",
      badgeBg: "bg-emerald-100 text-emerald-700",
      icon: <MdPrecisionManufacturing className="text-lg" />,
      activities: [
        "Digital skills and smartphone help",
        "Create computer games and apps",
        "LEGO and family building projects",
        "Photography and memory albums",
        "Build and invent DIY projects",
        "Intergenerational cooking and baking",
      ],
    },
    {
      id: "reading-writing",
      title: "Reading & Writing",
      desc: "Reading aloud, book clubs, memoir writing, creative writing and stories.",
      image: "/find_opp/everyone_reading.jpg",
      badgeBg: "bg-purple-100 text-purple-700",
      icon: <MdOutlineMenuBook className="text-lg" />,
      activities: [
        "Reading aloud across generations",
        "Community book clubs",
        "Literature and poetry sharing",
        "Creative and memoir writing",
        "Writing and publishing stories",
      ],
    },
    {
      id: "wellness-fitness",
      title: "Wellness & Fitness",
      desc: "Yoga, walking groups, outdoor play, mindfulness and active living.",
      image: "/find_opp/everyone_wellness.jpg",
      badgeBg: "bg-lime-100 text-lime-700",
      icon: <FaHeartbeat className="text-lg" />,
      activities: [
        "Yoga and stretching",
        "Walking and park groups",
        "Outdoor games and sports",
        "Dance fitness",
        "Mindfulness and relaxation",
        "Healthy living and well-being",
      ],
    },
    {
      id: "discovery-experiments",
      title: "Discovery & Experiments",
      desc: "Gardening, science, nature walks, lifelong learning and shared projects.",
      image: "/find_opp/09_grandparent_child_gardening.avif",
      badgeBg: "bg-sky-100 text-sky-700",
      icon: <MdOutlineScience className="text-lg" />,
      activities: [
        "Gardening and plant care",
        "Nature walks and exploration",
        "Science experiments and models",
        "Lifelong learning and skill exchange",
        "Hands-on problem-solving",
        "Community hobby projects",
        "Something else you would like to explore",
      ],
    },
  ],
};

export function getCategoriesForAgeGroups(selectedGroups) {
  const groups = Array.isArray(selectedGroups)
    ? selectedGroups
    : selectedGroups
      ? [selectedGroups]
      : ["Children"];

  if (groups.length === 0 || groups.includes("Everyone")) {
    return CATEGORIES_BY_AGE.Everyone;
  }
  if (groups.length === 1 && CATEGORIES_BY_AGE[groups[0]]) {
    return CATEGORIES_BY_AGE[groups[0]];
  }

  // Merge multiple selected groups (e.g., Children + Seniors) preserving order
  const primary = CATEGORIES_BY_AGE[groups[0]] || CATEGORIES_BY_AGE.Everyone;
  return primary.map((cat) => {
    const mergedActivities = new Set(cat.activities);
    groups.slice(1).forEach((g) => {
      const otherCat = (CATEGORIES_BY_AGE[g] || []).find((c) => c.id === cat.id);
      otherCat?.activities.forEach((a) => mergedActivities.add(a));
    });
    return {
      ...cat,
      activities: Array.from(mergedActivities),
    };
  });
}
