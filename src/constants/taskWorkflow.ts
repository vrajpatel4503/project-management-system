import { TaskStatus } from "./task.constants";

export const ALLOWED_STATUS_TRANSITIONS: Record<
  TaskStatus,                                   // Every key must be a TaskStatus.
  TaskStatus[]                                  // Every value must be an array of TaskStatus.
> = {
  todo: ["in_progress"],

  in_progress: ["code_review"],

  code_review: ["changes_requested", "ready_for_qa"],

  changes_requested: ["in_progress"],

  ready_for_qa: ["qa_testing"],

  qa_testing: ["qa_passed", "qa_failed"],

  qa_failed: ["in_progress"],

  qa_passed: ["completed"],

  completed: [],
};
