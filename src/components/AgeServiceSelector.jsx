import React, { useState } from "react";
import { FaCheck } from "react-icons/fa";
import { DiscoveryStepCard, SkillCategoryGrid } from "./CareDiscoveryTemplate";
import {
    AGE_CATEGORY_CARDS,
    getCategoriesForAgeGroups,
} from "../data/ageCategoryServices";

export const activitiesForAge = (ageId) =>
    getCategoriesForAgeGroups([ageId]).flatMap((cat) => cat.activities);

// value shape: { [ageId]: string[] }. A key being present means that age is ticked.
export default function AgeServiceSelector({
    value,
    onChange,
    canEdit,
    otherText,
    onOtherTextChange,
}) {
    const [activeAge, setActiveAge] = useState(AGE_CATEGORY_CARDS[0]?.id);
    const [expanded, setExpanded] = useState(null);

    const categories = getCategoriesForAgeGroups([activeAge]);
    const selected = value[activeAge] || [];
    const totalSelected = Object.values(value).reduce(
        (sum, list) => sum + (list?.length || 0),
        0
    );

    const openTab = (ageId) => {
        setActiveAge(ageId);
        setExpanded(null);
    };

    const toggleAge = (ageId) => {
        if (!canEdit()) return;
        openTab(ageId);
        onChange((prev) => {
            const next = { ...prev };
            if (ageId in next) delete next[ageId];
            else next[ageId] = [];
            return next;
        });
    };

    // Changing an option also ticks its age group
    const updateActive = (getNext) => {
        if (!canEdit()) return;
        onChange((prev) => ({
            ...prev,
            [activeAge]: getNext(prev[activeAge] || []),
        }));
    };

    return (
        <>
            <DiscoveryStepCard
                stepNumber={1}
                badgeVariant="rose"
                title="Who would you like to connect with?"
                subtitle="Tick the age groups you can serve, then choose what you can offer each one."
            >
                    <div className={`grid grid-cols-1 ${AGE_CATEGORY_CARDS.length === 2 ? "md:grid-cols-2" : "md:grid-cols-3"} gap-4`}>
                        {AGE_CATEGORY_CARDS.map((opt) => {
                            const label = opt.title || opt.label || opt.id;
                            const isActive = opt.id === activeAge;
                            const isChecked = opt.id in value;
                            const count = value[opt.id]?.length || 0;
                            return (
                                <div
                                    key={opt.id}
                                    className={`group relative flex flex-col overflow-hidden rounded-2xl border-2 text-left transition-all duration-200 bg-white ${isActive ? opt.activeClass : opt.borderClass
                                        } hover:-translate-y-0.5`}
                                >
                                    <div className={`px-4 py-4 flex items-center justify-between gap-3 h-full ${opt.headerBg}`}>
                                        <button
                                            type="button"
                                            aria-pressed={isActive}
                                            onClick={() => openTab(opt.id)}
                                            className="flex items-center gap-3 min-w-0 flex-1 text-left cursor-pointer"
                                        >
                                            <span className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 shadow-2xs ${opt.iconBg}`}>
                                                {opt.icon}
                                            </span>
                                            <div className="min-w-0">
                                                <h3 className="font-bold text-base sm:text-lg text-[#112540] leading-tight truncate">
                                                    {label}
                                                </h3>
                                                <p className="text-xs text-slate-600 leading-snug mt-0.5 truncate">
                                                    {opt.subtitle}
                                                </p>
                                                {count > 0 && (
                                                    <p className="text-[11px] font-semibold text-[#E8436E] mt-0.5 truncate">
                                                        {count} selected
                                                    </p>
                                                )}
                                            </div>
                                        </button>
                                        <span className="relative w-6 h-6 shrink-0">
                                            <input
                                                type="checkbox"
                                                aria-label={`Offer services for ${label}`}
                                                checked={isChecked}
                                                onChange={() => toggleAge(opt.id)}
                                                className="peer appearance-none w-6 h-6 rounded-full border-2 border-slate-300 bg-white checked:bg-[#E8436E] checked:border-[#E8436E] focus-visible:ring-2 focus-visible:ring-rose-400 cursor-pointer shadow-xs"
                                            />
                                            <FaCheck className="pointer-events-none absolute inset-0 m-auto text-[11px] text-white opacity-0 peer-checked:opacity-100" />
                                        </span>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
            </DiscoveryStepCard>

            <DiscoveryStepCard
                stepNumber={2}
                badgeVariant="rose"
                title="What do you enjoy?"
                subtitle="Open each category and tick as many activities as you can offer. Tap the picture to expand."
                rightBadge={
                    <span className="text-xs font-bold px-3.5 py-1.5 rounded-full bg-rose-50 text-[#E8436E] border border-rose-200/80">
                        {totalSelected} interests selected
                    </span>
                }
            >
                <SkillCategoryGrid
                    categories={categories}
                    expandedCategory={expanded}
                    onCategoryClick={(id) => setExpanded((p) => (p === id ? null : id))}
                    selectedItems={selected}
                    onToggleItem={(act) =>
                        updateActive((list) =>
                            list.includes(act) ? list.filter((a) => a !== act) : [...list, act]
                        )
                    }
                    onSelectAll={(cat) =>
                        updateActive((list) => [...new Set([...list, ...cat.activities])])
                    }
                    onClearCategory={(cat) =>
                        updateActive((list) => list.filter((a) => !cat.activities.includes(a)))
                    }
                    customInputConfig={{
                        categoryId: "discovery-experiments",
                        triggerActivity: "Something else you would like to explore",
                        value: otherText,
                        onChange: onOtherTextChange,
                        placeholder: "Tell us your other interests or talents...",
                    }}
                />
            </DiscoveryStepCard >
        </>
    );
}