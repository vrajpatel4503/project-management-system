"use client";

import { useState } from "react";
import { ChevronDown, Download, FileSpreadsheet, Upload } from "lucide-react";

import Button from "../ui/button";

interface ExcelActionsDropdownProps {
  onImport: () => void;
  onDownloadTasks: () => void;
  onDownloadTemplate: () => void;
}

export default function ExcelActionsDropdown({
  onImport,
  onDownloadTasks,
  onDownloadTemplate,
}: ExcelActionsDropdownProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative">
      <Button
        variant="primary"
        leftIcon={<Upload className="h-4 w-4" />}
        rightIcon={<ChevronDown className="h-4 w-4" />}
        onClick={() => setIsOpen(!isOpen)}
      >
        Import / Export Excel
      </Button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-56 rounded-lg border bg-white shadow-lg">
          <button
            onClick={() => {
              onImport();
              setIsOpen(false);
            }}
            className="flex w-full items-center gap-2 px-4 py-3 text-left hover:bg-gray-100"
          >
            <Upload className="h-4 w-4" />
            Import Excel
          </button>

          <button
            onClick={() => {
              onDownloadTasks();
              setIsOpen(false);
            }}
            className="flex w-full items-center gap-2 px-4 py-3 text-left hover:bg-gray-100"
          >
            <Download className="h-4 w-4" />
            Download All Tasks
          </button>

          <button
            onClick={() => {
              onDownloadTemplate();
              setIsOpen(false);
            }}
            className="flex w-full items-center gap-2 px-4 py-3 text-left hover:bg-gray-100"
          >
            <FileSpreadsheet className="h-4 w-4" />
            Download Template
          </button>
        </div>
      )}
    </div>
  );
}
