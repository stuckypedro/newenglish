export default {
  // Arquivos TypeScript e JavaScript
  "*.ts": ["eslint --fix", "prettier --write"],
  "*.tsx": ["eslint --fix", "prettier --write"],
  "*.js": ["eslint --fix", "prettier --write"],
  "*.jsx": ["eslint --fix", "prettier --write"],

  // Arquivos de estilo e config
  "*.css": ["prettier --write"],
  "*.json": ["prettier --write"],
  "*.md": ["prettier --write"],
};
