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
    if (fileManager.saveTasks(this.tasks)) {
      return {
        success: true,
        message: constants.MESSAGES.TASK_ADDED,
        task: newTask,
      };
    } else {
      return { success: false, message: "Failed to save task" };
    }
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
}

// export only one instance [Singleton]
export default new TaskService();
