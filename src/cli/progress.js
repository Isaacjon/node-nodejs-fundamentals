const parseArgs = (argv) => {
  let duration = 5000;
  let interval = 100;
  let length = 30;
  let color = null;

  const durIdx = argv.indexOf('--duration');
  if (durIdx !== -1 && argv[durIdx + 1]) {
    duration = parseInt(argv[durIdx + 1], 10) || 5000;
  }
  const intIdx = argv.indexOf('--interval');
  if (intIdx !== -1 && argv[intIdx + 1]) {
    interval = parseInt(argv[intIdx + 1], 10) || 100;
  }
  const lenIdx = argv.indexOf('--length');
  if (lenIdx !== -1 && argv[lenIdx + 1]) {
    length = parseInt(argv[lenIdx + 1], 10) || 30;
  }
  const colorIdx = argv.indexOf('--color');
  if (colorIdx !== -1 && argv[colorIdx + 1]) {
    const hex = argv[colorIdx + 1];
    if (/^#[0-9A-Fa-f]{6}$/.test(hex)) {
      const r = parseInt(hex.slice(1, 3), 16);
      const g = parseInt(hex.slice(3, 5), 16);
      const b = parseInt(hex.slice(5, 7), 16);
      color = `\x1b[38;2;${r};${g};${b}m`;
    }
  }

  return { duration, interval, length, color };
};

export const runProgress = (args = []) => {
  const argv = args.length > 0 ? ['node', 'progress.js', ...args] : process.argv;
  const { duration, interval, length, color } = parseArgs(argv);

  const reset = '\x1b[0m';
  const start = Date.now();

  return new Promise((resolve) => {
    const tick = () => {
      const elapsed = Date.now() - start;
      const pct = Math.min(100, Math.floor((elapsed / duration) * 100));
      const filled = Math.floor((pct / 100) * length);
      const empty = length - filled;
      const coloredBar = color ? `${color}${'█'.repeat(filled)}${reset}${' '.repeat(empty)}` : '█'.repeat(filled) + ' '.repeat(empty);
      process.stdout.write(`\r[${coloredBar}] ${pct}%`);
    };

    const id = setInterval(tick, interval);

    setTimeout(() => {
      clearInterval(id);
      process.stdout.write(`\r[${color ? color + '█'.repeat(length) + reset : '█'.repeat(length)}] 100%\n`);
      console.log('Done!');
      resolve();
    }, duration);
  });
};

const progress = () => {
  runProgress().then(() => process.exit(0));
};

progress();
