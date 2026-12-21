// Evidence for the app choices in PR #233. Each comparison is a review step,
// never permission to copy private account data into a PageForge example.
// The bell reads the same six labels for both state and disclosure (60 reads,
// 54 distinct keys). Property names are case-sensitive, including State vs state.
import { statSync } from "node:fs";

const app = "apps/my-dev-studio/src";
const planning = "public-packages/ui/src/planning";
const services = "packages/lib/src/services";
const assistant = "packages/assistant/src/studio/ui";
const calendar = `${app}/features/calendar/components/CalendarWorkspace.tsx`;
const calendarRoute = `${app}/app/studio/calendar/page.tsx`;
const calendarFlow = "apps/my-dev-studio/uitests/e2e/calendar/my-calendar.spec.ts";
const calendarView = `${planning}/event-calendar/EventCalendar`;
const taskForm = `${app}/features/calendar/components/TaskForm.tsx`;
const checkboxTest = "public-packages/ui/src/forms/checkbox/Checkbox.test.tsx";
const fitnessTest = `${services}/fitness/index.test.ts`;

const states = new Map();
const key = (component, property, label) => JSON.stringify([component, property, label]);

// The source and consumer identify the closest implementation, even when only
// a service survives. The tests list covers the UI. The relatedTests list
// covers adjacent behavior. Stories supply fixtures. A file reference alone
// never establishes a passing test or visual approval.
function register(component, property, evidence, reasons) {
  const { source, consumer, tests = [], relatedTests = [], stories = [] } = evidence;
  for (const file of [source, consumer, ...tests, ...relatedTests, ...stories]) {
    const path = new URL(`../../../${file}`, import.meta.url);
    if (!statSync(path, { throwIfNoEntry: false })?.isFile())
      throw new Error(`Missing app comparison file for ${component}: ${file}`);
  }
  for (const [label, reason] of Object.entries(reasons)) {
    const id = key(component, property, label);
    if (states.has(id)) throw new Error(`Duplicate app comparison ${id}`);
    states.set(id, { check: "app state", tests, ...evidence, reason });
  }
}

const eventCalendar = {
  consumer: calendar,
  coverage: "Studio UI",
  source: `${calendarView}.tsx`,
  tests: [`${calendarView}.test.tsx`, calendarFlow],
};
register(
  "WeeklyCalendar",
  "view",
  { ...eventCalendar, tests: [`${calendarView}.test.tsx`] },
  {
    day: "Choose Day in the signed-in calendar. Compare the selected date, timed entries and Anytime section with the shared day tests.",
  },
);
register("WeeklyCalendar", "view", eventCalendar, {
  month:
    "Choose a date in Month and open Add task for this day. The Studio browser fixture checks the selected date and task prefill.",
  week: "Switch to Week and move an unfinished Studio task. The desktop fixture checks the new hour. Linked Google events remain read-only.",
});
register("WeeklyCalendar", "layout", eventCalendar, {
  wide: "Studio uses the default wide calendar with a separate day agenda. Compare the week grid, navigation and selected day.",
});
register(
  "WeeklyCalendar",
  "layout",
  {
    ...eventCalendar,
    consumer: `${calendarView}.examples.tsx`,
    coverage: "Shared UI",
    stories: [`${calendarView}.stories.tsx`],
    tests: [`${calendarView}.test.tsx`],
  },
  {
    compact:
      "Inspect the compact week strip and selected-day list in the shared fixture. CalendarWorkspace does not request the compact layout.",
  },
);

const connection = {
  consumer: calendarRoute,
  coverage: "Studio UI",
  relatedTests: [
    `${app}/features/calendar/services/get-google-session.test.ts`,
    `${app}/app/studio/calendar/google/callback/route.test.ts`,
  ],
  source: calendar,
};
register("ConnectionState", "state", connection, {
  connected:
    "With a configured owner fixture check Google connected and Disconnect. Session tests cover account ownership. The historical event publication picker is absent.",
  disconnected:
    "Compare Connect Google Calendar with Reconnect Google for an expired session. An unconfigured deployment has a separate unavailable message.",
});
register(
  "ConnectionState",
  "state",
  { ...connection, relatedTests: [calendarFlow] },
  {
    empty:
      "Pick a day without entries. Studio shows an empty day agenda. The historical empty upcoming-events panel still needs comparison.",
    error:
      "Simulate a failed calendar response. Check the alert, unavailable agenda and recovery via Refresh calendar. The task flow does not exercise this failure.",
    loading:
      "Delay the fixture response and check Refreshing and Loading items before the empty state. The browser flow does not assert this transition.",
  },
);

