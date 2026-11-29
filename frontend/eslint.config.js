// Configuració del linter (ESLint) per unificar el codi JS
import js from '@eslint/js';
import globals from 'globals';

export default [
    // Regles recomanades d'ESLint (variables no usades, errors típics...)
    js.configs.recommended,

    {
        files: ['src/js/**/*.js'],
        languageOptions: {
            sourceType: 'module',     // fem servir import
            globals: globals.browser, // document, window, localStorage...
        },
        rules: {
            camelcase: 'error',      // noms en camelCase
            eqeqeq: 'error',         // sempre === i no ==
            'no-var': 'error',       // només let i const
            'prefer-const': 'error', // const si la variable no canvia
        },
    },
];
