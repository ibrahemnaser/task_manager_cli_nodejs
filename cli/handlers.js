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

  update() {
    console.log("Update a task");
  }

  deleteTask() {
    console.log("Delete a task");
  }

  markInProgress() {
    console.log("Mark a task as in progress");
  }

  markDone() {
    console.log("Mark a task as DONE");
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
  tsk-cli mark-inprogress <id>        Mark task as in-progress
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
