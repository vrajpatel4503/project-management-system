"use client";

import { useRouter } from "next/navigation";
import { Eye } from "lucide-react";

import { ProjectTaskListProps } from "@/types/task.types";
import { formatLabel } from "@/utils/format";

export default function ProjectTaskList({ projects }: ProjectTaskListProps) {
  const router = useRouter();

  return (
    <div className="animate-fade-in overflow-x-auto rounded-xl border border-border bg-card shadow-sm">
      <table className="w-full min-w-275 border-collapse text-left">
        <thead>
          <tr className="border-b border-border bg-muted/50">
            <th className="px-6 py-4 text-xs font-semibold tracking-wider text-muted-foreground">
              PROJECT NAME
            </th>

            <th className="px-6 py-4 text-xs font-semibold tracking-wider text-muted-foreground">
              PROJECT MANAGER
            </th>

            <th className="px-6 py-4 text-xs font-semibold tracking-wider text-muted-foreground">
              PRIORITY
            </th>

            <th className="px-6 py-4 text-xs font-semibold tracking-wider text-muted-foreground">
              MEMBERS
            </th>

            <th className="px-6 py-4 text-xs font-semibold tracking-wider text-muted-foreground">
              TOTAL TASKS
            </th>

            <th className="px-6 py-4 text-xs font-semibold tracking-wider text-muted-foreground">
              IN PROGRESS
            </th>

            <th className="px-6 py-4 text-xs font-semibold tracking-wider text-muted-foreground">
              DONE
            </th>

            <th className="px-6 py-4 text-xs font-semibold tracking-wider text-muted-foreground">View</th>
          </tr>
        </thead>

        <tbody>
          {projects.map((project) => {
            const totalMembers =
              project.teamLeaders.length +
              project.frontend_developer.length +
              project.backend_developer.length +
              project.mobile_developer.length +
              project.qa.length +
              project.designer.length;

            return (
              <tr
                key={project.id}
                className="cursor-pointer border-b border-border transition-colors hover:bg-accent/30"
                onClick={() => router.push(`/tasks/${project.id}`)}
              >
                {/* Project Name */}
                <td className="px-6 py-4">
                  <p className="font-semibold text-foreground">
                    {project.projectName}
                  </p>
                </td>

                {/* Project Manager */}
                <td className="px-6 py-4 text-sm text-muted-foreground">
                  {project.projectManagerName}
                </td>

                {/* Priority */}
                <td className="px-6 py-4">
                  <span className="inline-flex rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                    {formatLabel(project.priority)}
                  </span>
                </td>

                {/* Members */}
                <td className="px-6 py-4 text-sm text-muted-foreground">
                  {totalMembers}
                </td>

                {/* Total Tasks */}
                <td className="px-6 py-4 text-sm text-muted-foreground">
                  {project.totalTasks}
                </td>

                {/* In Progress */}
                <td className="px-6 py-4 text-sm text-muted-foreground">
                  {project.inProgressTasks}
                </td>

                {/* Done */}
                <td className="px-6 py-4 text-sm text-muted-foreground">
                  {project.completedTasks}
                </td>

                {/* Action */}
                <td className="px-6 py-4 text-right">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      router.push(`/tasks/${project.id}`);
                    }}
                    className="rounded-md p-2 text-muted-foreground hover:bg-accent hover:text-primary"
                  >
                    <Eye className="h-4 w-4" />
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