const taskDialog = {
  consumer: calendar,
  coverage: "Studio UI",
  source: taskForm,
  tests: [calendarFlow],
};
register("TaskDialog", "state", taskDialog, {
  create:
    "Open Add task for this day and save a fictional task. The browser test checks its date and persistence after reload.",
  edit: "Reopen the saved task and dismiss it with Escape. Check trigger focus, then edit and save completion as in the Studio browser test.",
});
register(
  "TaskDialog",
  "state",
  { ...taskDialog, relatedTests: [calendarFlow], tests: [] },
  {
    error:
      "Reject the fixture mutation and inspect the alert inside the still-open dialog. Check that the input survives a retry. The browser flow covers successful edits.",
    saving:
      "Delay a fixture save. Check the busy form, disabled fieldset and preserved text. The browser flow does not assert the pending state.",
  },
);

function privateView(component, relatedTests) {
  const view = `public-packages/ui/src/sections/${component}`;
  const target =
    component === "planning/DailyTasks"
      ? "calendar/DayTasks"
      : component === "planning/Reminders"
        ? "fitness/FitnessWorkspace"
        : "fitness/FitnessDay";
  const host = `${app}/features/${target}`;
  return {
    consumer: `${host}.tsx`,
    coverage: "Studio UI",
    relatedTests,
    source: `${view}.tsx`,
    stories: [`${view}.stories.tsx`],
    tests: [`${view}.test.tsx`, `${host}.test.tsx`],
  };
}

const inlineTask = privateView("planning/DailyTasks", [calendarFlow]);
register("DailyTasks", "Layout", inlineTask, {
  "Inline edit":
    "Edit a selected task in its row. Compare focus return with the separate Studio task dialog.",
});
register("TaskEntry", "State", inlineTask, {
  Editing:
    "Change the selected task name, save and check the existing task ID. Cancel a second edit.",
  "Quick add": "Enter a new title. Check that the host receives a new task without an existing ID.",
  "Save failed":
    "Reject a save. Retry with the retained text and check the localized error clears.",
});
register("DailyTasks", "state", inlineTask, {
  checked: "Clear a completed row and inspect the host callback.",
  indeterminate: "Inspect the mixed checkbox. The next request must send a boolean.",
  unchecked: "Complete a pending row. Read-only rows must not request a write.",
});

const board = `${planning}/board/BoardColumn`;
const trello = "packages/trello/src/components/pages/TrelloBoardWorkspace";
const boardColumn = {
  consumer: `${board}.stories.tsx`,
  coverage: "Shared UI",
  source: `${board}.tsx`,
  stories: [`${board}.stories.tsx`],
};
register("KanbanBoard", "state", boardColumn, {
  empty:
    "Inspect the empty column in Variants and compare its add control. Studio Trello renders its own list cards. Its empty board prompt applies when there are no lists.",
});
register(
  "KanbanBoard",
  "state",
  { ...boardColumn, tests: [`${board}.test.tsx`] },
  {
    loading:
      "Check that a loading column hides stale cards, count and add control. Trello's Updating board status covers a different operation.",
  },
);
register(
  "KanbanBoard",
  "state",
  {
    consumer: `${app}/app/studio/trello/boards/[boardId]/page.tsx`,
    coverage: "Studio UI",
    relatedTests: [`${board}.test.tsx`],
    source: `${trello}.tsx`,
    tests: [`${trello}.test.tsx`],
  },
  {
    filled:
      "Use an authorized Trello fixture. Inspect ordered lists and move a card between columns. The workspace tests cover editing and dragging in its own board UI.",
  },
);

register(
  "Reminders",
  "state",
  privateView("planning/Reminders", [`${services}/notifications/reminders.test.ts`]),
  {
    off: "Disable one reminder and check the host receives only that row’s new state. No delivery occurs in the story.",
    on: "Enable a reminder, change time and recurrence, then save. Compare pending, rejected and read-only states.",
  },
);

