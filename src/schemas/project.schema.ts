import { z } from "zod";

import {
  PROJECT_PRIORITY_VALUES,
  PROJECT_STATUS_VALUES,
} from "@/constants/project.constants";

export const projectSchema = z.object({
  projectName: z
    .string()
    .trim()
    .min(3, "Project name must be at least 3 characters")
    .max(100, "Project name cannot exceed 100 characters"),

  client: z
    .string()
    .trim()
    .min(2, "Client name must be at least 2 characters")
    .max(100, "Client name cannot exceed 100 characters"),

  description: z
    .string()
    .trim()
    .min(10, "Description must be at least 10 characters")
    .max(1000, "Description cannot exceed 1000 characters"),

  status: z.enum(PROJECT_STATUS_VALUES, {
    error: "Please select a project status",
  }),

  priority: z.enum(PROJECT_PRIORITY_VALUES, {
    error: "Please select a project priority",
  }),

  dueDate: z.string().min(1, "Please select a due date"),

  projectManager: z.string().min(1, "Please select a project manager"),

  projectManagerName: z.string().min(1, "Project manager name is required"),

  teamLeaders: z
    .array(z.string())
    .min(1, "Please select at least one team leader"),
});
