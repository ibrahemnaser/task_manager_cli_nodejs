import constants from "../utils/constants.js";
import commandHandler from "./handlers.js";

class CLICommandParser {
  parse(args) {
    // Remove node and script path
    const commandArgs = args.splice(2);

    // validate if there is command
    if (commandArgs.length === 0) {
      console.log(constants.MESSAGES.INVALID_COMMAND);
      commandHandler.help();
      process.exit(1);
    }

    const command = commandArgs[0];
    const params = commandArgs.slice(1);

    // Route to appropriate command handler
    switch (command) {
      case constants.COMMANDS.ADD:
        commandHandler.add(params);
        break;
      case constants.COMMANDS.UPDATE:
        commandHandler.update(params);
        break;
      case constants.COMMANDS.DELETE:
        commandHandler.deleteTask(params);
        break;
      case constants.COMMANDS.LIST:
        this.handleDisplayList(params);
        break;
      case constants.COMMANDS.MARK_IN_PROGRESS:
        commandHandler.markInProgress(params);
        break;
      case constants.COMMANDS.MARK_DONE:
        commandHandler.markDone(params);
        break;
      case constants.COMMANDS.HELP:
      case constants.COMMANDS.HELP__:
      case constants.COMMANDS.H__:
        commandHandler.help();
        break;

      default:
        commandHandler.help();
        process.exit(1);
        break;
    }
  }

  handleDisplayList(params) {
    if (params.length === 0) {
      commandHandler.listAll();
    } else {
      const filter = params[0].toLowerCase();
      switch (filter) {
        case constants.TASK_STATUS.TODO:
          commandHandler.listTodo();
          break;
        case constants.TASK_STATUS.IN_PROGRESS:
          commandHandler.listInProgress();
          break;
        case constants.TASK_STATUS.DONE:
          commandHandler.listDone();
          break;
        default:
          console.log(`\n❌ Unknown list filter: ${filter}`);
          commandHandler.help();
      }
    }
  }
}

export default new CLICommandParser(); // Singleton
