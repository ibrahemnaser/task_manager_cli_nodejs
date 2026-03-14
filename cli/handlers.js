import formatters from "../utils/formatters.js";
import taskService from "../services/taskService.js";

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

  listAll() {
    console.log("List all tasks");
  }
  listTodo() {
    console.log("List tasks with status todo");
  }
  listInProgress() {
    console.log("List tasks with status in-progress");
  }
  listDone() {
    console.log("List tasks with status done");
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
