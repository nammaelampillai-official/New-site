const fs = require('fs');
const path = require('path');

function walkDir(dir, callback) {
  fs.readdirSync(dir).forEach(f => {
    let dirPath = path.join(dir, f);
    let isDirectory = fs.statSync(dirPath).isDirectory();
    isDirectory ? walkDir(dirPath, callback) : callback(path.join(dir, f));
  });
}

const colorMap = {
  // Replace standalone light text with darker light text + bright dark text
  'text-neutral-600': 'text-slate-900 dark:text-slate-100',
  'text-slate-600': 'text-slate-900 dark:text-slate-100',
  'text-gray-600': 'text-slate-900 dark:text-slate-100',
  
  'text-neutral-500': 'text-slate-800 dark:text-slate-200',
  'text-slate-500': 'text-slate-800 dark:text-slate-200',
  'text-gray-500': 'text-slate-800 dark:text-slate-200',

  // Brighten existing dark mode variants
  'dark:text-gray-300': 'dark:text-slate-100',
  'dark:text-neutral-300': 'dark:text-slate-100',
  'dark:text-slate-300': 'dark:text-slate-100',

  'dark:text-gray-400': 'dark:text-slate-200',
  'dark:text-neutral-400': 'dark:text-slate-200',
  'dark:text-slate-400': 'dark:text-slate-200',
  
  // Also boost base dark colors just in case
  'text-slate-800': 'text-slate-950 dark:text-white',
  'text-neutral-800': 'text-slate-950 dark:text-white',
};

walkDir('./src', (filePath) => {
  if (filePath.endsWith('.tsx') || filePath.endsWith('.ts')) {
    let content = fs.readFileSync(filePath, 'utf8');
    let original = content;

    // We do a simple string replace for these common classes.
    // To avoid replacing parts of a string (like text-neutral-600-hover),
    // we use regex with word boundaries.
    for (const [oldClass, newClass] of Object.entries(colorMap)) {
      // Find oldClass not followed by any other text char
      const regex = new RegExp(`\\b${oldClass}\\b(?!-)`, 'g');
      content = content.replace(regex, newClass);
    }

    if (content !== original) {
      fs.writeFileSync(filePath, content, 'utf8');
      console.log(`Updated: ${filePath}`);
    }
  }
});
