import Task from "../models/Task.js";
import constants from "../utils/constants.js";
import generateNextId from "../utils/generateNewTaskId.js";
import fileManager from "../data/fileManager.js";

class TaskService {
  constructor() {
    this.tasks = fileManager.readTasks(); //TODO populated from file
  }

  addTask(description) {
    if (!description?.trim()) {
      return {
        success: false,
        message: constants.MESSAGES.DESCRIPTION_REQUIRED,
      };
    }

    // Generate new ID
    const newId = generateNextId(this.tasks);
    const newTask = new Task(newId, description?.trim());
    // Add to tasks array
    this.tasks.push(newTask);

    // Save to file
    return this.saveToFile(newTask, constants.MESSAGES.TASK_ADDED);
  }

  updateTaskDescription(id, newDescription) {
    // Check if task exists
    const task = this.tasks.find((t) => t.id === id);
    if (!task) {
      return { success: false, message: `${constants.MESSAGES.TASK_NOT_FOUND} ${id}` };
    }

    if (!newDescription || newDescription.trim() === "") {
      return { success: false, message: constants.MESSAGES.DESCRIPTION_REQUIRED };
    }

    task.updateDescripiton(newDescription);
    return this.saveToFile(task, constants.MESSAGES.TASK_UPDATED);
  }

  // mark status
  markTask(id, status) {
    // Check if task exists
    const task = this.tasks.find((t) => t.id === id);
    if (!task) {
      return { success: false, message: `${constants.MESSAGES.TASK_NOT_FOUND} ${id}` };
    }

    task.updateStatus(status);
    return this.saveToFile(task, constants.MESSAGES.TASK_UPDATED);
  }

  // List tasks with optional filter
  listTasks(filter = null) {
    let filteredTasks = this.tasks;

    // Apply filter if provided
    if (filter) {
      filteredTasks = this.tasks.filter((t) => t.status === filter);
    }

    return filteredTasks;
  }

  // helper
  saveToFile(task, message) {
    if (fileManager.saveTasks(this.tasks)) {
      return {
        success: true,
        message: message,
        task: task,
      };
    } else {
      return { success: false, message: "Failed to save task" };
    }
  }
}

// export only one instance [Singleton]
export default new TaskService();
