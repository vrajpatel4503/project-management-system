"use client";

import { Clock3 } from "lucide-react";

import { TaskHistory } from "@/types/task.types";
import { getTaskHistoryMessage } from "@/utils/task/getTaskHistoryMessage";

interface TaskActivityProps {
  history?: TaskHistory[];
}

export default function TaskActivity({ history }: TaskActivityProps) {
  if (!history || history.length === 0) {
    return (
      <div>
        <div className="mb-5 flex items-center gap-2">
          <Clock3 size={18} />
          <h3 className="text-lg font-semibold">Activity History</h3>
        </div>

        <div className="rounded-lg border border-dashed border-border p-6 text-center text-sm text-muted-foreground">
          No activity found.
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-5 flex items-center gap-2">
        <Clock3 size={18} />
        <h3 className="text-lg font-semibold">Activity History</h3>
      </div>

      <div className="space-y-4">
        {[...history]
          .sort((a, b) => b.changedAt.toMillis() - a.changedAt.toMillis())
          .map((item, index) => (
            <div
              key={index}
              className="rounded-lg border border-border bg-muted/20 p-4"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-semibold">{item.changedByName}</p>

                  <p className="mt-1 text-sm text-muted-foreground">
                    {getTaskHistoryMessage(item)}
                  </p>
                </div>

                <span className="whitespace-nowrap text-xs text-muted-foreground">
                  {item.changedAt.toDate().toLocaleString("en-IN", {
                    dateStyle: "medium",
                    timeStyle: "short",
                  })}
                </span>
              </div>
            </div>
          ))}
      </div>
    </div>
  );
}
