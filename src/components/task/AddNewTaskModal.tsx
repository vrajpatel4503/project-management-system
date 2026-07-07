"use client";

import { Loader2, X } from "lucide-react";

import InputField from "../ui/InputField";
import SelectField from "../ui/SelectField";

import { Employee, TechnicalPositionType } from "@/types/employee.types";
import { TECHNICALPOSITION_SELECT_OPTIONS } from "@/constants/employee.constants";
import {
  TASK_PRIORITY,
  TASK_STATUS,
  TaskPriority,
  TaskStatus,
} from "@/constants/task.constants";

import { useTaskForm } from "@/hooks/task/useTaskForm";
import { addTask } from "@/lib/firebase/tasks/task.services";
import { toast } from "sonner";
import { AddNewTaskModalProps } from "@/types/task.types";
import { useEffect, useMemo, useState } from "react";
import { useAuthStore } from "@/lib/store/auth.store";
import { subscribeEmployees } from "@/lib/firebase/employees/employee.services";

export default function AddNewTaskModal({
  open,
  onClose,
  project,
}: AddNewTaskModalProps) {
  const currentUser = useAuthStore((state) => state.currentUser);

  const { form, setForm, setSingle, resetForm, isLoading, setIsLoading } =
    useTaskForm();

  const [employees, setEmployees] = useState<Employee[]>([]);

  useEffect(() => {
    if (!open || !currentUser) return;

    setForm((prev) => ({
      ...prev,

      projectId: project.id,
      projectName: project.projectName,

      assignedBy: currentUser.id,
      assignedByName: currentUser.name,
    }));
  }, [open, project, currentUser, setForm]);

  useEffect(() => {
    const unsubscribe = subscribeEmployees(setEmployees);
    return unsubscribe;
  }, []);

  const availableMembers = useMemo(() => {
    let memberIds: string[] = [];

    switch (form.technicalPosition) {
      case "frontend_developer":
        memberIds = project.frontend_developer;
        break;

      case "backend_developer":
        memberIds = project.backend_developer;
        break;

      case "mobile_developer":
        memberIds = project.mobile_developer;
        break;

      case "qa":
        memberIds = project.qa;
        break;

      case "designer":
        memberIds = project.designer;
        break;

      default:
        return [];
    }

    return employees.filter((employee) => memberIds.includes(employee.id));
  }, [employees, project, form.technicalPosition]);

  const assigneeOptions = availableMembers.map((member) => ({
    label: member.name,
    value: member.id,
  }));

  const handleAddSubmit = async () => {
    if (!currentUser) {
      toast.error("User not found");
      return;
    }

    console.log(currentUser.id)

    setIsLoading(true);

    try {
      await addTask(form, {
        id: currentUser.id, 
        name: currentUser.name,
      });

      toast.success("Task added successfully");

      resetForm();
      onClose();
    } catch (error) {
      console.error(error);
      toast.error("Failed to add task");
    } finally {
      setIsLoading(false);
    }
  };

  const handleCancel = () => {
    if (isLoading) return;
    resetForm();
    onClose();
  };
  if (!open) return null;

  return (
    <>
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/80 backdrop-blur-sm px-4">
        <div className="relative w-full max-w-lg max-h-[80vh] overflow-y-auto rounded-lg border border-border bg-card shadow-lg">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-border p-4">
            <div>
              <h2 className="text-xl font-semibold text-foreground">
                Create New Task
              </h2>

              <p className="mt-1 text-sm text-muted-foreground">
                Add a task and assign it to a team member
              </p>
            </div>

            <button
              onClick={handleCancel}
              disabled={isLoading}
              className="rounded-full bg-accent/60 p-2 text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground disabled:cursor-not-allowed disabled:opacity-50"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Form */}
          <div className="p-4 space-y-6">
            {/* Section 1: Project Context — the overarching frame for everything below */}
            <div className="rounded-md bg-accent/30 p-3">
              <InputField label="Project" value={form.projectName} disabled />
            </div>

            {/* Section 2: Task Details — what needs to be done */}
            <div className="space-y-4">
              <InputField
                label="Task Title"
                placeholder="e.g. Fix login page bug"
                value={form.title}
                onChange={(value) => setSingle("title", value)}
              />
              <InputField
                label="Description"
                placeholder="Add task details..."
                value={form.description}
                onChange={(value) => setSingle("description", value)}
              />
            </div>

            {/* Section 3: Assignment — who does it (position drives who's eligible) */}
            <div className="space-y-3 border-t border-border pt-4">
              <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                Assignment
              </p>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <SelectField
                  label="Technical Position"
                  value={form.technicalPosition ?? ""}
                  options={TECHNICALPOSITION_SELECT_OPTIONS}
                  onChange={(value) =>
                    setSingle(
                      "technicalPosition",
                      value as TechnicalPositionType,
                    )
                  }
                />

                <InputField
                  label="Assigned By"
                  value={form.assignedByName}
                  disabled
                />
              </div>

              {/* Assigned By: fixed/read-only, kept visible but de-emphasized */}
              <div className="">
                <SelectField
                  label="Assigned To"
                  value={form.assignedTo}
                  options={[
                    { label: "Select Member", value: "" },
                    ...assigneeOptions,
                  ]}
                  onChange={(value) => {
                    const selected = availableMembers.find(
                      (member) => member.id === value,
                    );

                    setSingle("assignedTo", value);
                    setSingle("assignedToName", selected?.name ?? "");
                  }}
                />
              </div>
            </div>

            {/* Section 4: Priority & Scheduling — when and how urgent */}
            <div className="space-y-4 border-t border-border pt-4">
              <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                Priority &amp; Schedule
              </p>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <SelectField
                  label="Priority"
                  value={form.priority}
                  options={TASK_PRIORITY}
                  onChange={(value) =>
                    setSingle("priority", value as TaskPriority)
                  }
                />

                <SelectField
                  label="Status"
                  value={form.status}
                  options={TASK_STATUS}
                  onChange={(value) => setSingle("status", value as TaskStatus)}
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <InputField
                  label="Start Date"
                  type="date"
                  value={form.startDate}
                  onChange={(value) => setSingle("startDate", value)}
                />

                <InputField
                  label="Due Date"
                  type="date"
                  value={form.dueDate}
                  onChange={(value) => setSingle("dueDate", value)}
                />
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="mt-2 flex justify-end gap-3 border-t border-border p-4">
            <button
              onClick={handleCancel}
              disabled={isLoading}
              className="rounded-lg border border-border bg-secondary px-4 py-2 text-sm font-medium text-secondary-foreground transition-colors hover:bg-accent hover:text-accent-foreground disabled:cursor-not-allowed disabled:opacity-50"
            >
              Cancel
            </button>

            <button
              onClick={handleAddSubmit}
              disabled={isLoading}
              className="flex items-center justify-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground shadow-sm transition-all hover:opacity-90 focus:ring-2 focus:ring-ring disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isLoading && <Loader2 className="h-4 w-4 animate-spin" />}
              {isLoading ? "Adding Task..." : "Add Task"}
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
