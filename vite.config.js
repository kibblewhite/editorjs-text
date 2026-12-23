import path from "path";
import { defineConfig } from "vite";
import cssInjectedByJsPlugin from "vite-plugin-css-injected-by-js";
import pkg from "./package.json" with { type: 'json' };

const VERSION = pkg.version;

export default defineConfig(({ mode }) => ({
  build: {
    lib: {
      name: "TextElement",
      entry: path.resolve(import.meta.dirname, "src", "text-element.js"),
      formats: [ "cjs", "umd", "es", "iife" ],
      fileName: (format, chunk) => {
        switch(format) {
          case 'iife':
            return 'bundle.js';
          case 'es':
            return 'text-element.mjs';
          case 'umd':
            return 'text-element.umd.js';
          case 'cjs':
            return 'text-element.cjs';
          default:
            return null;
        }
      }
    },
    // terser is the only minifier: Vite's default one would rename the classes before terser sees them
    minify: 'terser',
    terserOptions: {
      keep_classnames: true,  // 🛡️ Prevents class mangling
      keep_fnames: true,      // 🛡️ Prevents function name mangling
      mangle: {
        // Rolldown emits this class as an anonymous class held in a variable, so the variable name must be kept
        reserved: [ 'DisabledParagraph' ]
      }
    }
  },
  define: {
    'process.env.VERSION': JSON.stringify(VERSION),
    NODE_ENV: JSON.stringify(mode),
    VERSION: JSON.stringify(VERSION),
  },
  plugins: [cssInjectedByJsPlugin()],
}));
