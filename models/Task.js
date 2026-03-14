import constants from "../utils/constants.js";

export default class Task {
  constructor(id, description) {
    this.id = id;
    this.description = description;
    this.status = constants.TASK_STATUS.TODO;
    this.createdAt = new Date().toISOString();
    this.updatedAt = new Date().toISOString();
  }

  // Static method to create Task from JSON data
  static fromJSON(data) {
    const task = new Task(data.id, data.description);
    task.status = data.status;
    task.createdAt = data.createdAt;
    task.updatedAt = data.updatedAt;
    return task;
  }

  // Static method to format Task into JSON data
  static toJSON(task) {
    return {
      id: task.id,
      description: task.description,
      status: task.status,
      createdAt: task.createdAt,
      updatedAt: task.updatedAt,
    };
  }

  updateDescripiton(description) {
    this.description = description;
    this.updatedAt = new Date().toISOString();
  }

  updateStatus(newStatus) {
    // Check if new status is not valid
    if (!Object.values(constants.TASK_STATUS).includes(newStatus)) {
      throw new Error("Invalid status");
    }
    this.status = newStatus;
    this.updatedAt = new Date().toISOString();
  }
}
