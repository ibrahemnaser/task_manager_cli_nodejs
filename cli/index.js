import constants from "../utils/constants.js";

class CLICommandParser {
  parse(args) {
    // Remove node and script path
    const commandArgs = args.splice(2);

    // validate if there is command
    if (commandArgs.length === 0) {
      // commandHandler.help(); // TODO
      console.log("[ 🚨 TEST]: no args passed");
      process.exit(1);
    }

    const command = commandArgs[0];
    const params = commandArgs.slice(1);

    // Route to appropriate command handler
    switch (command) {
      case constants.COMMANDS.ADD:
        // handle add command
        console.log("[ 🚨 TEST]: add command passed");

        break;
      case constants.COMMANDS.UPDATE:
        // handle update command
        console.log("[ 🚨 TEST]: update command passed");

        break;
      case constants.COMMANDS.DELETE:
        // handle delete command
        console.log("[ 🚨 TEST]: delete command passed");

        break;
      case constants.COMMANDS.LIST:
        // handle list command
        this.handleDisplayList(params);
        break;
      case constants.COMMANDS.MARK_IN_PROGRESS:
        // handle mark in progress command
        console.log("[ 🚨 TEST]: mark in progress command passed");

        break;
      case constants.COMMANDS.MARK_DONE:
        // handle mark done command
        console.log("[ 🚨 TEST]: mark done command passed");

        break;
      case constants.COMMANDS.HELP:
      case constants.COMMANDS.HELP__:
      case constants.COMMANDS.H__:
        // handle mark help command
        // commandHandler.help(); // TODO
        console.log("[ 🚨 TEST]: help command passed");

        break;

      default:
        // commandHandler.help(); // TODO
        console.log("[ 🚨 TEST]: invalid command passed");

        process.exit(1);
        break;
    }
  }

  handleDisplayList(params) {
    if (params.length === 0) {
      // commandHandler.listAll();
      console.log("[ 🚨 TEST]: list all command passed");
    } else {
      const filter = params[0].toLowerCase();
      switch (filter) {
        case constants.TASK_STATUS.TODO:
          // commandHandler.listTodo();
          console.log("[ 🚨 TEST]: list TODO command passed");

          break;
        case constants.TASK_STATUS.IN_PROGRESS:
          // commandHandler.listInProgress();
          console.log("[ 🚨 TEST]: list in progress command passed");

          break;
        case constants.TASK_STATUS.DONE:
          // commandHandler.listDone();
          console.log("[ 🚨 TEST]: list done command passed");

          break;
        default:
          console.log(`Unknown list filter: ${filter}`);
        // commandHandler.help();
      }
    }
  }
}

export default new CLICommandParser(); // Singleton
