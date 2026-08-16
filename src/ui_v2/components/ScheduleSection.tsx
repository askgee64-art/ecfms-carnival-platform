"use client";
import React, { useState } from "react";
import { FESTIVAL_SCHEDULE } from "../data/carnivalData";
import { EventItem } from "../types";
import {
  Calendar,
  MapPin,
  Clock,
  Star,
  Bookmark,
  Check,
  Filter,
  Sparkles,
} from "lucide-react";

export const ScheduleSection: React.FC = () => {
  const [selectedDay, setSelectedDay] = useState<number | "All">("All");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [savedEvents, setSavedEvents] = useState<string[]>([]);
  const [notification, setNotification] = useState<string | null>(null);

  const categories = [
    "All",
    "Ceremony",
    "Masquerade",
    "Concert",
    "Summit",
    "Culinary",
    "Exhibition",
  ];
  const days = ["All", 1, 2, 3];

  const filteredEvents = FESTIVAL_SCHEDULE.filter((ev) => {
    const matchDay = selectedDay === "All" || ev.day === selectedDay;
    const matchCategory =
      selectedCategory === "All" || ev.category === selectedCategory;
    return matchDay && matchCategory;
  });

  const toggleBookmark = (id: string, title: string) => {
    if (savedEvents.includes(id)) {
      setSavedEvents(savedEvents.filter((e) => e !== id));
      showToast(`Removed "${title}" from itinerary`);
    } else {
      setSavedEvents([...savedEvents, id]);
      showToast(`Added "${title}" to your carnival itinerary!`);
    }
  };

  const showToast = (msg: string) => {
    setNotification(msg);
    setTimeout(() => setNotification(null), 3000);
  };

  return (
    <section
      id="schedule"
      className="relative z-10 bg-stone-950 py-24 text-white border-t border-[#E8B923]/20"
    >
      {/* Toast Notification */}
      {notification && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center space-x-2 rounded-2xl border border-[#E8B923] bg-black p-4 text-xs font-semibold text-amber-200 shadow-2xl shadow-[#E8B923]/30">
          <Sparkles className="h-4 w-4 text-[#E8B923]" />
          <span>{notification}</span>
        </div>
      )}

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center space-x-2 rounded-full border border-amber-500/30 bg-amber-950/30 px-4 py-1 text-xs font-semibold text-[#E8B923] uppercase tracking-widest mb-3">
            <Calendar className="h-3.5 w-3.5" />
            <span>3 Days of Grand Celebration</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-extrabold text-amber-100 tracking-tight">
            Official Festival Schedule <br />
            <span className="bg-gradient-to-r from-[#E8B923] via-amber-400 to-amber-600 bg-clip-text text-transparent">
              Enugu • December 2026
            </span>
          </h2>
          <p className="mt-4 text-xs sm:text-sm text-stone-400 font-light">
            Plan your journey across Michael Okpara Square, Nike Lake Resort,
            and heritage sites in Coal City.
          </p>
        </div>

        {/* Filter Toolbar */}
        <div className="rounded-2xl border border-white/10 bg-stone-900/90 p-6 mb-10 shadow-xl">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            {/* Day Selector */}
            <div className="flex items-center space-x-2 overflow-x-auto pb-2 md:pb-0 no-scrollbar">
              <span className="text-xs font-bold text-[#E8B923] uppercase tracking-wider whitespace-nowrap mr-2">
                Select Day:
              </span>
              {days.map((d) => (
                <button
                  key={String(d)}
                  onClick={() => setSelectedDay(d as number | "All")}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-all whitespace-nowrap ${
                    selectedDay === d
                      ? "bg-[#E8B923] text-black shadow-md"
                      : "bg-stone-800 text-stone-300 hover:bg-stone-700"
                  }`}
                >
                  {d === "All" ? "All 3 Days" : `Day ${d}`}
                </button>
              ))}
            </div>

            {/* Category Filter */}
            <div className="flex items-center space-x-2 overflow-x-auto pb-2 md:pb-0 no-scrollbar">
              <Filter className="h-4 w-4 text-[#E8B923] shrink-0" />
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`rounded-full px-3.5 py-1 text-[11px] font-semibold transition-all whitespace-nowrap ${
                    selectedCategory === cat
                      ? "bg-amber-500/20 text-[#E8B923] border border-[#E8B923]"
                      : "text-stone-400 border border-transparent hover:text-stone-200"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Event Schedule List */}
        <div className="space-y-4">
          {filteredEvents.map((event) => {
            const isBookmarked = savedEvents.includes(event.id);
            return (
              <div
                key={event.id}
                className={`group relative flex flex-col md:flex-row items-start md:items-center justify-between rounded-2xl border p-6 transition-all duration-300 ${
                  event.featured
                    ? "border-[#E8B923]/50 bg-gradient-to-r from-stone-900 via-stone-900/90 to-amber-950/20 shadow-lg shadow-[#E8B923]/5"
                    : "border-white/10 bg-stone-900/50 hover:border-white/20"
                }`}
              >
                {/* Left Metadata Column */}
                <div className="flex items-start space-x-4 mb-4 md:mb-0">
                  <div className="flex flex-col items-center justify-center rounded-xl bg-black border border-amber-500/30 p-3 min-w-[70px] text-center shrink-0">
                    <span className="text-[10px] font-bold text-[#E8B923] uppercase">
                      Day {event.day}
                    </span>
                    <span className="font-serif text-lg font-bold text-white">
                      {event.date.split(",")[0]}
                    </span>
                  </div>

                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <span className="rounded-full bg-stone-800 px-2.5 py-0.5 text-[10px] font-semibold text-amber-200 border border-white/10">
                        {event.category}
                      </span>
                      {event.igboTitle && (
                        <span className="text-xs font-serif italic text-[#E8B923]">
                          "{event.igboTitle}"
                        </span>
                      )}
                      {event.featured && (
                        <span className="flex items-center space-x-1 rounded-full bg-[#E8B923]/20 px-2.5 py-0.5 text-[10px] font-bold text-[#E8B923]">
                          <Star className="h-3 w-3 fill-current" />
                          <span>Flagship Event</span>
                        </span>
                      )}
                    </div>

                    <h3 className="font-serif text-lg sm:text-xl font-bold text-amber-100 group-hover:text-[#E8B923] transition-colors">
                      {event.title}
                    </h3>

                    <p className="mt-1 text-xs text-stone-300 max-w-2xl font-light">
                      {event.description}
                    </p>

                    <div className="mt-3 flex flex-wrap items-center gap-4 text-xs text-stone-400">
                      <span className="flex items-center space-x-1">
                        <Clock className="h-3.5 w-3.5 text-[#E8B923]" />
                        <span>{event.time}</span>
                      </span>
                      <span className="flex items-center space-x-1">
                        <MapPin className="h-3.5 w-3.5 text-[#E8B923]" />
                        <span>{event.location}</span>
                      </span>
                      {event.speakerOrPerformer && (
                        <span className="text-amber-200/80 italic">
                          Patron/Guest: {event.speakerOrPerformer}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Right Action Button */}
                <div className="w-full md:w-auto shrink-0 pt-2 md:pt-0">
                  <button
                    onClick={() => toggleBookmark(event.id, event.title)}
                    className={`w-full md:w-auto flex items-center justify-center space-x-2 rounded-xl px-4 py-2.5 text-xs font-semibold transition-all ${
                      isBookmarked
                        ? "bg-[#E8B923] text-black shadow-md"
                        : "border border-amber-500/30 bg-stone-800/80 text-amber-200 hover:bg-stone-700 hover:border-[#E8B923]"
                    }`}
                  >
                    {isBookmarked ? (
                      <>
                        <Check className="h-4 w-4" />
                        <span>Saved to Itinerary</span>
                      </>
                    ) : (
                      <>
                        <Bookmark className="h-4 w-4" />
                        <span>Add to Itinerary</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            );
          })}

          {filteredEvents.length === 0 && (
            <div className="text-center py-12 rounded-2xl border border-dashed border-stone-800 p-8">
              <p className="text-sm text-stone-400">
                No events match your specific filter criteria. Select "All 3
                Days" or "All Categories" to view full schedule.
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
