import { z } from "zod";

import {
  TASK_PRIORITY_VALUES,
  TASK_STATUS_VALUES,
} from "@/constants/task.constants";

import { TECHNICAL_POSITION_VALUES } from "@/constants/employee.constants";

export const taskFormSchema = z
  .object({
    title: z
      .string()
      .trim()
      .min(3, "Task title must be at least 3 characters")
      .max(100, "Task title cannot exceed 100 characters"),

    description: z
      .string()
      .trim()
      .min(10, "Description must be at least 10 characters")
      .max(1000, "Description cannot exceed 1000 characters"),

    projectId: z.string().min(1, "Please select a project"),

    projectName: z.string().min(1, "Project name is required"),

    assignedTo: z.string().min(1, "Please assign the task"),

    assignedToName: z.string().min(1, "Assigned user name is required"),

    assignedBy: z.string().min(1, "Assigned by is required"),

    assignedByName: z.string().min(1, "Assigned by name is required"),

    technicalPosition: z.enum(TECHNICAL_POSITION_VALUES, {
      error: "Please select a technical position",
    }),

    priority: z.enum(TASK_PRIORITY_VALUES, {
      error: "Please select a priority",
    }),

    status: z.enum(TASK_STATUS_VALUES, {
      error: "Please select a status",
    }),

    startDate: z.string().min(1, "Please select a start date"),

    dueDate: z.string().min(1, "Please select a due date"),
  })
  .refine((data) => new Date(data.dueDate) >= new Date(data.startDate), {
    message: "Due date must be after the start date",
    path: ["dueDate"],
  });
