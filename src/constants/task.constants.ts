// -------- Task Priority ---------
export const TASK_PRIORITY = [
  { label: "Critical", value: "critical" },
  { label: "High", value: "high" },
  { label: "Medium", value: "medium" },
  { label: "Low", value: "low" },
] as const;

export type TaskPriority = (typeof TASK_PRIORITY)[number]["value"];

export const TASK_PRIORITY_FILTER_OPTIONS = [
  { label: "All", value: "All" },
  ...TASK_PRIORITY,
] as const;

// -------- Task Status ---------
export const TASK_STATUS = [
  { label: "Todo", value: "todo" },
  { label: "In Progress", value: "in_progress" },
  // { label: "Development Complete", value: "development_complete" },
  { label: "Code Review", value: "code_review" },
  { label: "Changes Requested", value: "changes_requested" },
  { label: "Ready for QA", value: "ready_for_qa" },
  { label: "QA Testing", value: "qa_testing" },
  { label: "QA Failed", value: "qa_failed" },
  { label: "QA Passed", value: "qa_passed" },
  { label: "Completed", value: "completed" },
] as const;

export type TaskStatus = (typeof TASK_STATUS)[number]["value"];

export const TASK_STATUS_FILTER_OPTIONS = [
  { label: "All", value: "All" },
  ...TASK_STATUS,
] as const;

// -------- Task Sort By ---------
export const TASK_SORTBY = [
  { label: "Newest", value: "Newest" },
  { label: "Oldest", value: "oldest" },
  { label: "Priority", value: "priority" },
  { label: "Due Date", value: "due_date" },
];

export type TaskSortBy = (typeof TASK_SORTBY)[number]["value"];

// ------- Status style --------
export const statusStyle = (status: TaskStatus) => {
  switch (status) {
    case "todo":
      return "bg-slate-500/10 text-slate-600 dark:text-slate-300";

    case "in_progress":
      return "bg-blue-500/10 text-blue-600";

    case "code_review":
      return "bg-purple-500/10 text-purple-600";

    case "changes_requested":
      return "bg-orange-500/10 text-orange-600";

    case "ready_for_qa":
      return "bg-cyan-500/10 text-cyan-600";

    case "qa_testing":
      return "bg-yellow-500/10 text-yellow-700";

    case "qa_failed":
      return "bg-red-500/10 text-red-600";

    case "qa_passed":
      return "bg-green-500/10 text-green-600";

    case "completed":
      return "bg-emerald-500/10 text-emerald-600";

    default:
      return "bg-secondary text-secondary-foreground";
  }
};

// ------- Priority Style --------
export const priorityStyle = (priority: string) => {
  switch (priority.toLowerCase()) {
    case "critical":
      return "bg-red-600/20 text-red-700 dark:text-red-400 border border-red-600/30";

    case "high":
      return "bg-destructive/20 text-destructive";

    case "medium":
      return "bg-warning/20 text-warning";

    case "low":
      return "bg-success/10 text-success";

    default:
      return "bg-secondary text-secondary-foreground";
  }
};

// ------- Task Status TRansitions :- It prevent users from dragging a task to an invalid status. --------
export const TASK_STATUS_TRANSITIONS: Record<TaskStatus, TaskStatus[]> = {
  todo: ["in_progress"],

  in_progress: ["code_review"],

  code_review: ["changes_requested", "ready_for_qa"],

  changes_requested: ["in_progress"],

  ready_for_qa: ["qa_testing"],

  qa_testing: ["qa_failed", "qa_passed"],

  qa_failed: ["in_progress"],

  qa_passed: ["completed"],

  completed: [],
};

// ------- Task Column Header Colors --------
export const TASK_COLUMN_HEADER_COLORS: Record<TaskStatus, string> = {
  todo: "border-slate-400",
  in_progress: "border-blue-500",
  code_review: "border-purple-500",
  changes_requested: "border-orange-500",
  ready_for_qa: "border-cyan-500",
  qa_testing: "border-yellow-500",
  qa_failed: "border-red-500",
  qa_passed: "border-green-500",
  completed: "border-emerald-500",
};

// ------ Table Headers -------
export const TABLE_HEADERS = [
  "TASK NAME",
  "ASSIGNED BY",
  "ASSIGNED TO",
  "TECHNICAL POSITION",
  "PRIORITY",
  "STATUS",
  "DUE DATE",
];

// --- excel options ---
export const EXCEL_OPTIONS = [
  {
    label: "Import Excel",
    value: "import_excel",
  },
  {
    label: "Download All Tasks",
    value: "download_tasks",
  },
  {
    label: "Download Template",
    value: "download_template",
  },
];

// ------------- use in task schemas --------------
export const TASK_STATUS_VALUES = [
  "todo",
  "in_progress",
  "code_review",
  "changes_requested",
  "ready_for_qa",
  "qa_testing",
  "qa_failed",
  "qa_passed",
  "completed",
] as const;

export const TASK_PRIORITY_VALUES = [
  "low",
  "medium",
  "high",
  "critical",
] as const;
