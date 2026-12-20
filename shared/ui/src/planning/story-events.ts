const day = (value: number) => `2026-12-${String(value).padStart(2, "0")}`;

const timed = (
  id: string,
  date: number,
  hour: number,
  title: string,
  description?: string,
  endHour?: number,
) => ({
  date: day(date),
  description,
  endHour,
  hour,
  id,
  time: `${String(hour).padStart(2, "0")}:00`,
  title,
});

export const calendarEvents = [
  timed("kickoff", 7, 9, "Kickoff"),
  timed("code", 8, 10, "Code review"),
  timed("design", 9, 9, "Design review", "Project Atlas · Studio"),
  timed("planning", 9, 11, "Project planning", "Next sprint · Studio"),
  timed("focus", 9, 14, "Focus time", "Product explorations", 16),
  {
    completed: false,
    date: day(9),
    description: "Release checklist",
    id: "release",
    title: "Prepare release",
  },
  timed("client", 10, 10, "Client call"),
  timed("demo", 11, 15, "Team demo"),
  timed("sprint", 14, 9, "Sprint plan"),
  timed("crit", 16, 11, "Design crit"),
  timed("demoday", 18, 14, "Demo day"),
  timed("sync", 21, 10, "Team sync"),
];
