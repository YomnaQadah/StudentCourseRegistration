const js = require("@eslint/js");
const globals = require("globals");

module.exports = [
    js.configs.recommended,
    {
        files: ["js/**/*.js"],
        languageOptions: {
            sourceType: "script",
            globals: { ...globals.browser, module: "readonly" }
        }
    },
    {
        files: ["js/Student.js", "js/Course.js", "js/Registration.js"],
        rules: { "no-unused-vars": ["error", { varsIgnorePattern: "^(Student|Course|Registration)$" }] }
    },
    {
        files: ["js/main.js"],
        languageOptions: {
            globals: { Student: "readonly", Course: "readonly", Registration: "readonly" }
        }
    },
    {
        files: ["tests/**/*.js", "eslint.config.js"],
        languageOptions: {
            sourceType: "commonjs",
            globals: { ...globals.node, ...globals.jest }
        }
    }
];