const bell = "public-packages/ui/src/socials/notifications/Notifications";
const notification = {
  consumer: `${app}/features/fitness/components/FitnessWorkspace.tsx`,
  coverage: "Studio UI",
  source: `${bell}.tsx`,
  stories: [`${bell}.stories.tsx`],
};
register(
  "NotificationBell",
  "State",
  { ...notification, tests: [`${bell}.test.tsx`] },
  {
    Empty:
      "Open the shared empty panel and check No notifications yet. Studio lists due fitness reminders for the confirmed account.",
    Error:
      "Use LoadFailed and check the alert and retry callback. Recovery against a real inbox remains unverified.",
    Loading: "Check the open panel announces loading. The shared test supplies the state directly.",
    Open: "Open the disclosure and press Escape. The test checks the dialog and focus return to the bell.",
    Unread: "Check the closed trigger's unread count and dot against the supplied fictional items.",
  },
);
register("NotificationBell", "State", notification, {
  Read: "Inspect ClosedRead with zero unread items and the panel closed. Read status in Studio lasts for the current page visit.",
});

const schedule = privateView("fitness/FitnessAgendaSection", [
  `${planning}/daily-schedule/SchedulingActivityRow.test.tsx`,
]);
register("FitnessAgenda", "State", schedule, {
  Completed: "Inspect the completed status and compare the agenda at both widths.",
  Pending: "Open a pending activity. Check access and the host callback independently.",
});
register("FitnessAgenda", "state", schedule, {
  checked: "Clear one completed activity and inspect its identity.",
  unchecked: "Complete one pending activity and inspect the boolean sent to the host.",
});
const workout = privateView("fitness/WorkoutSection", [fitnessTest]);
register("Workout", "Layout", workout, {
  "Set logger": "Edit repetitions and load. Inspect previous sets and the current set action.",
});
register("Workout", "State", workout, {
  "Last set": "Check the final-set prompt and the finish action supplied by the host.",
  Logged: "Inspect the completed result and the ordered history.",
  Overview: "Review exercise progress, notes and the start action.",
  Rest: "Check the host-supplied remaining interval and the next action. Timing belongs to the workout app.",
});
register(
  "SetDetail",
  "Mode",
  { ...workout, source: "public-packages/ui/src/sections/fitness/SetDetail.tsx" },
  {
    Entry: "Change repetitions and kilograms. Check invalid values cannot be submitted.",
    Logged: "Compare read-only results to the confirmed set.",
    Rest: "Inspect time remaining with the next set context.",
  },
);
register("Workout", "state", workout, {
  checked: "Inspect a completed exercise and clear it in the editable overview.",
  unchecked: "Complete a pending exercise and check the host callback.",
});

const meal = privateView("fitness/MealSection", [fitnessTest]);
register("Meal", "Layout", meal, {
  Logged: "Compare the logged meal and the undo action against a pending submission.",
});
register("Meal", "state", meal, {
  checked: "Clear a checked ingredient before logging a meal.",
  unchecked: "Check an ingredient and confirm the remaining choices are unchanged.",
});
for (const [component, view] of [
  ["FitnessAgenda", schedule],
  ["Workout", workout],
  ["Meal", meal],
]) {
  register(
    component,
    "state",
    { ...view, relatedTests: [...view.relatedTests, checkboxTest] },
    {
      indeterminate:
        "The archived fitness mappings interpreted mixed as unchecked. Verify the default before changing it.",
    },
  );
}

const chat = {
  consumer: `${app}/app/studio/chat/page.tsx`,
  coverage: "Studio UI",
  source: `${assistant}/StudioChat.tsx`,
  stories: [`${assistant}/StudioChat.stories.tsx`],
};
register(
  "AssistantConversation",
  "Context",
  {
    ...chat,
    tests: [`${assistant}/StudioChat.test.tsx`, `${assistant}/AiAssistantEditor.test.tsx`],
  },
  {
    Owner:
      "Use a fictional owner in Studio chat. Compare free questions and a reviewed draft change. The tests cover access checks, stale proposals and explicit confirmation.",
  },
);
register("ChatWelcome", "Context", chat, {
  Studio:
    "Inspect the Welcome story before sending a prompt. Compare the signed-in Studio starters and editor return action. Keep visitor chat separate.",
});

export function appComparison(component, property, label) {
  const comparison = states.get(key(component, property, label));
  if (!comparison) throw new Error(`Unassigned app state ${component} / ${property} / ${label}`);
  return comparison;
}
