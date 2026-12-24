import type { StoryContent } from "./section-content";

// Adapt the fictional content in UI v1 stories (before 57714774) into editable
// public examples. Never read a workspace, account, conversation or activity log.
type Example = Pick<StoryContent, "title" | "description"> & {
  items: { title: string; body: string; value?: string; period?: string }[];
};

export const sampleExamples = {
  "ai-prompt-starter": {
    description: "Sample prompts to adapt to a new project.",
    items: [
      { body: "Create a design portfolio", title: "My design portfolio" },
      { body: "Create a menu for my café", title: "A menu for my café" },
      { body: "Create a page for our event", title: "A page for our event" },
      { body: "Create a small online shop", title: "A small online shop" },
    ],
    title: "What would you like to create?",
  },
  "assistant-conversation": {
    description: "Sample exchange between a fictional visitor and an assistant.",
    items: [
      { body: "Could you help me polish my summary?", title: "Visitor" },
      { body: "Of course. We can work from your existing experience.", title: "Assistant" },
    ],
    title: "Assistant conversation",
  },
  "board-collection": {
    description: "Sample project boards for a design studio.",
    items: [
      { body: "Design and research", title: "Studio projects" },
      { body: "Workshops and bookings", title: "Events" },
    ],
    title: "Boards",
  },
  calendar: {
    description: "Sample calendar for the café team.",
    items: [
      { body: "Staff rota", title: "Monday 1" },
      { body: "No events", title: "Tuesday 2" },
      { body: "Supplier call", title: "Wednesday 3" },
      { body: "No events", title: "Thursday 4" },
      { body: "Tasting", title: "Friday 5" },
      { body: "No events", title: "Saturday 6" },
      { body: "No events", title: "Sunday 7" },
    ],
    title: "Week of June 1",
  },
  "chat-welcome": {
    description: "Sample opening for a portfolio assistant.",
    items: [
      { body: "Help me refine my professional summary.", title: "Refine my summary" },
      { body: "Help me make my project descriptions clearer.", title: "Polish project copy" },
      { body: "Help me organize my portfolio.", title: "Organize my portfolio" },
    ],
    title: "Where would you like to start?",
  },
  "fitness-agenda": {
    description: "Sample day from a coach’s public program.",
    items: [
      { body: "10 minutes", period: "07:30", title: "Mobility" },
      { body: "Quinoa bowl", period: "12:30", title: "Lunch" },
      { body: "5 exercises", period: "18:00", title: "Strength" },
    ],
    title: "Fitness agenda",
  },
  "fitness-metrics": {
    description: "Sample figures from a fictional coaching program.",
    items: [
      { body: "1.2 L of 2 L", title: "Water", value: "1.2 L" },
      { body: "Breakfast and lunch", title: "Meals", value: "2 of 3" },
    ],
    title: "Today at a glance",
  },
  "fitness-week": {
    description: "Sample week from a coach’s public program.",
    items: [
      { body: "Strength", title: "Monday" },
      { body: "Walk", title: "Tuesday" },
      { body: "Strength", period: "18:00", title: "Wednesday" },
      { body: "Rest", title: "Thursday" },
      { body: "Run", period: "07:00", title: "Friday" },
    ],
    title: "Fitness week",
  },
  "kanban-board": {
    description: "Sample progress on a fictional project.",
    items: [
      { body: "Draft the proposal", title: "To do", value: "Due Thursday" },
      { body: "Review the prototype", title: "In progress", value: "Two comments" },
      { body: "No completed tasks", title: "Done" },
    ],
    title: "Studio board",
  },
  meal: {
    description: "Sample lunch from a coach’s public menu.",
    items: [
      { body: "1 serving", title: "Cooked quinoa" },
      { body: "1 serving", title: "Mixed greens" },
      { body: "1 tbsp", title: "Lemon dressing" },
    ],
    title: "Quinoa bowl",
  },
  notifications: {
    description: "Sample notices from a fictional workspace.",
    items: [
      {
        body: "The updated pages are ready to view.",
        period: "Monday",
        title: "Portfolio published",
      },
      { body: "A new member joined the workspace.", period: "Wednesday", title: "New team member" },
      { body: "The weekly summary is ready.", period: "Friday", title: "Weekly summary" },
    ],
    title: "Notifications",
  },
  reminders: {
    description: "Sample schedule for a training program.",
    items: [
      { body: "18:00", period: "Weekdays", title: "Workout reminder" },
      { body: "10:00", period: "Every day", title: "Water reminder" },
    ],
    title: "Reminders",
  },
  "task-planner": {
    description: "Sample checklist for a café opening.",
    items: [
      { body: "Front of house", period: "08:00", title: "Open the shutters" },
      { body: "Kitchen", period: "09:00", title: "Order seasonal greens" },
      { body: "Reservations", period: "11:30", title: "Confirm Saturday booking" },
      { body: "Kitchen", period: "15:00", title: "Update the menu draft" },
    ],
    title: "Today’s tasks",
  },
  "weekly-planner": {
    description: "Sample work plan for a fictional team.",
    items: [
      { body: "Confirm the greens order.", period: "Monday", title: "Supplier call" },
      { body: "Plan the weekend shifts.", period: "Tuesday", title: "Staff rota" },
      { body: "Prepare the new lunch menu.", period: "Wednesday", title: "Menu draft" },
    ],
    title: "A week at the café",
  },
  workout: {
    description: "Sample exercise from a fictional strength session.",
    items: [
      { body: "8 reps", title: "Set 1" },
      { body: "8 reps", title: "Set 2" },
      { body: "8 reps", title: "Set 3" },
    ],
    title: "Dumbbell press",
  },
} satisfies Record<string, Example>;

export const sampleRecipes = [
  { collection: "timeline", kind: "Task planner", source: "task-planner" },
  { kind: "Weekly planner", layout: "row", source: "weekly-planner" },
  { kind: "Calendar", layout: "grid", source: "calendar" },
  { kind: "Board collection", layout: "grid", source: "board-collection" },
  { kind: "Kanban board", layout: "row", source: "kanban-board" },
  { collection: "facts", kind: "Reminders", source: "reminders" },
  { collection: "timeline", kind: "Notifications", source: "notifications" },
  { collection: "metrics", kind: "Fitness metrics", source: "fitness-metrics" },
  { collection: "timeline", kind: "Fitness agenda", source: "fitness-agenda" },
  { kind: "Fitness week", layout: "grid", source: "fitness-week" },
  { kind: "Workout", layout: "row", source: "workout" },
  { collection: "facts", kind: "Meal", source: "meal" },
  { kind: "Assistant conversation", layout: "stack", source: "assistant-conversation" },
  { kind: "Chat welcome", layout: "row", source: "chat-welcome" },
  { kind: "AI prompt starter", layout: "grid", source: "ai-prompt-starter" },
] as const;
