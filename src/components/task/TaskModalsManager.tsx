import { Task, TaskDetailsProps } from "@/types/task.types";
import { TaskModalType } from "@/hooks/task/useTaskModals";

import AddNewTaskModal from "./AddNewTaskModal";
import EditTaskModal from "./EditTaskModal";
import TaskDetailsModal from "./TaskDetailsModal";
import DeleteConfirmationModal from "../ui/DeleteConfimationModal";

interface TaskModalsManagerProps {
  modal: TaskModalType;
  selectedTask: Task | null;
  project: TaskDetailsProps["project"];
  isDeleting: boolean;
  onClose: () => void;
  onConfirmDelete: () => void;
}

export default function TaskModalsManager({
  modal,
  selectedTask,
  project,
  isDeleting,
  onClose,
  onConfirmDelete,
}: TaskModalsManagerProps) {
  return (
    <>
      <AddNewTaskModal open={modal === "add"} onClose={onClose} project={project} />

      <EditTaskModal
        open={modal === "edit"}
        task={selectedTask}
        project={project}
        onClose={onClose}
      />

      <TaskDetailsModal open={modal === "details"} task={selectedTask} onClose={onClose} />

      <DeleteConfirmationModal
        isOpen={modal === "delete"}
        title={`Delete "${selectedTask?.title ?? "Task"}"`}
        message={`Are you sure you want to delete "${
          selectedTask?.title ?? "this task"
        }"? This action cannot be undone.`}
        confirmText="Delete"
        cancelText="Cancel"
        loading={isDeleting}
        onConfirm={onConfirmDelete}
        onCancel={() => {
          if (isDeleting) return;
          onClose();
        }}
      />
    </>
  );
}
