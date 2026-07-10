/**
 * Placeholder handlers for the spreadsheet feature. Isolated here so that
 * once this is implemented (file picker, parsing, validation, export),
 * it doesn't bloat TaskDetails.tsx — only this hook and
 * ExcelActionsDropdown need to change.
 */
export function useExcelActions() {
  const handleImportExcel = () => {
    // TODO: Open file picker, read Excel file, validate data, import tasks
    console.log("Import Excel");
  };

  const handleDownloadTasks = () => {
    // TODO: Export all project tasks to Excel
    console.log("Download All Tasks");
  };

  const handleDownloadTemplate = () => {
    // TODO: Download blank task template
    console.log("Download Template");
  };

  return { handleImportExcel, handleDownloadTasks, handleDownloadTemplate };
}
