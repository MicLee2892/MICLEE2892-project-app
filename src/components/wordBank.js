// Word list + random word picker for Keyboard Racer.
export const wordBank = [
  'keyboard', 'coding', 'laptop', 'monitor', 'browser',
  'program', 'variable', 'function', 'desktop', 'compile',
];

// Returns a random word, avoiding immediate repeats.
export function getRandomWord(exclude) {
  let word;
  do {
    word = wordBank[Math.floor(Math.random() * wordBank.length)];
  } while (word === exclude);
  return word;
}