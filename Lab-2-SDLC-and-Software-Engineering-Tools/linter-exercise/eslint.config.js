import js from "@eslint/js";

export default [
    {
        files: ["**/*.js"],

        languageOptions: {
            globals: {
                console: "readonly"
            }
        },

        rules: {
            ...js.configs.recommended.rules,

            semi: "error",
            quotes: ["error", "double"],
            indent: ["error", 4],
            "no-unused-vars": "error"
        }
    }
];