# Task Module Structure

---

# 1. app/(protected)/tasks/page.tsx

## Purpose

- Creates the `/tasks` route.
- Entry point of the Tasks module.

---

# 2. components/tasks/TaskView.tsx

## Purpose

- Acts as the main container of the Tasks page.
- Provides layout and spacing.

---

# 3. components/tasks/TaskHeader.tsx

## Purpose

Handles the main logic of the Filter Task.

## Imports

- `ProjectTaskList`
- `InputField`
- `SelectField`
- `useDebounce`
- `useAuthStore`
- `subscribeProjects`

## Responsibilities

- Fetches projects from Firestore.
- Stores projects in state.
- Handles project search.
- Handles status filtering.
- Filters project data.
- Passes filtered projects to `ProjectTaskList`.

## Exports

- `ProjectTaskList`

---

# 4. components/tasks/ProjectTaskList.tsx

## Purpose

Displays all projects in a table.

## Imports

- `formatLabel`

## Responsibilities

- Receives project data.
- Displays project information.
- Calculates total members.
- Navigates to project details.

# 5. components/tasks/TaskDetailsHeader.tsx

## Purpose

Displays the header section of the Task Details page, including the task title, total task count, and task management actions.

## Imports

- `Plus` (lucide-react)
- `Button`
- `ExcelActionsDropdown`

## Props

- `taskCount` - Total number of tasks in the current project.
- `canManageTasks` - Determines whether task management actions should be displayed.
- `onImport` - Opens the import tasks functionality.
- `onDownloadExcel` - Downloads all project tasks as an Excel file.
- `onDownloadTemplate` - Downloads the Excel template for bulk task import.
- `onAddTask` - Opens the Create Task modal.

## Responsibilities

- Displays the page title (`Tasks`).
- Displays the total number of tasks in the current project.
- Conditionally renders task management actions based on user permissions.
- Renders the `ExcelActionsDropdown` component for:
  - Import Tasks
  - Download Tasks
  - Download Excel Template
- Renders the **New Task** button.
- Calls the appropriate callback function when a user performs an action.

## Conditional Rendering

- Shows **ExcelActionsDropdown** only when `canManageTasks` is `true`.
- Shows **New Task** button only when `canManageTasks` is `true`.

## Child Components

- `ExcelActionsDropdown`
- `Button`

# 6. components/tasks/TaskFilterBar.tsx

## Purpose

Provides filtering and view controls for the Task Details page, allowing users to search tasks, filter them by technical position, priority, and status, and switch between Table and Kanban views.

## Imports

- `InputField`
- `SelectField`
- `TECHNICALPOSITION_FILTER_OPTIONS`
- `TASK_PRIORITY_FILTER_OPTIONS`
- `TASK_STATUS_FILTER_OPTIONS`
- `TechnicalPositionFilter`
- `TaskPriorityFilter`
- `TaskStatusFilter`

## Props

- `search` - Current search input value.
- `technicalPosition` - Selected technical position filter.
- `priority` - Selected priority filter.
- `status` - Selected status filter.
- `view` - Current task view (`table` or `kanban`).
- `onSearchChange` - Updates the search query.
- `onTechnicalPositionChange` - Updates the technical position filter.
- `onPriorityChange` - Updates the priority filter.
- `onStatusChange` - Updates the status filter.
- `onViewChange` - Switches between Table and Kanban views.

## Responsibilities

- Displays a search field for finding tasks by title.
- Displays a Technical Position filter.
- Displays a Priority filter.
- Displays a Status filter.
- Uses predefined filter options from constants.
- Calls the appropriate callback when a filter value changes.
- Provides a toggle to switch between **Table** and **Kanban** views.
- Highlights the currently selected view.

## Child Components

- `InputField`
- `SelectField`

## Exports

- `TaskFilterBar`

# 7. components/tasks/TaskDetails.tsx

## Purpose

Acts as the main container for the Task Details page. It coordinates task data, permissions, filtering, view switching, Excel actions, task operations, and modal management.

## Imports

### Hooks

- `useState`
- `useMemo`
- `useAuthStore`
- `useTaskPermissions`
- `useTaskData`
- `useTaskFilters`
- `useTaskModals`
- `useTaskActions`
- `useExcelActions`

### Utilities

- `getVisibleTasks`
- `exportTasksToExcel`
- `exportTaskTemplateToExcel`

### Firebase Services

- `getTasksByProject`

### Types & Constants

- `TaskDetailsProps`
- `TaskStatus`

### Components

- `TaskDetailsHeader`
- `TaskFilterBar`
- `TaskTable`
- `KanbanBoard`
- `TaskModalsManager`

## Props

