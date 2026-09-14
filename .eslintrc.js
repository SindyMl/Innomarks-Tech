/**
 * ESLint configuration (Next.js recommended).
 * Kept minimal & non-blocking: `npm run build` runs type-checking which is the
 * real quality gate for this project.
 */
module.exports = {
  extends: ["next/core-web-vitals"],
  rules: {
    "react/no-unescaped-entities": "off",
  },
};
