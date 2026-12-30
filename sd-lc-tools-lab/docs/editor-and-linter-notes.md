# Code Editors and Linters

[Back to main README](../README.md)

## Editors
| Editor | Strengths | Good for |
|--------|-----------|----------|
| **Visual Studio Code** | Free; built-in terminal, debugger and Git; large extension marketplace | Beginners and everyday projects |
| **Sublime Text** | Very fast and light; multiple cursors; packages via Package Control | Quick edits and large files. Free to evaluate, with a paid licence for continued use |

| Feature | What it does | Visual Studio Code | Sublime Text |
|---------|--------------|--------------------|--------------|
| Syntax highlighting | Colours parts of the code | Built in | Built in |
| Auto-completion | Suggests code while typing | Built in (IntelliSense) | Built in; language servers via packages |
| Extensions | Add features | Marketplace | Package Control |
| Debugging | Pause and inspect a running program | Built-in debugger | Through packages |
| Version control | Track changes with Git | Built-in Source Control view | Built-in Git status indicators |

## Linters
A linter reads code **without running it** and reports likely bugs and style problems. Linters matter because they catch mistakes early, keep a team's code consistent and make reviews easier. They do not replace testing.

| Linter | Language | Run it with |
|--------|----------|-------------|
| ESLint | JavaScript | `npx eslint file.js` |
| Pylint | Python | `pylint file.py` |
| Checkstyle | Java | `java -jar checkstyle-<version>-all.jar -c /google_checks.xml File.java` |

## Linter vs formatter
A linter finds problems; a formatter (such as Prettier) rewrites layout. Current ESLint keeps layout rules in a separate plugin, `@stylistic/eslint-plugin`, which this lab uses.

In VS Code, install the **ESLint** extension (by Microsoft) to see errors underlined as you type. Open the `src` folder so it finds the config.

Practical exercise: [src/README.md](../src/README.md)
