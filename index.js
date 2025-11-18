import { Command } from 'commander';
import { Task } from './src/models/task.js';

const program = new Command();

program
    .name('string-util')
    .description('CLI to some JavaScript string utilities')
    .version('0.8.0');


//New Task
program.command('NT')
    .description('New Task')
    .argument('<string>', 'Task')
    .option('-p, --Priority-Task', 'Priority Task', false)
    .action((task, options) => {
        const res = createNewTask(task, options.PriorityTask);
    });

//Update Task
program.command('UT')
    .description('Update Task')
    .argument('<string>', 'Task')
    .option('-p, --Priority-Task', 'Priority Task', false)
    .action((task, options) => {
        const res = updateTask(task, options.PriorityTask);
    });

//Delete Task
program.command('DT')
    .description('Delete Task')
    .argument('<string>', 'Task')
    .option('-p, --Priority-Task', 'Priority Task', false)
    .action((task, options) => {
        const res = deleteTask(task, options.PriorityTask);
    });


//List Task
program.command('LT')
    .description('List Task')
    .action((task, options) => {
        const res = getTaskList();
    });


program.parse();