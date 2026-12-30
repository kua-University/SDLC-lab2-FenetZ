# ESLint Practical Exercise

[Back to main README](../README.md)

**Requirement:** Node.js `^20.19.0`, `^22.13.0` or `24` and later (needed by ESLint 10). Check with `node --version`.

## Files
| File | Purpose |
|------|---------|
| `say-hello-original.js` | Poorly written exercise code |
| `messy-add.js` | Second messy example from the handout |
| `refactored.js` | Corrected code |
| `eslint.config.mjs` | ESLint rules (recommended rules plus layout rules from `@stylistic`) |

## Commands
Run these inside the `src` folder.

| Task | Command |
|------|---------|
| Install dependencies | `npm ci` |
| Lint the original files (errors expected) | `npm run lint:original` |
| Lint the corrected file | `npm run lint` |
| Auto-fix supported problems in the corrected file | `npm run lint:fix` |
| Run the corrected code | `npm start` |

To try auto-fix on the original without losing it:

```bash
cp say-hello-original.js practice.js
npx eslint practice.js --fix
```

Delete `practice.js` afterwards.

## Before and after
Original:

```js
function sayhello(name){

console.log("hello"+ name)

}
```

Corrected:

```js
function sayHello(name) {
    console.log("Hello, " + name);
}
```

`refactored.js` also calls the function, so ESLint does not report it as unused.

## Problems found
| Problem | Reported by ESLint? | Fixed by `--fix`? |
|---------|---------------------|-------------------|
| Missing spaces (before `{`, around `+`) | Yes | Yes |
| Missing semicolon | Yes | Yes |
| Incorrect indentation | Yes | Yes |
| Blank lines padding the block | Yes | Yes |
| Function never called (`no-unused-vars`) | Yes | No |
| Name `sayhello` should be `sayHello` | No | No |
| Greeting lacks capital, comma and space | No | No |
