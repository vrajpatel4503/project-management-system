"use client";

import { useState } from "react";
import { ChevronDown, Download, FileSpreadsheet, Upload } from "lucide-react";

import Button from "../../ui/button";

import MenuItem from "./MenuItem";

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

  const closeMenu = () => setIsOpen(false);

  return (
    <div className="relative">
      <Button
        variant="primary"
        leftIcon={<Upload className="h-4 w-4" />}
        rightIcon={<ChevronDown className="h-4 w-4" />}
        onClick={() => setIsOpen((prev) => !prev)}
      >
        Import / Export Excel
      </Button>

      {isOpen && (
        <div className="absolute right-0 z-50 mt-2 w-60 rounded-lg border bg-white shadow-lg">
          {/* Import */}
          <MenuItem
            icon={<Upload className="h-4 w-4" />}
            label="Import Excel"
            onClick={() => {
              onImport();
              closeMenu();
            }}
          />

          {/* Download */}
          <MenuItem
            icon={<Download className="h-4 w-4" />}
            label="Download Excel"
            onClick={() => {
              onDownloadTasks();
              closeMenu();
            }}
          />

          {/* Template */}
          <MenuItem
            icon={<FileSpreadsheet className="h-4 w-4" />}
            label="Download Template"
            onClick={() => {
              onDownloadTemplate();
              closeMenu();
            }}
          />
        </div>
      )}
    </div>
  );
}
