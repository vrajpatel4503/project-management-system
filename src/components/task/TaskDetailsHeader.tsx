import { Plus } from "lucide-react";

import Button from "../ui/button";
import ExcelActionsDropdown from "./excel/ExcelActionsDropdown";

interface TaskDetailsHeaderProps {
  taskCount: number;
  canManageTasks: boolean;
  onImport: () => void;
  onDownloadExcel: () => void;
  onDownloadTemplate: () => void;
  onAddTask: () => void;
}

export default function TaskDetailsHeader({
  taskCount,
  canManageTasks,
  onImport,
  onDownloadExcel,
  onDownloadTemplate,
  onAddTask,
}: TaskDetailsHeaderProps) {
  return (
    <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-foreground">
          Tasks
        </h1>

        <p className="mt-2 text-sm text-muted-foreground">
          {taskCount} tasks in this project
        </p>
      </div>

      {canManageTasks && (
        <div className="flex items-center gap-2">
          <ExcelActionsDropdown
            onImport={onImport}
            onDownloadTasks={onDownloadExcel}
            onDownloadTemplate={onDownloadTemplate}
          />

          <Button
            variant="primary"
            leftIcon={<Plus className="h-4 w-4" />}
            onClick={onAddTask}
          >
            New Task
          </Button>
        </div>
      )}
    </div>
  );
}
