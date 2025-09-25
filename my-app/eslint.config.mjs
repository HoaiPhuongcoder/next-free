import { dirname } from "path";
import { fileURLToPath } from "url";
import { FlatCompat } from "@eslint/eslintrc";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const compat = new FlatCompat({
  baseDirectory: __dirname,
});

const eslintConfig = [
  ...compat.extends("next/core-web-vitals", "next/typescript"),
  {
    // parser: "@typescript-eslint/parser",
    ignores: [
      "node_modules/**",
      ".next/**",
      "out/**",
      "build/**",
      "next-env.d.ts",
    ],
    rules: {
      // Thêm dòng này để tắt cảnh báo về việc sử dụng kiểu 'any'
      "@typescript-eslint/no-explicit-any": "off",
      // "no-unused-vars": "off",
      // // Cấu hình quy tắc của TypeScript
      // "@typescript-eslint/no-unused-vars": [
      //   "warn", // Hoặc "error" nếu bạn muốn nó là lỗi thay vì cảnh báo
      //   {
      //     args: "after-used",
      //     ignoreRestSiblings: true,
      //     argsIgnorePattern: "^_",
      //     varsIgnorePattern: "^_",
      //   },
      // ],
    },
  },
];

export default eslintConfig;
