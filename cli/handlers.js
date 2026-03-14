import formatters from "../utils/formatters.js";
import taskService from "../services/taskService.js";
import constants from "../utils/constants.js";

class CommandHandler {
  // handle add new task
  add(args) {
    const description = args.join(" "); // Join all remaining args as description

    const result = taskService.addTask(description);

    if (result.success) {
      console.log(result.message);
      console.log(formatters.formatTask(result.task));
    } else {
      console.log(result.message);
    }
  }

  update(args) {
    if (args.length < 2) {
      console.log("❌ Usage: tsk-cli update <id> <description>");
      return;
    }

    const id = parseInt(args[0]);
    // validate id
    if (isNaN(id)) {
      console.log(constants.MESSAGES.INVALID_ID);
      return;
    }

    const newDescription = args.slice(1).join(" ");
    const result = taskService.updateTaskDescription(id, newDescription);

    if (result.success) {
      console.log(result.message);
      console.log(formatters.formatTask(result.task));
    } else {
      console.log(result.message);
    }
  }

  deleteTask(args) {
    if (args.length < 1) {
      console.log("❌ Usage: tsk-cli delete <id>");
      return;
    }

    const id = parseInt(args[0]);
    if (isNaN(id)) {
      console.log(constants.MESSAGES.INVALID_ID);
      return;
    }

    const result = taskService.deleteTask(id);
    console.log(result.message);
  }

  markInProgress(args) {
    this.mark(args, constants.TASK_STATUS.IN_PROGRESS);
  }

  markDone(args) {
    this.mark(args, constants.TASK_STATUS.DONE);
  }

  mark(args, status) {
    if (args.length < 1) {
      console.log(`❌ Usage: tsk-cli mark-${status} <id>`);
      return;
    }

    const id = parseInt(args[0]);
    // validate id
    if (isNaN(id)) {
      console.log(constants.MESSAGES.INVALID_ID);
      return;
    }

    const result = taskService.markTask(id, status);

    if (result.success) {
      console.log(result.message);
      console.log(formatters.formatTask(result.task));
    } else {
      console.log(result.message);
    }
  }

  // Handle list commands
  listAll() {
    const tasks = taskService.listTasks();
    console.log("\n📋 All Tasks:");
    console.log(formatters.formatTaskList(tasks));
  }
  listTodo() {
    const tasks = taskService.listTasks(constants.TASK_STATUS.TODO);
    console.log("\n📝 Todo Tasks:");
    console.log(formatters.formatTaskList(tasks));
  }
  listInProgress() {
    const tasks = taskService.listTasks(constants.TASK_STATUS.IN_PROGRESS);
    console.log("\n🔄 In-Progress Tasks:");
    console.log(formatters.formatTaskList(tasks));
  }
  listDone() {
    const tasks = taskService.listTasks(constants.TASK_STATUS.DONE);
    console.log("\n✅ Completed Tasks:");
    console.log(formatters.formatTaskList(tasks));
  }

  help() {
    console.log(`
📚 Task Manager CLI - Available Commands:

  tsk-cli add <description>           Add a new task
  tsk-cli update <id> <description>   Update task description
  tsk-cli delete <id>                 Delete a task
  tsk-cli mark-in-progress <id>        Mark task as in-progress
  tsk-cli mark-done <id>              Mark task as done
  tsk-cli list                        List all tasks
  tsk-cli list todo                   List todo tasks
  tsk-cli list in-progress            List in-progress tasks
  tsk-cli list done                   List completed tasks
  tsk-cli help                        Show this help message

Examples:
  tsk-cli add "Buy groceries"
  tsk-cli update 1 "Buy organic groceries"
  tsk-cli mark-done 1
        `);
  }
}

export default new CommandHandler(); // Singleton
