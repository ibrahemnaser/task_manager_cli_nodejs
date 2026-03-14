// Central place for all configuration constants
const constants = {
  // File paths
  TASKS_FILE_PATH: "./tasks.json",

  // Task statuses
  TASK_STATUS: {
    TODO: "todo",
    IN_PROGRESS: "in-progress",
    DONE: "done",
  },

  // Exit codes
  EXIT_CODES: {
    SUCCESS: 0,
    ERROR: 1,
  },

  // Messages
  MESSAGES: {
    TASK_ADDED: "✅ Task added successfully!",
    TASK_UPDATED: "✅ Task updated successfully!",
    TASK_DELETED: "✅ Task deleted successfully!",
    TASK_MARKED: "✅ Task status updated!",
    NO_TASKS_FOUND: "📭 No tasks found.",
    INVALID_COMMAND: "❌ Invalid command. Use: tsk-cli <command> [arguments]",
    INVALID_ID: "❌ Invalid task ID. Please provide a number.",
    TASK_NOT_FOUND: "❌ Task not found with ID:",
    DESCRIPTION_REQUIRED: "❌ Description is required.",
  },

  // Commands
  COMMANDS: {
    ADD: "add",
    UPDATE: "update",
    DELETE: "delete",
    MARK_IN_PROGRESS: "mark-in-progress",
    MARK_DONE: "mark-done",
    LIST: "list",
    // Shortcuts
    HELP: "help",
    HELP__: "--help",
    H__: "-h",
  },
};

export default constants;