- `project` - The current project whose tasks are being displayed and managed.

## State

- `view` - Stores the selected task view (`table` or `kanban`).

## Responsibilities

### Authentication & Permissions

- Retrieves the authenticated user from `useAuthStore`.
- Retrieves authentication loading state.
- Determines task permissions using `useTaskPermissions`.
- Controls whether the user can:
  - View all tasks
  - Manage tasks
  - Delete tasks

### Task Data Management

- Fetches project tasks using `useTaskData`.
- Stores task data in local state.
- Updates task data after edits, deletions, or status changes.

### Task Visibility

- Filters tasks using `getVisibleTasks`.
- Ensures users only see tasks they are permitted to access.

### Task Filtering

- Applies search filtering.
- Applies Technical Position filtering.
- Applies Priority filtering.
- Applies Status filtering.
- Provides the filtered task list for display.

### Modal Management

- Opens the Add Task modal.
- Opens the Edit Task modal.
- Opens the Delete Task confirmation modal.
- Opens the Task Details modal.
- Closes active modals.

### Task Actions

- Changes task status.
- Deletes tasks.
- Tracks delete loading state.

### Excel Operations

- Imports tasks from an Excel file.
- Downloads all project tasks as an Excel file.
- Downloads the Excel template for bulk task import.

### View Management

- Switches between:
  - Table View
  - Kanban View

### Rendering

- Displays the `TaskDetailsHeader`.
- Displays the `TaskFilterBar`.
- Displays either:
  - `TaskTable`, or
  - `KanbanBoard`
- Displays the `TaskModalsManager`.

## Child Components

- `TaskDetailsHeader`
- `TaskFilterBar`
- `TaskTable`
- `KanbanBoard`
- `TaskModalsManager`

## Exports

- `TaskDetails`

# 8. components/tasks/TaskTable.tsx

## Purpose

Displays project tasks in a table format with task information, status management, and task actions such as viewing, editing, and deleting.

## Imports

- `Pencil`
- `Trash2`
- `format`
- `Button`
- `SelectField`
- `TABLE_HEADERS`
- `TASK_STATUS`
- `TaskStatus`
- `priorityStyle`
- `capitalize`
- `formatLabel`
- `TaskTableProps`

## Props

- `tasks` - List of tasks to display.
- `currentUser` - Currently authenticated user.
- `onEdit` - Opens the Edit Task modal.
- `onDelete` - Opens the Delete Task confirmation modal.
- `onView` - Opens the Task Details modal.
- `onStatusChange` - Updates the task status.
- `canDeleteTask` - Determines whether the delete action is available.
- `canManageTasks` - Determines whether edit actions are available.

## Responsibilities

- Displays a message when no tasks are available.
- Renders a responsive table containing project tasks.
- Displays task information including:
  - Task Title
  - Assigned By
  - Assigned To
  - Technical Position
  - Priority
  - Status
  - Due Date
- Formats the due date using `date-fns`.
- Formats technical position and priority labels for better readability.
- Applies color styling based on task priority.
- Allows the assigned user to update the task status.
- Prevents unauthorized users from changing task status.
- Opens the Task Details modal when a table row is clicked.
- Opens the Edit Task modal when the edit button is clicked.
- Opens the Delete confirmation modal when the delete button is clicked.
- Prevents action button clicks from triggering the row click event.
- Conditionally displays Edit and Delete actions based on user permissions.

## Child Components

- `Button`
- `SelectField`

## Exports

- `TaskTable`

# 9. components/tasks/TaskModalsManager.tsx

## Purpose

Manages all task-related modals from a single component and renders the appropriate modal based on the current modal state.

## Imports

- `Task`
- `TaskDetailsProps`
- `TaskModalType`
- `AddNewTaskModal`
- `EditTaskModal`
- `TaskDetailsModal`
- `DeleteConfirmationModal`

## Props

- `modal` - Indicates which modal should be displayed.
- `selectedTask` - Currently selected task for viewing, editing, or deleting.
- `project` - Current project associated with the task.
- `isDeleting` - Indicates whether a delete operation is in progress.
- `onClose` - Closes the currently active modal.
- `onConfirmDelete` - Confirms and executes task deletion.

## Responsibilities

- Renders the **Add New Task** modal.
- Renders the **Edit Task** modal.
- Renders the **Task Details** modal.
- Renders the **Delete Confirmation** modal.
- Displays only the modal matching the current `modal` state.
- Passes the selected task and project data to the required modals.
- Prevents the Delete Confirmation modal from closing while a delete operation is in progress.
- Calls the appropriate callback when a modal is closed or a task deletion is confirmed.

## Child Components

- `AddNewTaskModal`
- `EditTaskModal`
- `TaskDetailsModal`
- `DeleteConfirmationModal`

