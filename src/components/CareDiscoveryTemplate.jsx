import React from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./footer";
import { FaArrowRight, FaCheck, FaSeedling, FaTimes, FaUserFriends } from "react-icons/fa";
import { FiChevronDown, FiChevronUp } from "react-icons/fi";
import { IoSparkles } from "react-icons/io5";

export function DiscoveryPageShell({ children }) {
  return (
    <div className="flex flex-col min-h-screen font-sans text-slate-800 antialiased bg-[#FAF7F5]">
      <Navbar />
      <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-8 lg:px-14 py-8 sm:py-10 w-full space-y-8 sm:space-y-10">
        {children}
      </main>
      <Footer />
    </div>
  );
}

export function DiscoveryHero({
  badgeText,
  eyebrowNote,
  title,
  highlightSubtitle,
  description,
  calloutCards,
}) {
  const hasCallouts = Array.isArray(calloutCards) && calloutCards.length > 0;

  return (
    <section className="relative overflow-hidden rounded-[28px] bg-gradient-to-br from-[#fdf2ee] via-white to-[#edf7f6] border border-rose-200/70 shadow-sm">
      {/* Top gradient accent bar */}
      <div className="h-1.5 w-full bg-gradient-to-r from-[#E8436E] via-amber-400 to-teal-500" />

      <div className="relative p-6 sm:p-8 lg:p-10">
        <div className="absolute -top-24 -right-24 w-72 h-72 bg-rose-200/25 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-72 h-72 bg-teal-200/25 rounded-full blur-3xl pointer-events-none" />

        <div
          className={`relative z-10 ${
            hasCallouts
              ? "grid grid-cols-1 lg:grid-cols-12 lg:items-center gap-6 lg:gap-8"
              : "max-w-3xl"
          }`}
        >
          <div className={`${hasCallouts ? "lg:col-span-7" : ""} space-y-3.5`}>
            <div className="flex flex-wrap items-center gap-2.5">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-rose-200/80 text-[#E8436E] text-xs font-bold uppercase tracking-wider shadow-2xs">
                <IoSparkles className="text-[#E8436E]" />
                <span>{badgeText}</span>
              </div>

              {eyebrowNote && (
                <span className="text-[11px] sm:text-xs font-semibold text-slate-500 tracking-wide">
                  {eyebrowNote}
                </span>
              )}
            </div>

            <h1 className="font-serif-display text-3xl sm:text-4xl lg:text-[2.65rem] font-bold text-[#112540] tracking-tight leading-[1.14]">
              {title}
            </h1>

            {highlightSubtitle && (
              <p className="text-base sm:text-lg font-semibold text-[#E8436E]">
                {highlightSubtitle}
              </p>
            )}

            <div className="text-sm sm:text-base text-slate-600 leading-relaxed font-medium max-w-2xl">
              {description}
            </div>
          </div>

          {hasCallouts && (
            <div className="lg:col-span-5 space-y-3">
              {calloutCards.map((card, idx) => {
                const isTeal = card.accent === "teal";
                return (
                  <div
                    key={idx}
                    className={`flex items-start gap-3.5 p-4 rounded-2xl bg-white/95 backdrop-blur-xs border shadow-xs hover:shadow-md transition-all duration-200 ${
                      isTeal
                        ? "border-teal-200/80 hover:border-teal-300"
                        : "border-rose-200/80 hover:border-rose-300"
                    }`}
                  >
                    <div
                      className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 text-base border shadow-2xs ${
                        isTeal
                          ? "bg-teal-50 text-teal-600 border-teal-100"
                          : "bg-rose-50 text-[#E8436E] border-rose-100"
                      }`}
                    >
                      {card.icon}
                    </div>
                    <div className="min-w-0">
                      <h4 className="text-xs sm:text-sm font-bold text-[#112540]">
                        {card.title}
                      </h4>
                      <p className="text-xs text-slate-600 leading-snug mt-0.5">
                        {card.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

const badgeVariantClasses = {
  rose: "bg-gradient-to-br from-[#E8436E] to-rose-500 text-white shadow-sm shadow-rose-500/25",
  teal: "bg-teal-600 text-white shadow-sm shadow-teal-600/20",
  navy: "bg-[#112540] text-white shadow-sm",
};

export function DiscoveryStepCard({
  stepNumber,
  badgeVariant = "rose",
  title,
  subtitle,
  rightBadge,
  className = "",
  children,
}) {
  return (
    <section
      className={`bg-white rounded-[28px] p-6 sm:p-8 border border-rose-100/80 shadow-sm space-y-6 ${className}`}
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
        <div className="flex items-center gap-3.5">
          <span
            className={`w-9 h-9 rounded-2xl flex items-center justify-center text-sm font-bold shrink-0 ${badgeVariantClasses[badgeVariant] || badgeVariantClasses.rose
              }`}
          >
            {stepNumber}
          </span>
          <div>
            <h2 className="font-serif-display text-lg sm:text-xl font-bold text-[#112540]">
              {title}
            </h2>
            {subtitle && (
              <p className="text-xs text-slate-500 mt-0.5">{subtitle}</p>
            )}
          </div>
        </div>

        {rightBadge && <div className="flex items-center gap-2">{rightBadge}</div>}
      </div>

      {children}
    </section>
  );
}

export function AgeCategoryCardsGrid({
  options,
  selectedIds,
  onSelect,
  multiSelect = false,
}) {
  const isSelected = (id) =>
    Array.isArray(selectedIds) ? selectedIds.includes(id) : selectedIds === id;

  return (
    <div className={`grid grid-cols-1 ${options.length === 2 ? "md:grid-cols-2" : "md:grid-cols-3"} gap-4`}>
      {options.map((opt) => {
        const active = isSelected(opt.id);
        return (
          <button
            key={opt.id}
            type="button"
            role={multiSelect ? "checkbox" : undefined}
            aria-checked={multiSelect ? active : undefined}
            onClick={() => onSelect(opt.id)}
            className={`group flex flex-col overflow-hidden rounded-2xl border-2 text-left transition-all duration-200 cursor-pointer bg-white ${active ? opt.activeClass : opt.borderClass
              } hover:-translate-y-0.5`}
          >
            <div className={`px-4 py-4 flex items-center justify-between gap-3 h-full ${opt.headerBg}`}>
              <div className="flex items-center gap-3 min-w-0">
                <span className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 shadow-2xs ${opt.iconBg}`}>
                  {opt.icon}
                </span>
                <div className="min-w-0">
                  <h3 className="font-bold text-base sm:text-lg text-[#112540] leading-tight truncate">
                    {opt.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-snug mt-0.5 truncate">
                    {opt.subtitle}
                  </p>
                </div>
              </div>
              {multiSelect ? (
                <span
                  className={`w-5 h-5 rounded-md border-2 flex items-center justify-center text-[10px] shrink-0 transition-colors ${active
                    ? `${opt.checkBg} border-transparent text-white shadow-xs`
                    : "bg-white border-slate-300 text-transparent group-hover:border-slate-400"
                    }`}
                >
                  <FaCheck />
                </span>
              ) : (
                active && (
                  <span className={`w-6 h-6 rounded-full ${opt.checkBg} text-white flex items-center justify-center text-[11px] shrink-0 shadow-xs`}>
                    <FaCheck />
                  </span>
                )
              )}
            </div>
          </button>
        );
      })}
    </div>
  );
}

export function SkillCategoryGrid({
  categories,
  expandedCategory,
  onCategoryClick,
  selectedItems,
  onToggleItem,
  onSelectAll,
  onClearCategory,
  customInputConfig,
}) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-3.5">
      {categories.map((cat) => {
        const isExpanded = expandedCategory === cat.id;
        const selectedCount = cat.activities.filter((act) =>
          selectedItems.includes(act)
        ).length;

        return (
          <div
            key={cat.id}
            className={`flex flex-col rounded-2xl border transition-all duration-200 overflow-hidden ${isExpanded
              ? "border-rose-400 ring-2 ring-rose-200/80 shadow-md bg-rose-50/20"
              : "border-slate-200/80 hover:border-rose-300 bg-white shadow-xs hover:shadow-sm"
              }`}
          >
            <div
              onClick={() => onCategoryClick(cat.id)}
              role="button"
              tabIndex={0}
              className="cursor-pointer group flex flex-col"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">
                <img
                  src={cat.image}
                  alt={cat.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/65 via-slate-900/10 to-transparent" />
                <div className="absolute bottom-2.5 left-2.5 right-2.5 flex items-center justify-between text-white">
                  <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-black/45 backdrop-blur-xs">
                    {cat.activities.length} options
                  </span>
                  {selectedCount > 0 && (
                    <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-[#E8436E] text-white shadow-2xs">
                      ✓ {selectedCount} selected
                    </span>
                  )}
                </div>
              </div>

              <div className="p-3.5 flex flex-col justify-between flex-1">
                <div className="flex items-center gap-2">
                  <span className={`p-1.5 rounded-lg ${cat.badgeBg}`}>
                    {cat.icon}
                  </span>
                  <h3 className="font-bold text-sm text-[#112540] group-hover:text-[#E8436E] transition-colors">
                    {cat.title}
                  </h3>
                </div>
                <p className="text-[11px] text-slate-500 mt-1.5 line-clamp-2 leading-snug">
                  {cat.desc}
                </p>

                <div className="flex items-center justify-between text-xs font-semibold text-[#E8436E] pt-2.5 mt-2.5 border-t border-slate-100">
                  <span>{isExpanded ? "Hide activities" : "View & Select"}</span>
                  {isExpanded ? <FiChevronUp /> : <FiChevronDown />}
                </div>
              </div>
            </div>

            {isExpanded && (
              <div className="p-3.5 bg-[#fdf2ee]/70 border-t border-rose-200/70 space-y-2.5 animate-fadeIn">
                <div className="flex items-center justify-between text-[11px] font-semibold text-slate-500 pb-1">
                  <button
                    type="button"
                    onClick={() => onSelectAll(cat)}
                    className="text-[#E8436E] hover:underline cursor-pointer"
                  >
                    Select all
                  </button>
                  <button
                    type="button"
                    onClick={() => onClearCategory(cat)}
                    className="text-slate-500 hover:underline cursor-pointer"
                  >
                    Clear
                  </button>
                </div>

                <div className="space-y-1.5 max-h-60 overflow-y-auto pr-1">
                  {cat.activities.map((act) => {
                    const isChecked = selectedItems.includes(act);
                    return (
                      <label
                        key={act}
                        className={`flex items-start gap-2 p-2 rounded-xl text-xs transition-all cursor-pointer border ${isChecked
                          ? "bg-white border-rose-300 font-medium text-[#112540] shadow-2xs"
                          : "bg-white/70 border-transparent text-slate-600 hover:bg-white"
                          }`}
                      >
                        <input
                          type="checkbox"
                          checked={isChecked}
                          onChange={() => onToggleItem(act)}
                          className="mt-0.5 rounded text-[#E8436E] focus:ring-rose-500 accent-[#E8436E] cursor-pointer"
                        />
                        <span className="leading-snug">{act}</span>
                      </label>
                    );
                  })}
                </div>

                {customInputConfig &&
                  cat.id === customInputConfig.categoryId &&
                  selectedItems.includes(customInputConfig.triggerActivity) && (
                    <div className="pt-2">
                      <input
                        type="text"
                        value={customInputConfig.value}
                        onChange={(e) => customInputConfig.onChange(e.target.value)}
                        placeholder={customInputConfig.placeholder}
                        className="w-full text-xs px-3 py-1.5 rounded-xl border border-rose-200 bg-white focus:outline-none focus:ring-2 focus:ring-rose-400"
                      />
                    </div>
                  )}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

export function DiscoveryCtaBar({
  badgeText,
  title,
  description,
  ctaLabel,
  ctaIcon,
  onCtaClick,
  secondaryCtaLabel,
  onSecondaryCtaClick,
  ctaDisabled = false,
  disabledHint,
  selectedLabel,
  selectedItems,
  emptyMessage,
  onRemoveItem,
}) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#112540] via-[#193357] to-[#0f172a] rounded-[28px] p-6 sm:p-8 text-white shadow-lg space-y-5">
      <div className="absolute -right-16 -top-16 w-64 h-64 bg-rose-500/15 rounded-full blur-3xl pointer-events-none" />
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative z-10">
        <div className="space-y-2 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md text-rose-300 text-xs font-semibold border border-white/10">
            <IoSparkles />
            <span>{badgeText}</span>
          </div>
          <h2 className="font-serif-display text-2xl sm:text-3xl font-bold tracking-tight">
            {title}
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            {description}
          </p>
        </div>

        <div className="flex flex-col items-stretch sm:items-end gap-2 shrink-0">
          <div className="flex flex-wrap items-center justify-end gap-2.5">
            {secondaryCtaLabel && onSecondaryCtaClick && (
              <button
                type="button"
                onClick={onSecondaryCtaClick}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/25 font-bold text-sm sm:text-base transition-all cursor-pointer active:scale-95 shrink-0"
              >
                <span>{secondaryCtaLabel}</span>
                <FaArrowRight className="text-xs" />
              </button>
            )}
            <button
              type="button"
              disabled={ctaDisabled}
              onClick={onCtaClick}
              className={`inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full font-bold text-sm sm:text-base transition-all shrink-0 group ${
                ctaDisabled
                  ? "bg-white/15 text-slate-300 border border-white/15 cursor-not-allowed"
                  : "bg-gradient-to-r from-[#E8436E] to-rose-500 hover:from-[#d6335d] hover:to-rose-600 text-white shadow-lg shadow-rose-500/30 hover:shadow-xl cursor-pointer active:scale-95"
              }`}
            >
              {ctaIcon}
              <span>{ctaLabel}</span>
              <FaArrowRight className={`text-xs transition-transform ${ctaDisabled ? "" : "group-hover:translate-x-1"}`} />
            </button>
          </div>
          {ctaDisabled && disabledHint && (
            <p className="text-[11px] text-amber-200/90 text-center sm:text-right">
              {disabledHint}
            </p>
          )}
        </div>
      </div>

      <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row sm:items-center gap-2 text-xs relative z-10">
        <span className="text-slate-300 font-semibold shrink-0">
          {selectedLabel} ({selectedItems.length}):
        </span>
        <div className="flex flex-wrap gap-1.5 flex-1">
          {selectedItems.length === 0 ? (
            <span className="text-slate-400 italic">{emptyMessage}</span>
          ) : (
            selectedItems.map((act) => (
              <span
                key={act}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/12 text-white text-xs border border-white/15 backdrop-blur-xs"
              >
                <span className="truncate max-w-[200px] sm:max-w-none">{act}</span>
                <button
                  type="button"
                  onClick={() => onRemoveItem(act)}
                  className="hover:text-rose-300 cursor-pointer"
                  title="Remove item"
                >
                  <FaTimes className="text-[10px]" />
                </button>
              </span>
            ))
          )}
        </div>
      </div>
    </section>
  );
}

export function DiscoveryPhilosophyBanner({ badgeText, title, subtitle, children }) {
  const navigate = useNavigate();

  return (
    <section className="bg-gradient-to-br from-[#fdf2ee] via-[#FAF7F5] to-[#edf7f6] rounded-[28px] p-6 sm:p-8 border border-rose-200/70 shadow-sm space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="max-w-3xl space-y-2.5">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/90 border border-rose-200/80 text-[#E8436E] text-xs font-bold uppercase tracking-wider">
            <FaSeedling className="text-[#E8436E]" />
            <span>{badgeText}</span>
          </div>
          <h2 className="font-serif-display text-xl sm:text-2xl font-bold text-[#112540] leading-snug">
            {title}
          </h2>
          {subtitle && (
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-medium">
              {subtitle}
            </p>
          )}
        </div>

        {!children && (
          <button
            type="button"
            onClick={() => navigate("/about-us")}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full border-2 border-rose-300 text-[#E8436E] font-bold text-xs sm:text-sm bg-white hover:bg-rose-50 transition-all shrink-0 cursor-pointer"
          >
            <span>Learn our vision</span>
            <FaArrowRight className="text-xs" />
          </button>
        )}
      </div>

      {children}
    </section>
  );
}

export function GroupExploreBanner() {
  const navigate = useNavigate();

  return (
    <button
      type="button"
      onClick={() => navigate("/for-everyone")}
      className="relative overflow-hidden w-full text-left group flex flex-col sm:flex-row sm:items-center justify-between gap-5 p-6 sm:p-5 rounded-[28px] bg-gradient-to-r from-[#edf7f6] via-white to-[#fdf2ee] border border-teal-200/80 hover:border-[#E8436E]/50 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
    >
      <div className="absolute -right-12 -top-12 w-40 h-40 bg-teal-200/25 rounded-full blur-2xl pointer-events-none" />
      <div className="flex items-start sm:items-center gap-4 min-w-0 relative z-10">
        <span className="w-12 h-12 rounded-2xl bg-teal-600 text-white flex items-center justify-center text-xl shrink-0 shadow-sm shadow-teal-600/20">
          <FaUserFriends />
        </span>
        <div className="min-w-0">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-teal-50 border border-teal-200/80 text-teal-800 text-[10px] font-bold uppercase tracking-wider">
            Community Groups · For Everyone
          </span>
          <h3 className="font-serif-display text-lg sm:text-xl font-bold text-[#112540] group-hover:text-[#E8436E] transition-colors">
            Want to create or join a group?
          </h3>
          <p className="text-xs sm:text-sm text-slate-600 leading-snug">
            Connect around shared hobbies and interests across all ages on our For Everyone page.
          </p>
        </div>
      </div>

      <span className="relative z-10 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#E8436E] group-hover:bg-[#d6335d] text-white text-xs sm:text-sm font-bold shrink-0 shadow-sm shadow-rose-500/25 transition-colors self-start sm:self-center">
        <span>Go to For Everyone</span>
        <FaArrowRight className="text-xs group-hover:translate-x-0.5 transition-transform" />
      </span>
    </button>
  );
}
