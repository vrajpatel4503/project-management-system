import ExcelJS from "exceljs";
import { saveAs } from "file-saver";

import { Task } from "@/types/task.types";

const TECHNICAL_POSITION_ORDER = [
  "frontend_developer",
  "backend_developer",
  "mobile_developer",
  "qa",
  "designer",
] as const;

const TECHNICAL_POSITION_LABELS = {
  frontend_developer: "Frontend Developer Tasks",
  backend_developer: "Backend Developer Tasks",
  mobile_developer: "Mobile Developer Tasks",
  qa: "QA Tasks",
  designer: "Designer Tasks",
};

export const exportTasksToExcel = async (
  tasks: Task[],
  projectName: string,
) => {
  const workbook = new ExcelJS.Workbook();

  workbook.creator = "Project Management System";
  workbook.created = new Date();

  const worksheet = workbook.addWorksheet("Tasks");

  // ==========================
  // Project Title
  // ==========================

  worksheet.addRow([`${projectName} - Tasks`]);

  const titleRow = worksheet.lastRow!;

  worksheet.mergeCells(`A1:H1`);

  titleRow.height = 40;

  titleRow.font = {
    bold: true,
    size: 18,
    color: {
      argb: "FFFFFFFF",
    },
  };

  titleRow.alignment = {
    horizontal: "center",
    vertical: "middle",
  };

  titleRow.fill = {
    type: "pattern",
    pattern: "solid",
    fgColor: {
      argb: "2563EB",
    },
  };

  worksheet.addRow([]);

  // ==========================
  // Sections
  // ==========================

  TECHNICAL_POSITION_ORDER.forEach((position) => {
    const positionTasks = tasks.filter(
      (task) => task.technicalPosition === position,
    );

    if (positionTasks.length === 0) return;

    // Section Heading

    worksheet.addRow([TECHNICAL_POSITION_LABELS[position]]);

    const sectionRow = worksheet.lastRow!;

    worksheet.mergeCells(`A${sectionRow.number}:H${sectionRow.number}`);

    sectionRow.height = 40;

    sectionRow.font = {
      bold: true,
      size: 16,
      color: {
        argb: "FFFFFFFF",
      },
    };

    sectionRow.fill = {
      type: "pattern",
      pattern: "solid",
      fgColor: {
        argb: "1D4ED8",
      },
    };

    // Table Header

    worksheet.addRow([
      "Task Title",
      "Description",
      "Assigned To",
      "Assigned By",
      "Priority",
      "Status",
      "Start Date",
      "Due Date",
    ]);

    const headerRow = worksheet.lastRow!;

    headerRow.height = 22;

    headerRow.eachCell((cell) => {
      cell.font = {
        bold: true,
        color: {
          argb: "FFFFFFFF",
        },
      };

      cell.fill = {
        type: "pattern",
        pattern: "solid",
        fgColor: {
          argb: "3B82F6",
        },
      };

      cell.alignment = {
        horizontal: "center",
        vertical: "middle",
      };

      cell.border = {
        top: {
          style: "thin",
        },
        left: {
          style: "thin",
        },
        bottom: {
          style: "thin",
        },
        right: {
          style: "thin",
        },
      };
    });

    // Tasks

    positionTasks.forEach((task) => {
      const row = worksheet.addRow([
        task.title,
        task.description,
        task.assignedToName,
        task.assignedByName,
        task.priority,
        task.status,
        task.startDate,
        task.dueDate,
      ]);

      row.height = 50;

      row.eachCell((cell) => {
        cell.alignment = {
          vertical: "middle",
          horizontal: "left",
          wrapText: true,
        };

        cell.border = {
          top: {
            style: "thin",
          },
          left: {
            style: "thin",
          },
          bottom: {
            style: "thin",
          },
          right: {
            style: "thin",
          },
        };
      });
    });

    worksheet.addRow([]);
  });

  // ==========================
  // Auto Width
  // ==========================

  worksheet.columns.forEach((column) => {
    let maxLength = 15;

    column.eachCell?.({ includeEmpty: true }, (cell) => {
      const value = cell.value?.toString() ?? "";

      if (value.length > maxLength) {
        maxLength = value.length;
      }
    });

    column.width = Math.min(Math.max(maxLength + 5, 20), 50);
  });

  // ==========================
  // Freeze Title + Header
  // ==========================

  worksheet.views = [
    {
      state: "frozen",
      ySplit: 2,
    },
  ];

  const buffer = await workbook.xlsx.writeBuffer();

  saveAs(new Blob([buffer]), `${projectName}-Tasks.xlsx`);
};
