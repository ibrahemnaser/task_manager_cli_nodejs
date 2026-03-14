import Task from "../models/Task.js";
import constants from "../utils/constants.js";
import generateNextId from "../utils/generateNewTaskId.js";

class TaskService {
  constructor() {
    this.tasks = []; //TODO populated from file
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
    const task = new Task(newId, description?.trim());
    return {
      success: true,
      message: constants.MESSAGES.TASK_ADDED,
      task,
    };
  }
}

// export only one instance [Singleton]
export default new TaskService();