## Exports

- `TaskModalsManager`

# 10. components/tasks/AddNewTaskModal.tsx

## Purpose

Provides a modal for creating a new task within a project. It handles task creation, form validation, employee assignment, and updates the project's task count after successfully adding a task.

## Imports

### Components

- `InputField`
- `SelectField`
- `Button`

### Icons

- `Loader2`
- `X`

### Hooks

- `useTaskForm`
- `useAuthStore`
- `useState`
- `useEffect`
- `useMemo`

### Firebase Services

- `addTask`
- `subscribeEmployees`
- `updateProjectTaskCounts`

### Validation

- `taskFormSchema`

### Utilities

- `toast`

### Types & Constants

- `Employee`
- `TechnicalPositionType`
- `AddNewTaskModalProps`
- `TASK_PRIORITY`
- `TASK_STATUS`
- `TaskPriority`
- `TaskStatus`

## Props

- `open` - Controls whether the modal is visible.
- `onClose` - Closes the modal.
- `project` - Current project where the task will be created.

## State

- `employees` - Stores all employees fetched from Firestore.

## Responsibilities

### Form Management

- Initializes and manages the task form using `useTaskForm`.
- Automatically fills:
  - Project ID
  - Project Name
  - Assigned By ID
  - Assigned By Name
- Resets the form after successful task creation or cancellation.

### Employee Management

- Fetches employees in real time using `subscribeEmployees`.
- Filters available employees based on the selected technical position.
- Generates assignee options for the **Assigned To** dropdown.

### Validation

- Validates the form using `taskFormSchema`.
- Displays validation errors using toast notifications.
- Prevents submission when required fields are missing.

### Task Creation

- Creates a new task using `addTask`.
- Passes the current user as the task creator.
- Updates the project's task statistics using `updateProjectTaskCounts`.
- Displays success and error notifications.
- Manages loading state during task creation.

### Assignment Logic

- Filters eligible assignees based on the selected technical position.
- Updates:
  - Assigned To ID
  - Assigned To Name
- Ensures users can only assign tasks to valid project members.

### User Interface

- Displays the project name.
- Collects task details:
  - Task Title
  - Description
- Displays assignment fields:
  - Technical Position
  - Assigned By
  - Assigned To
- Displays scheduling fields:
  - Priority
  - Status
  - Start Date
  - Due Date
- Provides **Cancel** and **Add Task** actions.
- Shows a loading spinner while the task is being created.

## Child Components

- `InputField`
- `SelectField`
- `Button`

## Exports

- `AddNewTaskModal`

# 11. components/tasks/EditTaskModal.tsx

## Purpose

Provides a modal for editing an existing task. It allows users to update task details, assignment, priority, schedule, and status based on their permissions.

## Imports

### Components

- `InputField`
- `SelectField`

### Icons

- `Loader2`
- `X`

### Hooks

- `useTaskForm`
- `useTaskPermissions`
- `useAuthStore`
- `useState`
- `useEffect`
- `useMemo`

### Firebase Services

- `updateTask`
- `subscribeEmployees`

### Utilities

- `toast`

### Types & Constants

- `Employee`
- `TechnicalPositionType`
- `EditTaskModalProps`
- `TECHNICALPOSITION_SELECT_OPTIONS`
- `TASK_PRIORITY`
- `TASK_STATUS`
- `TaskPriority`
- `TaskStatus`

## Props

- `open` - Controls whether the modal is visible.
- `onClose` - Closes the modal.
- `project` - Current project associated with the task.
- `task` - Task being edited.

## State

- `employees` - Stores employees fetched from Firestore.

## Responsibilities

### Form Management

- Initializes the form with the selected task's data.
- Populates fields including:
  - Task Title
  - Description
  - Project Information
  - Assignment Details
  - Priority
  - Status
  - Start Date
  - Due Date
- Resets the form when the modal is closed or after a successful update.

### Employee Management

- Retrieves employees using `subscribeEmployees`.
- Filters project members based on the selected technical position.
- Generates assignee options for the **Assigned To** dropdown.

### Permission Handling

- Uses `useTaskPermissions` to determine whether the current user can edit the task status.
- Disables the **Status** field for users without permission.

### Task Update

- Updates the task using `updateTask`.
- Displays a success notification after updating.
- Displays an error notification if the update fails.
- Manages loading state while saving changes.

### Assignment Logic

- Filters eligible assignees according to the selected technical position.
- Updates:
  - Assigned To ID
  - Assigned To Name
- Ensures only valid project members can be assigned.

### User Interface

