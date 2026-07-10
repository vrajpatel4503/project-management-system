import { useEffect, useState } from "react";

import { Task } from "@/types/task.types";
import { subscribeTasksByProject } from "@/lib/firebase/tasks/task.services";

/**
 * Single responsibility: keep `tasks` in sync with Firestore for a project.
 * `setTasks` is exposed so mutation hooks (e.g. useTaskActions) can perform
 * optimistic updates with rollback, without this hook knowing about them.
 */
export function useTaskData(projectId: string) {
  const [tasks, setTasks] = useState<Task[]>([]);

  useEffect(() => {
    const unsubscribe = subscribeTasksByProject(projectId, setTasks);

    return unsubscribe;
  }, [projectId]);

  return { tasks, setTasks };
}
