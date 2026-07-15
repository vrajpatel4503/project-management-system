import ExcelJS from "exceljs";
import { saveAs } from "file-saver";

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

export const exportTaskTemplateToExcel = async () => {
  const workbook = new ExcelJS.Workbook();

  workbook.creator = "Project Management System";
  workbook.created = new Date();

  const worksheet = workbook.addWorksheet("Task Template");

  // Title
  worksheet.addRow(["Task Import Template"]);

  const titleRow = worksheet.lastRow!;

  worksheet.mergeCells("A1:H1");

  titleRow.height = 30;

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

  TECHNICAL_POSITION_ORDER.forEach((position) => {
    worksheet.addRow([TECHNICAL_POSITION_LABELS[position]]);

    const sectionRow = worksheet.lastRow!;

    worksheet.mergeCells(`A${sectionRow.number}:H${sectionRow.number}`);

    sectionRow.height = 24;

    sectionRow.font = {
      bold: true,
      size: 14,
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

      cell.border = {
        top: { style: "thin" },
        left: { style: "thin" },
        bottom: { style: "thin" },
        right: { style: "thin" },
      };

      cell.alignment = {
        horizontal: "center",
        vertical: "middle",
      };
    });

    // Empty template rows
    for (let i = 0; i < 10; i++) {
      const row = worksheet.addRow(["", "", "", "", "", "", "", ""]);

      row.height = 20;

      row.eachCell((cell) => {
        cell.border = {
          top: { style: "thin" },
          left: { style: "thin" },
          bottom: { style: "thin" },
          right: { style: "thin" },
        };
      });
    }

    worksheet.addRow([]);
  });

  // Auto width
  worksheet.columns.forEach((column) => {
    let maxLength = 15;

    column.eachCell?.({ includeEmpty: true }, (cell) => {
      const value = cell.value?.toString() ?? "";
      maxLength = Math.max(maxLength, value.length);
    });

    column.width = Math.min(Math.max(maxLength + 5, 20), 50);
  });

  const buffer = await workbook.xlsx.writeBuffer();

  saveAs(new Blob([buffer]), "Task-Import-Template.xlsx");
};
