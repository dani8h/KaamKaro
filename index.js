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
        const myTask = new Task(task, options.PriorityTask);
    });

//Update Task


//Delete Task


//List Task


program.parse();