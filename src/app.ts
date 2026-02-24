import { Command } from 'commander';


const program = new Command();
program
    .version('0.0.1')
    .description('Personal CLI based task manager');


console.log('Initialising KaamKaro');
while(true){
    program.parse(process.argv);
}