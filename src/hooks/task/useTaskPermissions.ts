import { Employee } from "@/types/employee.types";

interface UseTaskPermissionsReturn {
  isAdmin: boolean;
  isProjectManager: boolean;
  isTeamLeader: boolean;

  canViewAllTasks: boolean;
  canManageTasks: boolean;
  canDeleteTask: boolean;
  canEditTaskStatus: boolean;
}

export const useTaskPermissions = (
  currentUser: Employee | null,
  assignedTo?: string,
): UseTaskPermissionsReturn => {
  const isAdmin = currentUser?.role === "admin";

  const isProjectManager = currentUser?.employeeType === "project_manager";

  const isTeamLeader = currentUser?.employeeType === "team_leader";

  const canEditTaskStatus = currentUser?.id === assignedTo;

  return {
    isAdmin,
    isProjectManager,
    isTeamLeader,

    // Admin & Project Manager can see all tasks
    canViewAllTasks: isAdmin || isProjectManager,

    // Admin, Project Manager & Team Leader can create/edit/delete tasks
    canManageTasks: isAdmin || isProjectManager || isTeamLeader,

    // only admin and project manager
    canDeleteTask: isAdmin || isProjectManager,

    canEditTaskStatus,
  };
};
