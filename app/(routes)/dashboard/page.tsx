"use client";

import { useState, useEffect, useMemo } from "react";
import {
  Calendar as CalendarIcon,
  ChevronLeft,
  ChevronRight,
  Plus,
  Filter,
  Search,
  MapPin,
  Users,
  Clock,
  Share2,
  CalendarDays,
  Bell,
  CheckCircle2,
  X,
  Video,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import Link from "next/link";
import { useQuery, useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";
import { useUser } from "@clerk/nextjs";
import { UserButton, SignOutButton } from "@clerk/nextjs";
import { LogOut } from "lucide-react";

const categories = [
  {
    id: "all",
    name: "All Events",
    color:
      "bg-neutral-100 text-neutral-800 dark:bg-neutral-800 dark:text-neutral-200",
    dot: "bg-neutral-500",
  },
  {
    id: "academic",
    name: "Academic",
    color: "bg-blue-100 text-blue-800 dark:bg-blue-950/70 dark:text-blue-300",
    dot: "bg-blue-500",
  },
  {
    id: "sports",
    name: "Sports",
    color:
      "bg-emerald-100 text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300",
    dot: "bg-emerald-500",
  },
  {
    id: "cultural",
    name: "Cultural",
    color:
      "bg-purple-100 text-purple-800 dark:bg-purple-950/70 dark:text-purple-300",
    dot: "bg-purple-500",
  },
  {
    id: "technical",
    name: "Technical",
    color:
      "bg-orange-100 text-orange-800 dark:bg-orange-950/70 dark:text-orange-300",
    dot: "bg-orange-500",
  },
  {
    id: "career",
    name: "Career",
    color: "bg-rose-100 text-rose-800 dark:bg-rose-950/70 dark:text-rose-300",
    dot: "bg-rose-500",
  },
  {
    id: "entrepreneurship",
    name: "Entrepreneurship",
    color:
      "bg-amber-100 text-amber-800 dark:bg-amber-950/70 dark:text-amber-300",
    dot: "bg-amber-500",
  },
  {
    id: "social",
    name: "Social",
    color: "bg-pink-100 text-pink-800 dark:bg-pink-950/70 dark:text-pink-300",
    dot: "bg-pink-500",
  },
];

const weekDays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const months = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

// Timezone-safe YYYY-MM-DD formatter (prevents IST UTC offset shift)
const formatDateLocal = (date: Date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};

const EventCalendarPage = () => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [viewMode, setViewMode] = useState<"month" | "week" | "day">("month");
  const [selectedEvent, setSelectedEvent] = useState<any>(null);
  const [showEventModal, setShowEventModal] = useState(false);
  const [showFilterMenu, setShowFilterMenu] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);

  const { user, isLoaded } = useUser();
  const createUser = useMutation(api.users.createUser);
  const dbUser = useQuery(api.users.getCurrentUser);
  const events = useQuery(api.events.getAllEvents);

  useEffect(() => {
    if (!isLoaded || !user) return;

    createUser({
      name: user.fullName || "No Name",
      email: user.primaryEmailAddress?.emailAddress || "",
      image: user.imageUrl,
    });
  }, [user, isLoaded, createUser]);

  // Dynamic monthly stats
  const stats = useMemo(() => {
    if (!events)
      return { thisMonth: 0, total: 0, totalAttendees: 0, online: 0 };
    const month = currentDate.getMonth();
    const year = currentDate.getFullYear();

    const thisMonthEvents = events.filter((e) => {
      const d = new Date(e.startDate);
      return d.getMonth() === month && d.getFullYear() === year;
    });

    return {
      thisMonth: thisMonthEvents.length,
      total: events.length,
      totalAttendees: events.reduce((sum, e) => sum + (e.attendees || 0), 0),
      online: events.filter((e) => e.locationType === "online").length,
    };
  }, [events, currentDate]);

  // Loading Skeleton
  if (!events) {
    return (
      <div className="min-h-screen bg-neutral-50 p-4 sm:p-6 dark:bg-neutral-950">
        <div className="mx-auto max-w-7xl animate-pulse">
          <div className="mb-8 flex items-center gap-3">
            <div className="h-12 w-12 rounded-2xl bg-neutral-200 dark:bg-neutral-800" />
            <div>
              <div className="mb-2 h-6 w-48 rounded bg-neutral-200 dark:bg-neutral-800" />
              <div className="h-4 w-64 rounded bg-neutral-200 dark:bg-neutral-800" />
            </div>
          </div>

          <div className="flex flex-col gap-6 lg:flex-row">
            <div className="space-y-6 lg:w-2/3">
              <div className="rounded-3xl border border-neutral-200 bg-white p-6 dark:border-neutral-800 dark:bg-neutral-900">
                <div className="mb-6 flex items-center justify-between">
                  <div className="h-6 w-36 rounded bg-neutral-200 dark:bg-neutral-800" />
                  <div className="h-9 w-44 rounded-lg bg-neutral-200 dark:bg-neutral-800" />
                </div>
                <div className="grid grid-cols-7 gap-2">
                  {[...Array(7)].map((_, i) => (
                    <div
                      key={i}
                      className="h-4 rounded bg-neutral-200 dark:bg-neutral-800"
                    />
                  ))}
                  {[...Array(35)].map((_, i) => (
                    <div
                      key={i}
                      className="h-20 rounded-xl bg-neutral-100 dark:bg-neutral-800/50"
                    />
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-6 lg:w-1/3">
              <div className="h-48 rounded-3xl border border-neutral-200 bg-white p-6 dark:border-neutral-800 dark:bg-neutral-900" />
              <div className="h-56 rounded-3xl border border-neutral-200 bg-white p-6 dark:border-neutral-800 dark:bg-neutral-900" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDay = firstDay.getDay();

    const days = [];

    // Previous month days
    const prevMonthLastDay = new Date(year, month, 0).getDate();
    for (let i = startingDay - 1; i >= 0; i--) {
      days.push({
        date: new Date(year, month - 1, prevMonthLastDay - i),
        isCurrentMonth: false,
        isToday: false,
      });
    }

    // Current month days
    const today = new Date();
    for (let i = 1; i <= daysInMonth; i++) {
      const dayDate = new Date(year, month, i);
      days.push({
        date: dayDate,
        isCurrentMonth: true,
        isToday:
          dayDate.getDate() === today.getDate() &&
          dayDate.getMonth() === today.getMonth() &&
          dayDate.getFullYear() === today.getFullYear(),
      });
    }

    // Next month days
    const totalCells = 42;
    const nextMonthDays = totalCells - days.length;
    for (let i = 1; i <= nextMonthDays; i++) {
      days.push({
        date: new Date(year, month + 1, i),
        isCurrentMonth: false,
        isToday: false,
      });
    }

    return days;
  };

  const days = getDaysInMonth(currentDate);

  const getEventsForDate = (date: Date) => {
    const dateStr = formatDateLocal(date);
    return events.filter((event) => event.startDate === dateStr);
  };

  const filteredEvents = events.filter((event) => {
    const query = searchQuery.toLowerCase();
    const matchesSearch =
      event.title.toLowerCase().includes(query) ||
      event.description.toLowerCase().includes(query) ||
      (event.locationType === "physical" &&
        event.physicalLocation?.toLowerCase().includes(query)) ||
      (event.locationType === "online" &&
        event.onlineLink?.toLowerCase().includes(query));

    const matchesCategory =
      selectedCategories.length === 0 ||
      selectedCategories.includes("all") ||
      selectedCategories.includes(event.category);

    return matchesSearch && matchesCategory;
  });

  const handlePrevMonth = () => {
    setCurrentDate(
      new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1),
    );
  };

  const handleNextMonth = () => {
    setCurrentDate(
      new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1),
    );
  };

  const handleToday = () => setCurrentDate(new Date());

  const toggleCategory = (categoryId: string) => {
    if (categoryId === "all") {
      setSelectedCategories([]);
    } else {
      setSelectedCategories((prev) => {
        const cleaned = prev.filter((c) => c !== "all");
        return cleaned.includes(categoryId)
          ? cleaned.filter((c) => c !== categoryId)
          : [...cleaned, categoryId];
      });
    }
  };

  const getCategoryMeta = (category: string) =>
    categories.find((c) => c.id === category) || categories[0];

  const handleEventClick = (event: any) => {
    setSelectedEvent(event);
    setShowEventModal(true);
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-neutral-50 p-3 sm:p-5 md:p-6 dark:bg-neutral-950">
      {/* Subtle Ambient Glow */}
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-500/10 via-transparent to-transparent dark:from-blue-600/15" />

      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center md:mb-8">
          <div className="flex items-center gap-3.5">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-600 text-white shadow-lg shadow-blue-500/25">
              <CalendarIcon className="h-6 w-6" />
            </div>
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-neutral-900 md:text-3xl dark:text-white">
                Event Calendar
              </h1>
              <p className="text-sm text-neutral-500 dark:text-neutral-400">
                Stay updated with campus events, fests &amp; workshops
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* {dbUser?.role === "admin" && ( */}
            <Link href="/dashboard/add-event">
              <button className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-blue-500/25 transition hover:from-blue-700 hover:to-indigo-700 hover:shadow-lg">
                <Plus className="h-4 w-4" />
                <span>Add Event</span>
              </button>
            </Link>
            {/* )} */}

            <UserButton
              appearance={{
                elements: {
                  avatarBox: "h-10 w-10 rounded-xl ring-2 ring-blue-500/20",
                },
              }}
            />

            <SignOutButton redirectUrl="/">
              <button
                type="button"
                title="Log out"
                className="inline-flex items-center gap-1.5 rounded-xl border border-neutral-200 bg-white px-3 py-2.5 text-sm font-medium text-neutral-700 shadow-sm transition hover:border-red-200 hover:bg-red-50 hover:text-red-600 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-300 dark:hover:border-red-900/60 dark:hover:bg-red-950/40 dark:hover:text-red-400"
              >
                <LogOut className="h-4 w-4" />
                <span className="hidden sm:inline">Log out</span>
              </button>
            </SignOutButton>
          </div>
        </div>

        {/* Main 2-Column Layout */}
        <div className="flex flex-col gap-6 lg:flex-row">
          {/* Left Column - Calendar & Upcoming Events */}
          <div className="space-y-6 lg:w-2/3">
            {/* Calendar Card */}
            <div className="rounded-3xl border border-neutral-200/80 bg-white p-4 shadow-xl shadow-neutral-200/40 sm:p-6 dark:border-neutral-800 dark:bg-neutral-900 dark:shadow-none">
              <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                <div className="flex items-center gap-2.5">
                  <h2 className="text-lg font-bold text-neutral-900 sm:text-xl dark:text-white">
                    {months[currentDate.getMonth()]} {currentDate.getFullYear()}
                  </h2>
                  <button
                    onClick={handleToday}
                    className="rounded-lg border border-blue-200 bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-600 transition hover:bg-blue-100 dark:border-blue-900/60 dark:bg-blue-950/60 dark:text-blue-400"
                  >
                    Today
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  {/* View Switcher */}
                  <div className="flex items-center rounded-xl bg-neutral-100 p-1 dark:bg-neutral-800">
                    {(["month", "week", "day"] as const).map((mode) => (
                      <button
                        key={mode}
                        onClick={() => setViewMode(mode)}
                        className={`rounded-lg px-3 py-1.5 text-xs font-semibold capitalize transition ${
                          viewMode === mode
                            ? "bg-white text-blue-600 shadow-sm dark:bg-neutral-900 dark:text-blue-400"
                            : "text-neutral-600 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white"
                        }`}
                      >
                        {mode}
                      </button>
                    ))}
                  </div>

                  {/* Prev / Next */}
                  <div className="flex items-center gap-1">
                    <button
                      onClick={handlePrevMonth}
                      className="rounded-xl border border-neutral-200 p-2 text-neutral-600 transition hover:bg-neutral-100 dark:border-neutral-800 dark:text-neutral-300 dark:hover:bg-neutral-800"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      onClick={handleNextMonth}
                      className="rounded-xl border border-neutral-200 p-2 text-neutral-600 transition hover:bg-neutral-100 dark:border-neutral-800 dark:text-neutral-300 dark:hover:bg-neutral-800"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Month Grid */}
              {viewMode === "month" && (
                <div className="overflow-x-auto">
                  <div className="min-w-[520px]">
                    <div className="mb-2 grid grid-cols-7 gap-1.5">
                      {weekDays.map((day) => (
                        <div
                          key={day}
                          className="py-1.5 text-center text-xs font-semibold uppercase tracking-wider text-neutral-400 dark:text-neutral-500"
                        >
                          {day}
                        </div>
                      ))}
                    </div>

                    <div className="grid grid-cols-7 gap-1.5">
                      {days.map((day, index) => {
                        const dayEvents = getEventsForDate(day.date);
                        const isToday = day.isToday;

                        return (
                          <div
                            key={index}
                            className={`min-h-[84px] rounded-xl border p-1.5 transition sm:min-h-[100px] sm:p-2 ${
                              day.isCurrentMonth
                                ? isToday
                                  ? "border-blue-400 bg-blue-50/70 ring-1 ring-blue-400/30 dark:border-blue-500 dark:bg-blue-950/30"
                                  : "border-neutral-200/80 bg-white hover:border-neutral-300 hover:bg-neutral-50 dark:border-neutral-800 dark:bg-neutral-900/50 dark:hover:border-neutral-700"
                                : "border-neutral-100 bg-neutral-50/60 text-neutral-400 dark:border-neutral-800/50 dark:bg-neutral-950/40 dark:text-neutral-600"
                            }`}
                          >
                            <div className="mb-1 flex items-center justify-between">
                              <span
                                className={`inline-flex h-6 w-6 items-center justify-center rounded-full text-xs font-semibold ${
                                  isToday
                                    ? "bg-blue-600 text-white"
                                    : day.isCurrentMonth
                                      ? "text-neutral-800 dark:text-neutral-200"
                                      : "text-neutral-400 dark:text-neutral-600"
                                }`}
                              >
                                {day.date.getDate()}
                              </span>
                            </div>

                            <div className="max-h-[58px] space-y-1 overflow-y-auto sm:max-h-[68px]">
                              {dayEvents.slice(0, 3).map((event) => {
                                const cat = getCategoryMeta(event.category);
                                return (
                                  <div
                                    key={event._id}
                                    onClick={() => handleEventClick(event)}
                                    className={`cursor-pointer truncate rounded-md px-1.5 py-0.5 text-[11px] font-medium transition hover:opacity-85 ${cat.color}`}
                                  >
                                    {event.title}
                                  </div>
                                );
                              })}
                              {dayEvents.length > 3 && (
                                <div className="px-1 text-[10px] font-medium text-neutral-500">
                                  +{dayEvents.length - 3} more
                                </div>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}

              {/* Week / Day placeholder */}
              {(viewMode === "week" || viewMode === "day") && (
                <div className="rounded-2xl border border-dashed border-neutral-300 py-14 text-center text-neutral-500 dark:border-neutral-700 dark:text-neutral-400">
                  {viewMode === "week" ? (
                    <CalendarDays className="mx-auto mb-3 h-10 w-10 opacity-50" />
                  ) : (
                    <CalendarIcon className="mx-auto mb-3 h-10 w-10 opacity-50" />
                  )}
                  <p className="text-base font-semibold text-neutral-800 dark:text-neutral-200">
                    {viewMode === "week" ? "Week" : "Day"} view coming soon
                  </p>
                  <p className="mt-1 text-sm">
                    Switch back to Month view to browse all events
                  </p>
                </div>
              )}
            </div>

            {/* Upcoming Events List */}
            <div className="rounded-3xl border border-neutral-200/80 bg-white p-4 shadow-xl shadow-neutral-200/40 sm:p-6 dark:border-neutral-800 dark:bg-neutral-900 dark:shadow-none">
              <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                <h2 className="text-lg font-bold text-neutral-900 sm:text-xl dark:text-white">
                  Upcoming Events
                  <span className="ml-2 rounded-full bg-neutral-100 px-2.5 py-0.5 text-xs font-medium text-neutral-600 dark:bg-neutral-800 dark:text-neutral-400">
                    {filteredEvents.length}
                  </span>
                </h2>

                <div className="relative flex items-center gap-2">
                  <div className="relative flex-1 sm:flex-none">
                    <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
                    <input
                      type="text"
                      placeholder="Search events..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full rounded-xl border border-neutral-200 bg-neutral-50 py-2 pl-9 pr-3 text-sm text-neutral-900 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-500/20 sm:w-56 dark:border-neutral-800 dark:bg-neutral-950 dark:text-white dark:focus:bg-neutral-900"
                    />
                  </div>
                  <button
                    onClick={() => setShowFilterMenu(!showFilterMenu)}
                    className="relative rounded-xl border border-neutral-200 bg-white p-2 text-neutral-700 transition hover:bg-neutral-50 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-300 dark:hover:bg-neutral-800"
                  >
                    <Filter className="h-4 w-4" />
                    {selectedCategories.length > 0 &&
                      !selectedCategories.includes("all") && (
                        <span className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full bg-blue-600" />
                      )}
                  </button>

                  {showFilterMenu && (
                    <div className="absolute right-0 top-12 z-20 w-52 rounded-2xl border border-neutral-200 bg-white p-3 shadow-xl dark:border-neutral-800 dark:bg-neutral-900">
                      <h4 className="mb-2.5 text-xs font-semibold uppercase tracking-wider text-neutral-500">
                        Filter by Category
                      </h4>
                      <div className="space-y-1.5">
                        {categories.map((category) => (
                          <label
                            key={category.id}
                            className="flex cursor-pointer items-center gap-2 rounded-lg p-1.5 transition hover:bg-neutral-50 dark:hover:bg-neutral-800"
                          >
                            <input
                              type="checkbox"
                              checked={selectedCategories.includes(category.id)}
                              onChange={() => toggleCategory(category.id)}
                              className="rounded text-blue-600 focus:ring-blue-500"
                            />
                            <span
                              className={`rounded-md px-2 py-0.5 text-xs font-medium ${category.color}`}
                            >
                              {category.name}
                            </span>
                          </label>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <div className="space-y-3">
                {filteredEvents.map((event) => {
                  const cat = getCategoryMeta(event.category);
                  return (
                    <div
                      key={event._id}
                      onClick={() => handleEventClick(event)}
                      className="group cursor-pointer rounded-2xl border border-neutral-200/80 bg-white p-4 transition hover:border-blue-300 hover:shadow-md dark:border-neutral-800 dark:bg-neutral-950/50 dark:hover:border-blue-800"
                    >
                      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                        <div className="flex-1">
                          <div className="mb-1.5 flex items-center gap-2">
                            <span
                              className={`h-2 w-2 rounded-full ${cat.dot}`}
                            />
                            <h3 className="text-base font-semibold text-neutral-900 transition group-hover:text-blue-600 dark:text-white dark:group-hover:text-blue-400">
                              {event.title}
                            </h3>
                          </div>

                          <div className="mb-2.5 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-neutral-500 sm:text-sm dark:text-neutral-400">
                            <span className="inline-flex items-center gap-1">
                              <CalendarIcon className="h-3.5 w-3.5" />
                              {new Date(event.startDate).toLocaleDateString(
                                "en-US",
                                { month: "short", day: "numeric" },
                              )}
                            </span>
                            <span className="inline-flex items-center gap-1">
                              <Clock className="h-3.5 w-3.5" />
                              {event.startTime} - {event.endTime}
                            </span>
                            <span className="inline-flex items-center gap-1">
                              {event.locationType === "online" ? (
                                <Video className="h-3.5 w-3.5 text-blue-500" />
                              ) : (
                                <MapPin className="h-3.5 w-3.5 text-rose-500" />
                              )}
                              {event.locationType === "online" &&
                              event.onlineLink ? (
                                <a
                                  href={event.onlineLink}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  onClick={(e) => e.stopPropagation()}
                                  className="font-medium text-blue-600 hover:underline dark:text-blue-400"
                                >
                                  Join Online
                                </a>
                              ) : (
                                <span>
                                  {event.physicalLocation || "Location TBA"}
                                </span>
                              )}
                            </span>
                          </div>

                          <p className="line-clamp-2 text-xs leading-relaxed text-neutral-600 sm:text-sm dark:text-neutral-400">
                            {event.description}
                          </p>
                        </div>

                        <div className="flex items-center justify-between gap-2 sm:flex-col sm:items-end">
                          <span
                            className={`rounded-full px-2.5 py-1 text-xs font-medium ${cat.color}`}
                          >
                            {cat.name}
                          </span>
                          <span className="inline-flex items-center gap-1 text-xs font-medium text-neutral-500 dark:text-neutral-400">
                            <Users className="h-3.5 w-3.5" />
                            {event.attendees}/{event.maxAttendees}
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {filteredEvents.length === 0 && (
                <div className="rounded-2xl border border-dashed border-neutral-300 py-10 text-center dark:border-neutral-700">
                  <CalendarIcon className="mx-auto mb-3 h-10 w-10 text-neutral-400" />
                  <h3 className="text-base font-semibold text-neutral-900 dark:text-white">
                    No matching events found
                  </h3>
                  <p className="mt-1 text-sm text-neutral-500 dark:text-neutral-400">
                    Try clearing your search or selecting a different category
                  </p>
                  {(searchQuery || selectedCategories.length > 0) && (
                    <button
                      onClick={() => {
                        setSearchQuery("");
                        setSelectedCategories([]);
                      }}
                      className="mt-4 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-blue-700"
                    >
                      Clear Filters
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Right Column - Sidebar */}
          <aside className="space-y-6 lg:w-1/3">
            {/* Categories */}
            <div className="rounded-3xl border border-neutral-200/80 bg-white p-5 shadow-lg shadow-neutral-200/40 sm:p-6 dark:border-neutral-800 dark:bg-neutral-900 dark:shadow-none">
              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-base font-bold text-neutral-900 sm:text-lg dark:text-white">
                  Event Categories
                </h2>
                {selectedCategories.length > 0 && (
                  <button
                    onClick={() => setSelectedCategories([])}
                    className="text-xs font-medium text-blue-600 hover:underline dark:text-blue-400"
                  >
                    Reset
                  </button>
                )}
              </div>
              <div className="flex flex-wrap gap-2">
                {categories.slice(1).map((category) => {
                  const isActive = selectedCategories.includes(category.id);
                  return (
                    <button
                      key={category.id}
                      onClick={() => toggleCategory(category.id)}
                      className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold transition ${category.color} ${
                        isActive
                          ? "ring-2 ring-blue-500 ring-offset-2 dark:ring-offset-neutral-900"
                          : "opacity-85 hover:opacity-100"
                      }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${category.dot}`}
                      />
                      {category.name}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quick Stats (Dynamic) */}
            <div className="overflow-hidden rounded-3xl border border-neutral-200/80 bg-white shadow-lg shadow-neutral-200/40 dark:border-neutral-800 dark:bg-neutral-900 dark:shadow-none">
              <div className="bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-4 text-white">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-blue-100">
                  <TrendingUp className="h-3.5 w-3.5" />
                  {months[currentDate.getMonth()]} Overview
                </div>
                <p className="mt-1 text-2xl font-bold">
                  {stats.thisMonth}{" "}
                  <span className="text-sm font-normal text-blue-100">
                    {stats.thisMonth === 1 ? "event" : "events"} this month
                  </span>
                </p>
              </div>
              <div className="space-y-3.5 p-6 text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-neutral-500 dark:text-neutral-400">
                    Total Events
                  </span>
                  <span className="font-semibold text-neutral-900 dark:text-white">
                    {stats.total}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-neutral-500 dark:text-neutral-400">
                    Total Registrations
                  </span>
                  <span className="font-semibold text-neutral-900 dark:text-white">
                    {stats.totalAttendees}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-neutral-500 dark:text-neutral-400">
                    Online Events
                  </span>
                  <span className="font-semibold text-neutral-900 dark:text-white">
                    {stats.online}
                  </span>
                </div>
              </div>
            </div>

            {/* Promo Card */}
            <div className="rounded-3xl border border-blue-100 bg-blue-50/70 p-6 dark:border-blue-900/40 dark:bg-blue-950/25">
              <div className="mb-2 flex items-center gap-2 text-sm font-bold text-blue-900 dark:text-blue-300">
                <Sparkles className="h-4 w-4" />
                Hosting a Campus Event?
              </div>
              <p className="mb-4 text-xs leading-relaxed text-blue-800 dark:text-blue-300/80">
                Publish your workshop, hackathon, or club meetup and track
                registrations effortlessly.
              </p>
              <Link href="/dashboard/add-event">
                <button className="w-full rounded-xl bg-blue-600 py-2.5 text-xs font-semibold text-white transition hover:bg-blue-700">
                  Create an Event
                </button>
              </Link>
            </div>
          </aside>
        </div>
      </div>

      {/* Event Details Modal */}
      {showEventModal && selectedEvent && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
          onClick={() => setShowEventModal(false)}
        >
          <div
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-neutral-200 bg-white shadow-2xl dark:border-neutral-800 dark:bg-neutral-900"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-6 sm:p-8">
              <div className="mb-6 flex items-start justify-between gap-4">
                <div>
                  <span
                    className={`mb-2 inline-block rounded-full px-3 py-1 text-xs font-semibold ${
                      getCategoryMeta(selectedEvent.category).color
                    }`}
                  >
                    {getCategoryMeta(selectedEvent.category).name}
                  </span>
                  <h3 className="text-2xl font-bold text-neutral-900 dark:text-white">
                    {selectedEvent.title}
                  </h3>
                </div>
                <button
                  onClick={() => setShowEventModal(false)}
                  className="rounded-xl p-2 text-neutral-500 transition hover:bg-neutral-100 hover:text-neutral-900 dark:hover:bg-neutral-800 dark:hover:text-white"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="mb-6 space-y-3.5 rounded-2xl border border-neutral-100 bg-neutral-50 p-4 text-sm dark:border-neutral-800 dark:bg-neutral-950/60">
                <div className="flex items-start gap-3">
                  <CalendarIcon className="mt-0.5 h-4 w-4 text-blue-600 dark:text-blue-400" />
                  <div>
                    <p className="font-semibold text-neutral-900 dark:text-white">
                      {new Date(selectedEvent.startDate).toLocaleDateString(
                        "en-US",
                        {
                          weekday: "long",
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                        },
                      )}
                    </p>
                    <p className="text-neutral-600 dark:text-neutral-400">
                      {selectedEvent.startTime} - {selectedEvent.endTime}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  {selectedEvent.locationType === "online" ? (
                    <Video className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                  ) : (
                    <MapPin className="h-4 w-4 text-rose-500" />
                  )}
                  {selectedEvent.locationType === "online" &&
                  selectedEvent.onlineLink ? (
                    <a
                      href={selectedEvent.onlineLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-blue-600 hover:underline dark:text-blue-400"
                    >
                      Join Online Meeting
                    </a>
                  ) : (
                    <p className="text-neutral-700 dark:text-neutral-300">
                      {selectedEvent.physicalLocation || "Location TBA"}
                    </p>
                  )}
                </div>

                <div className="flex items-center gap-3">
                  <Users className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                  <p className="text-neutral-700 dark:text-neutral-300">
                    {selectedEvent.attendees} / {selectedEvent.maxAttendees}{" "}
                    attendees • Organized by{" "}
                    <span className="font-medium text-neutral-900 dark:text-white">
                      {selectedEvent.organizer}
                    </span>
                  </p>
                </div>
              </div>

              <div className="mb-8">
                <h4 className="mb-2 text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                  About This Event
                </h4>
                <p className="text-sm leading-relaxed text-neutral-700 sm:text-base dark:text-neutral-300">
                  {selectedEvent.description}
                </p>
              </div>

              <div className="flex gap-3">
                <Link
                  href={`/dashboard/register?eventId=${selectedEvent._id}`}
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 py-3 text-sm font-semibold text-white shadow-md shadow-blue-500/25 transition hover:from-blue-700 hover:to-indigo-700"
                >
                  <CheckCircle2 className="h-4 w-4" />
                  Register Now
                </Link>
                <button
                  onClick={() => {
                    navigator.clipboard?.writeText(window.location.href);
                  }}
                  title="Copy link"
                  className="rounded-xl border border-neutral-200 px-4 py-3 text-neutral-700 transition hover:bg-neutral-50 dark:border-neutral-700 dark:text-neutral-300 dark:hover:bg-neutral-800"
                >
                  <Share2 className="h-4 w-4" />
                </button>
                <button
                  title="Remind me"
                  className="rounded-xl border border-neutral-200 px-4 py-3 text-neutral-700 transition hover:bg-neutral-50 dark:border-neutral-700 dark:text-neutral-300 dark:hover:bg-neutral-800"
                >
                  <Bell className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default EventCalendarPage;
