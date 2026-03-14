// 1- learn arguments handling using 'process.argv'
/**
 * example:
 * node index.js arg1 arg2 arg3
 * full array:  [ 'node', 'index.js', 'arg1', 'arg2', 'arg3' ]
 * index 0: 'full path to node executable in your system'
 * index 1: 'full path to your script in your system'
 * index ...: 'your arguments []'
 */
const fullProcessArgs = process.argv;
const argumentsArr = fullProcessArgs.splice(2);

// 2- learn process.exit() in case of error
if (argumentsArr.length === 0) {
  console.error("You need to pass at least one argument");
  process.exit(1);
}

// 3- handle passed arguments
// 'tsk-cli add "task one"' => { action: 'add', task: 'task one' }
function handleArgs() {
  const action = argumentsArr[0]?.toLowerCase();
  const taskDetails = argumentsArr.slice(1);
  return { action, taskDetails };
}

const { action, taskDetails } = handleArgs();

switch (action) {
  case "add":
    handleAdd(taskDetails);
    break;
  case "update":
    handleUpdate(taskDetails);
    break;
  case "delete":
    handleDelete(taskDetails);
    break;
  default:
    console.log("unknown action");
    break;
}

function handleAdd(taskDetails) {
  const newTaskDescription = taskDetails[0];
  if (!newTaskDescription) {
    console.error("You need to pass new task description");
    process.exit(1);
  }
  console.log("add task>> ", newTaskDescription);
}

function handleUpdate(taskDetails) {
  const taskId = parseInt(taskDetails[0]);

  if (Number.isNaN(taskId)) {
    console.error("You need to pass task id as number");
    process.exit(1);
  }
  if (!taskId) {
    console.error("You need to pass task id");
    process.exit(1);
  }
  const newTaskDescription = taskDetails[1];

  if (!newTaskDescription) {
    console.error("You need to pass new task description");
    process.exit(1);
  }
  console.log("update task>> ", taskId, newTaskDescription);
}

function handleDelete(taskDetails) {
  const taskId = parseInt(taskDetails[0]);
  if (Number.isNaN(taskId)) {
    console.error("You need to pass task id as number");
    process.exit(1);
  }
  if (!taskId) {
    console.error("You need to pass task id");
    process.exit(1);
  }
  console.log("delete task>> ", taskId);
}