- Displays the project name.
- Allows editing of:
  - Task Title
  - Description
  - Technical Position
  - Assigned To
  - Priority
  - Status
  - Start Date
  - Due Date
- Displays the task creator (**Assigned By**) as a read-only field.
- Provides **Cancel** and **Save Changes** actions.
- Shows a loading spinner while the task is being updated.

## Child Components

- `InputField`
- `SelectField`

## Exports

- `EditTaskModal`

# 12. components/ui/DeleteConfirmationModal.tsx

## Purpose

Displays a reusable confirmation modal for delete operations. It asks users to confirm before permanently deleting an item and provides loading feedback while the delete operation is in progress.

## Imports

### Icons

- `AlertTriangle`
- `Loader2`

## Props

- `isOpen` - Controls whether the modal is visible.
- `title` - Title displayed in the modal.
- `message` - Confirmation message shown to the user.
- `confirmText` - Label for the confirm button.
- `cancelText` - Label for the cancel button.
- `loading` - Indicates whether the delete operation is in progress.
- `onConfirm` - Executes the delete action.
- `onCancel` - Closes the modal without deleting.

## Responsibilities

- Displays a delete confirmation dialog.
- Shows a warning icon to indicate a destructive action.
- Displays a customizable title and confirmation message.
- Renders **Cancel** and **Delete** action buttons.
- Calls the confirm callback when the user confirms deletion.
- Calls the cancel callback when the user cancels the operation.
- Disables both buttons while the delete request is in progress.
- Displays a loading spinner during the delete operation.
- Prevents rendering when the modal is closed.

## Exports

- `DeleteConfirmationModal`

# 13. components/tasks/TaskDetailsModal.tsx

## Purpose

Displays a modal containing complete task information and activity history. It allows users to view detailed task information without editing the task.

## Imports

### Components

- `TaskOverview`
- `TaskActivity`

### Icons

- `Clock3`
- `X`

### Types

- `Task`

## Props

- `open` - Controls whether the modal is visible.
- `task` - The selected task to display.
- `onClose` - Closes the modal.

## Responsibilities

- Displays the task details modal.
- Shows the modal only when a valid task is selected.
- Displays the task information section using `TaskOverview`.
- Displays the activity history section using `TaskActivity`.
- Provides a close button to dismiss the modal.
- Prevents rendering when the modal is closed or no task is selected.

## Child Components

- `TaskOverview`
- `TaskActivity`

## Exports

- `TaskDetailsModal`

# 14. components/tasks/TaskOverview.tsx

## Purpose

Displays a summarized overview of the selected task, including assignment details, priority, status, technical position, and due date.

## Imports

- `Task`
- `formatLabel`
- `priorityStyle`
- `statusStyle`

## Props

- `task` - The task whose information is displayed.

## Responsibilities

- Displays the task's current status.
- Displays the task's priority.
- Displays the assigned employee.
- Displays the task creator (Assigned By).
- Displays the technical position assigned to the task.
- Displays the task due date.
- Formats labels into user-friendly text.
- Applies color-coded badges for task status.
- Applies color-coded badges for task priority.
- Displays fallback values when information is unavailable.

## Exports

- `TaskOverview`

# 15. components/tasks/TaskActivity.tsx

## Purpose

Displays the activity history of a task, showing all changes made to the task in chronological order.

## Imports

### Icons

- `Clock3`

### Types

- `TaskHistory`

### Utilities

- `getTaskHistoryMessage`

## Props

- `history` - List of task history records.

## Responsibilities

- Displays the task activity history.
- Shows a placeholder message when no activity exists.
- Sorts activity records by the most recent update.
- Displays:
  - User who made the change.
  - Description of the change.
  - Date and time of the change.
- Formats timestamps into a readable date and time.
- Generates readable activity messages using `getTaskHistoryMessage`.

## Exports

- `TaskActivity`

# 16. components/tasks/ProjectTaskList.tsx

## Purpose

Displays a list of projects in a table format and allows users to navigate to the task details page of a selected project.

## Imports

### Components

- `Button`

### Icons

- `Eye`

### Hooks

- `useRouter`

### Types

- `ProjectTaskListProps`

### Utilities

- `formatLabel`

## Props

- `projects` - List of projects to display.

## Responsibilities

- Displays all projects in a responsive table.
- Shows project information including:
  - Project Name
  - Project Manager
  - Priority
  - Total Members
  - Total Tasks
  - In Progress Tasks
  - Completed Tasks
- Calculates the total number of project members.
- Formats the project priority for better readability.
- Navigates to the project's task details page when a table row is clicked.
- Provides a **View** button for direct navigation to the task details page.
- Prevents the View button click from triggering the row click event.

## Child Components

- `Button`

## Exports

- `ProjectTaskList`
