import { TaskHistory } from "@/types/task.types";
import { formatLabel } from "@/utils/format";

export function getTaskHistoryMessage(history: TaskHistory) {
  switch (history.action) {
    case "created":
      return "Created this task";

    case "updated":
      return `Updated ${formatLabel(history.field ?? "")}`;

    case "status_changed":
      return (
        <>
          Changed <strong>Status</strong> from{" "}
          <span className="font-medium">
            {formatLabel(history.oldValue ?? "")}
          </span>{" "}
          to{" "}
          <span className="font-medium">
            {formatLabel(history.newValue ?? "")}
          </span>
        </>
      );

    case "priority_changed":
      return (
        <>
          Changed <strong>Priority</strong> from{" "}
          <span className="font-medium">
            {formatLabel(history.oldValue ?? "")}
          </span>{" "}
          to{" "}
          <span className="font-medium">
            {formatLabel(history.newValue ?? "")}
          </span>
        </>
      );

    case "assigned_changed":
      return (
        <>
          Changed <strong>Assignee</strong> from{" "}
          <span className="font-medium">{history.oldValue}</span> to{" "}
          <span className="font-medium">{history.newValue}</span>
        </>
      );

    case "completed":
      return "Marked this task as Completed";

    default:
      return "Updated task";
  }
}
