import { dirname } from "path";
import { fileURLToPath } from "url";
import { FlatCompat } from "@eslint/eslintrc";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const compat = new FlatCompat({
  baseDirectory: __dirname,
});

const eslintConfig = [
  {
    ignores: [
      "node_modules/**",
      ".next/**",
      "out/**",
      "build/**",
      "next-env.d.ts",
    ],
  },
  ...compat.extends("next/core-web-vitals", "next/typescript", "prettier"),
  {
    rules: {
      // Previne o uso de "any" explicito - força tipagem correta
      "@typescript-eslint/no-explicit-any": "error",

      // Previne variaveis não utilizadas (exceto as que começam com _)
      "@typescript-eslint/no-unused-vars": [
        "error",
        {
          argsIgnorePattern: "^_",
          varsIgnorePattern: "^_",
        },
      ],

      // Previne imports não utilizados do React
      "react/react-in-jsx-scope": "off",

      // Garante que useEffect tenha todas as dependencias
      "react-hooks/exhaustive-deps": "warn",

      // Garante regrad dos hooks (nõa usar hooks condicionalmente, etc)
      "react-hooks/rules-of-hooks": "error",

      // Previne o uso de console.log em produção (warn para não bloquear dev)
      "no-console": ["warn", { allow: ["warn", "error"] }],

      // Previne comparações com ==
      eqeqeq: ["error", "always"],

      // Previne variaveis sendo redeclaradas
      "no-redeclare": "error",
    },
  },
];

export default eslintConfig;
