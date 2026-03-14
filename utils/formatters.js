import constants from "../utils/constants.js";

class Formatters {
  // Format a single task for display
  formatTask(task) {
    const statusEmoji = {
      [constants.TASK_STATUS.TODO]: "📝",
      [constants.TASK_STATUS.IN_PROGRESS]: "🔄",
      [constants.TASK_STATUS.DONE]: "✅",
    };

    const emoji = statusEmoji[task.status] || "📌";

    return `${emoji} [${task.id}] ${task.description} (${task.status})`;
  }

  // Format multiple tasks for display
  formatTaskList(tasks) {
    if (tasks.length === 0) {
      return constants.MESSAGES.NO_TASKS_FOUND;
    }

    return tasks.map((task) => this.formatTask(task)).join("\n");
  }

  // Format task details
  formatTaskDetails(task) {
    return `
📋 Task Details:
   ID: ${task.id}
   Description: ${task.description}
   Status: ${task.status}
   Created: ${new Date(task.createdAt).toLocaleString()}
   Updated: ${new Date(task.updatedAt).toLocaleString()}
        `;
  }
}

export default new Formatters();
