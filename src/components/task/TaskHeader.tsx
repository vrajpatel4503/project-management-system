"use client";

import { Plus } from "lucide-react";
import { useEffect, useMemo, useState } from "react";

import ProjectTaskList from "./ProjectTaskList";

import { useDebounce } from "@/hooks/useDebounce";
import { useAuthStore } from "@/lib/store/auth.store";

import { Project } from "@/types/project.types";
import { PROJECT_STATUS, ProjectStatus } from "@/constants/project.constants";
import { subscribeProjects } from "@/lib/firebase/projects/project.services";

import InputField from "../ui/InputField";
import SelectField from "../ui/SelectField";

export default function TaskHeader() {
  // ---------- Zustand ----------
  const currentUser = useAuthStore((state) => state.currentUser);

  const isAdmin = currentUser?.role === "admin";
  const isTeamLead = currentUser?.employeeType === "team_leader";
  // const loading = useAuthStore((state) => state.loading);

  // const isAdmin = role === "admin";
  // const isTeamLead = role === "team_lead";
  // const isManager = employeeType === "project_manager";

  // ---------- State ----------
  const [projects, setProjects] = useState<Project[]>([]);
  const [open, setOpen] = useState(false);

  const [searchQuery, setSearchQuery] = useState("");

  const [statusFilter, setStatusFilter] = useState<"All" | ProjectStatus>(
    "All",
  );

  const debouncedSearchQuery = useDebounce(searchQuery, 500);

  // ---------- Filter ----------
  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      const matchesSearch = project.projectName
        .toLowerCase()
        .includes(debouncedSearchQuery.toLowerCase());

      const matchesStatus =
        statusFilter === "All" || project.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [projects, debouncedSearchQuery, statusFilter]);

  useEffect(() => {
    const unsubscribe = subscribeProjects((projects) => {
      setProjects(projects);
    });

    return () => unsubscribe();
  }, []);

  // ---------- Firestore ----------

  return (
    <>
      <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground">
            Tasks
          </h1>

          <p className="mt-2 text-sm text-muted-foreground">
            {filteredProjects.length} projects available for task management
          </p>
        </div>

        {/* {(isAdmin || isTeamLead || isManager) && (
          <button
            onClick={() => setOpen(true)}
            className="cursor-pointer flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground shadow-sm transition-all hover:opacity-90 hover:shadow-md"
          >
            <Plus size={16} />
            New Task
          </button>
        )} */}
      </div>

      {/* ==================================================
      Task Filters
      ================================================== */}
      <div className="mb-6 animate-fade-in rounded-xl pt-2 pb-4">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <InputField
            value={searchQuery}
            placeholder="Search Project"
            onChange={setSearchQuery}
          />

          {/* Status Filter */}

          <SelectField
            value={statusFilter}
            options={[{ label: "All Status", value: "All" }, ...PROJECT_STATUS]}
            onChange={(value) =>
              setStatusFilter(value as "All" | ProjectStatus)
            }
          />
        </div>
      </div>

      {/* ==================================================
      Project Task Table
      ================================================== */}
      <div className="animate-fade-in">
        <ProjectTaskList projects={filteredProjects} />
      </div>
    </>
  );
}
