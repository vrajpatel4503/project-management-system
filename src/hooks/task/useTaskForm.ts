import { useState } from "react";

import { CreateTaskForm, Task } from "@/types/task.types";

const initialForm: CreateTaskForm = {
  title: "",
  description: "",
  projectId: "",
  projectName: "",
  assignedTo: "",
  assignedToName: "",
  assignedBy: "",
  assignedByName: "",
  technicalPosition: null,
  priority: "medium",
  status: "todo",
  startDate: "",
  dueDate: "",
};

export const useTaskForm = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [form, setForm] = useState<CreateTaskForm>(initialForm);
  const [isLoading, setIsLoading] = useState(false);

  const setSingle = <K extends keyof CreateTaskForm>(
    key: K,
    value: CreateTaskForm[K],
  ) => {
    setForm((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const resetForm = () => {
    setForm(initialForm);
  };

  return {
    tasks,
    form,
    isLoading,
    setTasks,
    setForm,
    setIsLoading,
    setSingle,
    resetForm,
  };
};
