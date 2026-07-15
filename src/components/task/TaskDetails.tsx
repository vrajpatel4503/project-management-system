"use client";

import { useMemo, useState } from "react";

import { useAuthStore } from "@/lib/store/auth.store";
import { useTaskPermissions } from "@/hooks/task/useTaskPermissions";
import { useTaskData } from "@/hooks/task/useTaskData";
import { useTaskFilters } from "@/hooks/task/useTaskFilters";
import { useTaskModals } from "@/hooks/task/useTaskModals";
import { useTaskActions } from "@/hooks/task/useTaskActions";
import { useExcelActions } from "@/hooks/task/useExcelActions";
import { getVisibleTasks } from "@/utils/task/taskVisibility";

import { TaskDetailsProps } from "@/types/task.types";
import { TaskStatus } from "@/constants/task.constants";

import TaskDetailsHeader from "./TaskDetailsHeader";
import TaskFilterBar from "./TaskFilterBar";
import TaskModalsManager from "./TaskModalsManager";
import TaskTable from "./TaskTable";
import KanbanBoard from "./kanban/KanbanBoard";
import { getTasksByProject } from "@/lib/firebase/tasks/task.services";
import { exportTasksToExcel } from "@/utils/excel/exportTasksToExcel";
import { exportTaskTemplateToExcel } from "@/utils/excel/DownloadTaskTemplate";

export default function TaskDetails({ project }: TaskDetailsProps) {
  const currentUser = useAuthStore((state) => state.currentUser);
  const loading = useAuthStore((state) => state.loading);

  const { canViewAllTasks, canManageTasks, canDeleteTask } =
    useTaskPermissions(currentUser);

  const [view, setView] = useState<"table" | "kanban">("table");

  const { tasks, setTasks } = useTaskData(project.id);

  const visibleTasks = useMemo(
    () =>
      getVisibleTasks({
        tasks,
        currentUserId: currentUser?.id,
        canViewAllTasks,
      }),
    [tasks, currentUser?.id, canViewAllTasks],
  );

  const {
    filters,
    filteredTasks,
    setSearch,
    setTechnicalPosition,
    setPriority,
    setStatus,
  } = useTaskFilters(visibleTasks);

  const {
    modal,
    selectedTask,
    openAdd,
    openEdit,
    openDelete,
    openDetails,
    closeModal,
  } = useTaskModals();

  const { isDeleting, changeTaskStatus, confirmDeleteTask } = useTaskActions({
    tasks,
    setTasks,
    currentUser,
  });

  const excelActions = useExcelActions();

  // --- handle all download task excel
  const handleDownloadExcel = async () => {
    const tasks = await getTasksByProject(project.id);

    exportTasksToExcel(tasks, project.projectName);
  };

  // --- handle download template excel ---
  const handleDownloadTemplate = async () => {
    await exportTaskTemplateToExcel();
  };

  if (loading) return null;

  return (
    <>
      <TaskDetailsHeader
        taskCount={filteredTasks.length}
        canManageTasks={canManageTasks}
        onImport={excelActions.handleImportExcel}
        onDownloadExcel={handleDownloadExcel}
        onDownloadTemplate={handleDownloadTemplate}
        onAddTask={openAdd}
      />

      <TaskFilterBar
        search={filters.search}
        technicalPosition={filters.technicalPosition}
        priority={filters.priority}
        status={filters.status}
        view={view}
        onSearchChange={setSearch}
        onTechnicalPositionChange={setTechnicalPosition}
        onPriorityChange={setPriority}
        onStatusChange={setStatus}
        onViewChange={setView}
      />

      <div className="animate-fade-in space-x-2">
        {view === "table" ? (
          <TaskTable
            tasks={filteredTasks}
            onEdit={openEdit}
            onDelete={openDelete}
            onView={openDetails}
            onStatusChange={(task, newStatus: TaskStatus) =>
              changeTaskStatus(task, newStatus)
            }
            currentUser={currentUser}
            canDeleteTask={canDeleteTask}
            canManageTasks={canManageTasks}
          />
        ) : (
          <KanbanBoard
            tasks={filteredTasks}
            onEdit={openEdit}
            onDelete={openDelete}
            onStatusChange={(task, newStatus: TaskStatus) =>
              changeTaskStatus(task, newStatus)
            }
            onView={openDetails}
            currentUser={currentUser}
          />
        )}
      </div>

      <TaskModalsManager
        modal={modal}
        selectedTask={selectedTask}
        project={project}
        isDeleting={isDeleting}
        onClose={closeModal}
        onConfirmDelete={() => confirmDeleteTask(selectedTask, closeModal)}
      />
    </>
  );
}
