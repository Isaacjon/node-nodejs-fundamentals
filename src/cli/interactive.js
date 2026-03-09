import * as readline from 'readline';
import { runProgress } from './progress.js';

const interactive = () => {
  const rl = readline.createInterface({ input: process.stdin, output: process.stdout });

  const prompt = () => {
    rl.question('> ', (line) => {
      const input = (line || '').trim();
      const parts = input.split(/\s+/);
      const cmd = parts[0].toLowerCase();
      const args = parts.slice(1);

      switch (cmd) {
        case 'uptime':
          console.log(`Uptime: ${(process.uptime()).toFixed(2)}s`);
          break;
        case 'cwd':
          console.log(process.cwd());
          break;
        case 'date':
          console.log(new Date().toISOString());
          break;
        case 'progress':
          rl.pause();
          runProgress(args).then(() => {
            rl.resume();
            prompt();
          });
          return;
        case 'exit':
          console.log('Goodbye!');
          rl.close();
          process.exit(0);
          return;
        case '':
          break;
        default:
          console.log('Unknown command');
      }
      prompt();
    });
  };

  rl.on('close', () => {
    console.log('Goodbye!');
    process.exit(0);
  });

  process.on('SIGINT', () => {
    console.log('\nGoodbye!');
    rl.close();
    process.exit(0);
  });

  prompt();
};

interactive();
