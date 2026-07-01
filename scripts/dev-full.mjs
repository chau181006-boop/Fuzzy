import { spawn } from 'node:child_process';

const run = (command, args) => {
  const child = spawn(command, args, { stdio: 'inherit', shell: true });
  child.on('exit', (code) => {
    if (code && code !== 0) process.exitCode = code;
  });
  return child;
};

const backend = run('node', ['backend/server.js']);
const frontend = run('npm.cmd', ['run', 'dev']);

const shutdown = () => {
  backend.kill();
  frontend.kill();
};

process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);
