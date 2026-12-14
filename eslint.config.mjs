import tseslint from "typescript-eslint";
export default [
  { ignores: ["**/.next/**", "**/.open-next/**", "**/.wrangler/**", "**/.turbo/**", "**/.expo/**", "**/dist/**", "**/next-env.d.ts", "apps/web/public/ocr/**"] },
  ...tseslint.configs.recommended,
];
