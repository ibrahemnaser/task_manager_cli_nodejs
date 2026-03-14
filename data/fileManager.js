import fs from "fs";
import Task from "../models/Task.js";
import constants from "../utils/constants.js";

class FileManager {
  // Read tasks from file
  readTasks() {
    try {
      // Check if file exists
      if (!fs.existsSync(constants.TASKS_FILE_PATH)) {
        return [];
      }

      // Read file
      const data = fs.readFileSync(constants.TASKS_FILE_PATH, "utf8");

      // Parse JSON
      const tasksData = JSON.parse(data);

      // Convert to Task objects
      return tasksData.map((taskData) => Task.fromJSON(taskData));
    } catch (error) {
      console.error("Error reading tasks file:", error.message);
      return [];
    }
  }

  // Save tasks to file
  saveTasks(tasks) {
    try {
      // Convert tasks to JSON format (excluding methods)
      const tasksData = tasks.map((task) => Task.toJSON(task));

      // Write to file with pretty formatting
      fs.writeFileSync(
        constants.TASKS_FILE_PATH,
        JSON.stringify(tasksData, null, 2),
        "utf8",
      );

      return true;
    } catch (error) {
      console.error("Error saving tasks file:", error.message);
      return false;
    }
  }
}

export default new FileManager(); // Export as singleton
