"use client";

import { useState, useEffect, useMemo, useCallback } from "react";
import { TicketStub, Stamp } from "@/components/TicketStub";

interface CalendarEvent {
  id: string;
  name: string;
  date: string;
  region: string | null;
  category: "FESTIVAL" | "NATIONAL_DAY" | "PROMO";
  backgroundTemplateUrl: string | null;
}

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTHS = [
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

const categoryStyle: Record<
  string,
  { variant: "marigold" | "ember" | "sage" | "ink"; dot: string; label: string }
> = {
  FESTIVAL: { variant: "marigold", dot: "bg-marigold", label: "Festival" },
  NATIONAL_DAY: { variant: "ember", dot: "bg-ember", label: "National Day" },
  PROMO: { variant: "sage", dot: "bg-sage", label: "Promo / Global" },
};

function pad(n: number) {
  return n.toString().padStart(2, "0");
}

function isoDate(d: Date) {
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

export default function CalendarPage() {
  const [events, setEvents] = useState<CalendarEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState<"ALL" | "FESTIVAL" | "NATIONAL_DAY" | "PROMO">("ALL");
  const today = new Date();
  const [viewYear, setViewYear] = useState(today.getFullYear());
  const [viewMonth, setViewMonth] = useState(today.getMonth());
  const [selectedDate, setSelectedDate] = useState<string | null>(isoDate(today));

  const loadEvents = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/events");
      const body = await res.json();
      if (body.error) throw new Error(body.error);
      setEvents(body.events ?? []);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to load events");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadEvents();
  }, []);

  const filteredEvents = useMemo(() => {
    if (filter === "ALL") return events;
    return events.filter((e) => e.category === filter);
  }, [events, filter]);

  const filteredByDate = useMemo(() => {
    const map: Record<string, CalendarEvent[]> = {};
    for (const e of filteredEvents) {
      const d = new Date(e.date);
      const key = isoDate(d);
      if (!map[key]) map[key] = [];
      map[key].push(e);
    }
    return map;
  }, [filteredEvents]);

  // Build calendar grid for the viewed month
  const calendarDays = useMemo(() => {
    const firstOfMonth = new Date(viewYear, viewMonth, 1);
    const startWeekday = firstOfMonth.getDay();
    const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();

    const cells: { date: Date | null; key: string }[] = [];
    for (let i = 0; i < startWeekday; i++) {
      cells.push({ date: null, key: `pad-${i}` });
    }
    for (let day = 1; day <= daysInMonth; day++) {
      const d = new Date(viewYear, viewMonth, day);
      cells.push({ date: d, key: isoDate(d) });
    }
    // pad to multiple of 7
    while (cells.length % 7 !== 0) {
      cells.push({ date: null, key: `pad-end-${cells.length}` });
    }
    return cells;
  }, [viewYear, viewMonth]);

  const selectedEvents = selectedDate ? (filteredByDate[selectedDate] ?? []) : [];

  const goPrevMonth = () => {
    if (viewMonth === 0) {
      setViewMonth(11);
      setViewYear((y) => y - 1);
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const goNextMonth = () => {
    if (viewMonth === 11) {
      setViewMonth(0);
      setViewYear((y) => y + 1);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  const goToday = () => {
    setViewYear(today.getFullYear());
    setViewMonth(today.getMonth());
    setSelectedDate(isoDate(today));
  };

  const isToday = (d: Date) => isoDate(d) === isoDate(today);
  const isSelected = (d: Date) => isoDate(d) === selectedDate;

  // Upcoming events (next 30 days) for the side list
  const upcomingEvents = useMemo(() => {
    const now = new Date();
    now.setHours(0, 0, 0, 0);
    const limit = new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000);
    return filteredEvents
      .filter((e) => {
        const d = new Date(e.date);
        return d >= now && d <= limit;
      })
      .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
  }, [filteredEvents]);

  const formatLongDate = (dateStr: string) => {
    const d = new Date(dateStr);
    return d.toLocaleDateString("en-US", {
      weekday: "long",
      month: "long",
      day: "numeric",
      year: "numeric",
    });
  };

  const monthEventCount = useMemo(() => {
    return filteredEvents.filter((e) => {
      const d = new Date(e.date);
      return d.getFullYear() === viewYear && d.getMonth() === viewMonth;
    }).length;
  }, [filteredEvents, viewYear, viewMonth]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <div className="font-mono text-[11px] uppercase tracking-widest text-ember">
            Festival Calendar
          </div>
          <h1 className="font-display text-4xl font-bold mt-1">Event Calendar</h1>
          <p className="text-ink/60 mt-2">
            See which days you will automatically receive branded posts.
          </p>
        </div>
        <button
          onClick={loadEvents}
          className="text-xs font-mono uppercase tracking-widest text-ember hover:text-ink transition-colors"
        >
          Refresh →
        </button>
      </div>

      {error && (
        <div className="bg-ember/10 border border-ember/20 rounded p-4 text-sm text-ember">
          {error}
        </div>
      )}

      {/* Category filter */}
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => setFilter("ALL")}
          className={`px-4 py-2 text-xs font-mono uppercase tracking-widest rounded transition-colors ${
            filter === "ALL" ? "bg-ink text-paper" : "bg-ink/5 text-ink/70 hover:bg-ink/10"
          }`}
        >
          All ({events.length})
        </button>
        <button
          onClick={() => setFilter("FESTIVAL")}
          className={`px-4 py-2 text-xs font-mono uppercase tracking-widest rounded transition-colors ${
            filter === "FESTIVAL" ? "bg-marigold text-ink" : "bg-ink/5 text-ink/70 hover:bg-ink/10"
          }`}
        >
          Festivals
        </button>
        <button
          onClick={() => setFilter("NATIONAL_DAY")}
          className={`px-4 py-2 text-xs font-mono uppercase tracking-widest rounded transition-colors ${
            filter === "NATIONAL_DAY"
              ? "bg-ember text-paper"
              : "bg-ink/5 text-ink/70 hover:bg-ink/10"
          }`}
        >
          National Days
        </button>
        <button
          onClick={() => setFilter("PROMO")}
          className={`px-4 py-2 text-xs font-mono uppercase tracking-widest rounded transition-colors ${
            filter === "PROMO" ? "bg-sage text-ink" : "bg-ink/5 text-ink/70 hover:bg-ink/10"
          }`}
        >
          Promo / Global
        </button>
      </div>

      {loading ? (
        <div className="text-center py-12">
          <div className="text-ink/50">Loading calendar...</div>
        </div>
      ) : (
        <div className="grid lg:grid-cols-[1fr_320px] gap-6">
          {/* Calendar grid */}
          <TicketStub hover={false}>
            <div className="p-5">
              {/* Month navigation */}
              <div className="flex items-center justify-between mb-4">
                <button
                  onClick={goPrevMonth}
                  className="text-sm font-mono uppercase tracking-widest text-ink/60 hover:text-ember transition-colors"
                  aria-label="Previous month"
                >
                  ← Prev
                </button>
                <div className="text-center">
                  <div className="font-display text-xl font-bold">
                    {MONTHS[viewMonth]} {viewYear}
                  </div>
                  <div className="font-mono text-[10px] uppercase tracking-widest text-ink/50 mt-0.5">
                    {monthEventCount} {monthEventCount === 1 ? "event" : "events"} this month
                  </div>
                </div>
                <button
                  onClick={goNextMonth}
                  className="text-sm font-mono uppercase tracking-widest text-ink/60 hover:text-ember transition-colors"
                  aria-label="Next month"
                >
                  Next →
                </button>
              </div>

              {/* Weekday header */}
              <div className="grid grid-cols-7 gap-1 mb-1">
                {WEEKDAYS.map((d) => (
                  <div
                    key={d}
                    className="text-center font-mono text-[10px] uppercase tracking-widest text-ink/50 py-2"
                  >
                    {d}
                  </div>
                ))}
              </div>

              {/* Day cells */}
              <div className="grid grid-cols-7 gap-1">
                {calendarDays.map((cell) => {
                  if (!cell.date) {
                    return <div key={cell.key} className="min-h-[80px] rounded bg-ink/[0.02]" />;
                  }
                  const key = cell.key;
                  const dayEvents = filteredByDate[key] ?? [];
                  const hasEvents = dayEvents.length > 0;
                  const todayCls = isToday(cell.date);
                  const selectedCls = isSelected(cell.date);

                  return (
                    <button
                      key={key}
                      onClick={() => setSelectedDate(key)}
                      className={`min-h-[80px] rounded p-1.5 text-left flex flex-col gap-1 transition-colors border ${
                        selectedCls
                          ? "bg-marigold/15 border-marigold"
                          : todayCls
                            ? "bg-ember/10 border-ember/30"
                            : hasEvents
                              ? "bg-paper border-ink/10 hover:bg-ink/5"
                              : "bg-ink/[0.02] border-transparent hover:bg-ink/5"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span
                          className={`text-xs font-mono ${
                            todayCls ? "font-bold text-ember" : "text-ink/60"
                          }`}
                        >
                          {cell.date.getDate()}
                        </span>
                        {hasEvents && (
                          <span className="text-[9px] font-mono text-ink/40">
                            {dayEvents.length}
                          </span>
                        )}
                      </div>
                      <div className="flex flex-col gap-0.5 overflow-hidden">
                        {dayEvents.slice(0, 2).map((e) => {
                          const st = categoryStyle[e.category] ?? categoryStyle.PROMO;
                          return (
                            <div
                              key={e.id}
                              className="flex items-center gap-1 text-[10px] leading-tight truncate"
                            >
                              <span className={`h-1.5 w-1.5 rounded-full shrink-0 ${st.dot}`} />
                              <span className="truncate text-ink/70">{e.name}</span>
                            </div>
                          );
                        })}
                        {dayEvents.length > 2 && (
                          <div className="text-[9px] font-mono text-ink/40">
                            +{dayEvents.length - 2} more
                          </div>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Legend */}
              <div className="flex flex-wrap items-center gap-4 mt-4 pt-4 border-t border-ink/10">
                {Object.entries(categoryStyle).map(([key, st]) => (
                  <div key={key} className="flex items-center gap-2">
                    <span className={`h-2 w-2 rounded-full ${st.dot}`} />
                    <span className="font-mono text-[10px] uppercase tracking-widest text-ink/60">
                      {st.label}
                    </span>
                  </div>
                ))}
                <button
                  onClick={goToday}
                  className="ml-auto text-[10px] font-mono uppercase tracking-widest text-ember hover:text-ink transition-colors"
                >
                  Jump to today
                </button>
              </div>
            </div>
          </TicketStub>

          {/* Side panel: selected day + upcoming */}
          <div className="space-y-6">
            {/* Selected day events */}
            <TicketStub hover={false}>
              <div className="p-5">
                <div className="font-mono text-[10px] uppercase tracking-widest text-ink/50">
                  {selectedDate ? formatLongDate(selectedDate) : "Select a date"}
                </div>
                <div className="tear my-3" />
                {selectedEvents.length === 0 ? (
                  <div className="py-6 text-center">
                    <div className="text-ink/50 text-sm">No events on this day</div>
                    <div className="text-xs text-ink/40 mt-1">
                      Posts are only generated for days with events.
                    </div>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {selectedEvents.map((e) => {
                      const st = categoryStyle[e.category] ?? categoryStyle.PROMO;
                      return (
                        <div key={e.id} className="flex items-start gap-3">
                          <span className={`mt-1.5 h-2 w-2 rounded-full shrink-0 ${st.dot}`} />
                          <div className="flex-1 min-w-0">
                            <div className="font-display font-bold text-sm">{e.name}</div>
                            <div className="flex items-center gap-2 mt-1">
                              <Stamp variant={st.variant} rotate={-4}>
                                {st.label}
                              </Stamp>
                              {e.region && (
                                <span className="font-mono text-[10px] uppercase tracking-widest text-ink/50">
                                  {e.region}
                                </span>
                              )}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </TicketStub>

            {/* Upcoming events */}
            <TicketStub hover={false}>
              <div className="p-5">
                <div className="flex items-center justify-between mb-3">
                  <div className="font-display font-bold text-sm">Upcoming (30 days)</div>
                  <Stamp variant="ember" rotate={-6}>
                    {upcomingEvents.length}
                  </Stamp>
                </div>
                <div className="tear mb-3" />
                {upcomingEvents.length === 0 ? (
                  <div className="py-4 text-center text-sm text-ink/50">
                    No upcoming events in the next 30 days.
                  </div>
                ) : (
                  <div className="space-y-2 max-h-[320px] overflow-y-auto pr-1">
                    {upcomingEvents.map((e) => {
                      const st = categoryStyle[e.category] ?? categoryStyle.PROMO;
                      const d = new Date(e.date);
                      return (
                        <button
                          key={e.id}
                          onClick={() => {
                            setViewYear(d.getFullYear());
                            setViewMonth(d.getMonth());
                            setSelectedDate(isoDate(d));
                          }}
                          className="w-full flex items-center gap-3 p-2 rounded hover:bg-ink/5 transition-colors text-left"
                        >
                          <div className="flex flex-col items-center justify-center w-10 shrink-0 bg-ink/5 rounded py-1">
                            <span className="font-display font-bold text-sm leading-none">
                              {d.getDate()}
                            </span>
                            <span className="font-mono text-[9px] uppercase tracking-widest text-ink/50 mt-0.5">
                              {MONTHS[d.getMonth()].slice(0, 3)}
                            </span>
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="text-sm font-semibold truncate">{e.name}</div>
                            <div className="flex items-center gap-1.5 mt-0.5">
                              <span className={`h-1.5 w-1.5 rounded-full ${st.dot}`} />
                              <span className="font-mono text-[9px] uppercase tracking-widest text-ink/50">
                                {st.label}
                              </span>
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            </TicketStub>
          </div>
        </div>
      )}
    </div>
  );
}
