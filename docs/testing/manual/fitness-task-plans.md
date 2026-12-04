# Fitness task plans — manual testing

**Scope/status:** Implemented for the My Fitness Studio Tasks workspace. The plan selector, action icons, summary, task details, and pagination share one full-width card. Each drill-down shows the selected task and its immediate children.

**Prerequisites:** Use a matching preview or build and a disposable signed-in fitness account. Create at least two fictional plans. Include a workout with a superset, exercise and set in one plan. Use the linked production routes once the change ships, or substitute your preview hostname while keeping the exact path.

**Manual result:** Local desktop and mobile checks passed on November 6, 2026 using fictional fixtures. Hosted checks are pending.

| Step | Clickable URL | Route path | Action | Expected result | Actual result / evidence |
| --- | --- | --- | --- | --- | --- |
| 1 | [Open Tasks](https://myfitnessstudio.vercel.app/?date=2026-11-06&view=Tasks) | `/?date=2026-11-06&view=Tasks` | Use **Choose plan** in the card header and **Next plan** / **Previous plan** at the bottom of the card. On a phone, also swipe the summary. | The shared accent-gradient card keeps the toolbar, active summary, task list, and paging together. The position and task list match the selected plan. | Local desktop and mobile browser coverage for the controls. Hosted check not run. |
| 2 | [Open Tasks](https://myfitnessstudio.vercel.app/?date=2026-11-06&view=Tasks) | `/?date=2026-11-06&view=Tasks` | Focus the **Plans** carousel and press the left and right arrow keys. Open the workout, then its superset, exercise, and set. Click a parent in the task breadcrumb. | Each step shows only the current task and its direct children. Opening a task focuses its heading. The set shows its target reps. | Local browser coverage. Hosted check not run. |
| 3 | [Open Tasks](https://myfitnessstudio.vercel.app/?date=2026-11-06&view=Tasks) | `/?date=2026-11-06&view=Tasks` | Open a workout and use the **Add subtask** icon in the card header. Save a fictional task. Return to the plan, use its pencil icon, save a title change, then choose **Undo**. | The new task appears under the workout. The carousel title updates after editing and returns to its original value after Undo. | Local save and Undo fixture. Hosted check not run. |
| 4 | [Open Tasks](https://myfitnessstudio.vercel.app/?date=2026-11-06&view=Tasks) | `/?date=2026-11-06&view=Tasks` | Open the plan’s pencil icon, choose **Archive**, cancel, then dismiss the editor. Check the workspace in dark mode and at phone width. | The plan stays visible, focus returns to the pencil icon, and controls and labels fit the viewport. | Local archive-cancel, focus, dark and overflow checks. Hosted check not run. |
| 5 | [Open demo Tasks](https://myfitnessstudio.vercel.app/preview?view=Tasks) | `/preview?view=Tasks` | Open the signed-out demo and inspect **New task**, the pencil icon, and **Add subtask** in the card header. | The demo shows the plan and its task list in one card. Editing icons are disabled and a single plan needs no pager. | Local read-only demo check passed. Hosted check not run. |

See the [Fitness task browser tests](../../../apps/my-fitness-app/e2e/tasks/task-plans.spec.ts) and [shared setup and result rules](index.md#before-you-start).
