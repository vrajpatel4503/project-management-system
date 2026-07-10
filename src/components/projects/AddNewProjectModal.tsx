"use client";

import { X } from "lucide-react";
import { useState } from "react";
import { useProjectForm } from "@/hooks/projects/useProjectForm";
import { RoleSelect } from "./ProjectRoleSelect";
import { addProject } from "@/lib/firebase/projects/project.services";
import InputField from "../ui/InputField";
import SelectField from "../ui/SelectField";
import { toast } from "sonner";
import {
  PROJECT_PRIORITY,
  PROJECT_STATUS,
  ProjectPriority,
  ProjectStatus,
} from "@/constants/project.constants";
import { projectSchema } from "@/schemas/project.schema";

interface AddNewProjectModalProps {
  open: boolean;
  onClose: () => void;
}

export default function AddNewProjectModal({
  open,
  onClose,
}: AddNewProjectModalProps) {
  const { form, setForm, getUsers, setSingle, toggleMulti, resetForm } =
    useProjectForm();

  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  if (!open) return null;

  const inputClass =
    "w-full rounded-md border border-border bg-card px-4 py-2 text-sm outline-none focus:ring-1 focus:ring-primary";

  const toggleDropdown = (key: string) => {
    setOpenDropdown((prev) => (prev === key ? null : key));
  };

  // -------- Handle Submit ---------
  const handleSubmit = async () => {
    const result = projectSchema.safeParse(form);

    if (!result.success) {
      toast.error(result.error.issues[0].message);
      return;
    }

    try {
      await addProject(result.data);

      toast.success("Project created successfully");

      resetForm();
      onClose();
    } catch {
      toast.error("Failed to create project");
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/80 backdrop-blur-sm px-4">
      <div className="animate-fade-in scrollbar-thin w-full max-w-lg max-h-[80vh] overflow-y-auto rounded-tl-lg rounded-bl-lg border border-border bg-card p-1 shadow-lg">
        {/* HEADER */}
        <div className="flex items-center justify-between border-b border-border p-4">
          <div>
            <h2 className="text-xl font-semibold">Create New Project</h2>
            <p className="text-xs text-muted-foreground">
              Add project details and assign team
            </p>
          </div>

          <button onClick={onClose} className="p-2 rounded-full bg-accent">
            <X size={22} />
          </button>
        </div>

        {/* BODY */}
        <div className="p-4 space-y-6">
          {/* ---- Project Name ---- */}
          <InputField
            label="Project Name"
            value={form.projectName}
            onChange={(value) => setForm({ ...form, projectName: value })}
          />

          {/* ---- Client Name ---- */}
          <InputField
            label="Client Name"
            value={form.client}
            onChange={(value) => setForm({ ...form, client: value })}
          />

          {/* ------ Description ----- */}
          <div>
            <label className="block mb-2 text-sm font-medium">
              Description
            </label>
            <textarea
              value={form.description}
              onChange={(e) =>
                setForm({ ...form, description: e.target.value })
              }
              className={`${inputClass} min-h-22 resize-none`}
            />
          </div>

          {/* ------ Status , Priority, Progrss % */}
          {/* Status & Priority */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <SelectField
              label="Status"
              value={form.status}
              options={PROJECT_STATUS}
              onChange={(value) =>
                setForm({
                  ...form,
                  status: value as ProjectStatus,
                })
              }
            />

            <SelectField
              label="Priority"
              value={form.priority}
              options={PROJECT_PRIORITY}
              onChange={(value) =>
                setForm({
                  ...form,
                  priority: value as ProjectPriority,
                })
              }
            />
          </div>

          {/* Progress & Due Date */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <InputField
              label="Progress % (Optional)"
              type="number"
              value={form.progress?.toString() ?? ""}
              onChange={(value) =>
                setForm({
                  ...form,
                  progress: value === "" ? undefined : Number(value),
                })
              }
            />

            <InputField
              label="Due Date"
              type="date"
              value={form.dueDate}
              onChange={(value) =>
                setForm({
                  ...form,
                  dueDate: value,
                })
              }
            />
          </div>

          {/* ---- Team Roles :- (Manager, Team Leader, QA, Developer) --- */}
          <RoleSelect
            label="Manager"
            role="project_manager"
            selected={form.projectManager}
            onSelect={(id) => setSingle("projectManager", id)}
            getUsers={getUsers}
            open={openDropdown === "manager"}
            onOpen={() => toggleDropdown("manager")}
          />

          <RoleSelect
            label="Team Leaders"
            role="team_leader"
            selected={form.teamLeaders}
            onToggle={(id) => toggleMulti("teamLeaders", id)}
            getUsers={getUsers}
            open={openDropdown === "teamLeader"}
            onOpen={() => toggleDropdown("teamLeader")}
          />
        </div>

        <div className="flex items-center justify-end border-t border-border p-4">
          <div className="flex gap-3">
            <button
              onClick={onClose}
              className="px-4 py-2 text-sm border border-border rounded-lg hover:bg-accent"
            >
              Cancel
            </button>

            <button
              onClick={handleSubmit}
              className="px-4 py-2 text-sm bg-primary text-white rounded-lg"
            >
              Create Project
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
