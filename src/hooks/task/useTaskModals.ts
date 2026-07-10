import { useState } from "react";

import { Task } from "@/types/task.types";

export type TaskModalType = "add" | "edit" | "delete" | "details" | null;

export function useTaskModals() {
  const [modal, setModal] = useState<TaskModalType>(null);
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);

  const openAdd = () => setModal("add");

  const openEdit = (task: Task) => {
    setSelectedTask(task);
    setModal("edit");
  };

  const openDelete = (task: Task) => {
    setSelectedTask(task);
    setModal("delete");
  };

  const openDetails = (task: Task) => {
    setSelectedTask(task);
    setModal("details");
  };

  const closeModal = () => {
    setModal(null);
    setSelectedTask(null);
  };

  return {
    modal,
    selectedTask,
    openAdd,
    openEdit,
    openDelete,
    openDetails,
    closeModal,
  };
}
