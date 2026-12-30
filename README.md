# SEC-Git-Individual-Project
# SDLC Tools Lab: Software Engineering Tools and the Software Development Life Cycle

## Contents
- [Overview](#overview)
- [Learning objectives](#learning-objectives)
- [Part 1: SDLC and UML](#part-1-sdlc-and-uml)
- [Part 2: Code editors and linters](#part-2-code-editors-and-linters)
- [Tools used](#tools-used)
- [Repository structure](#repository-structure)
- [Running the exercise](#running-the-exercise)
- [Learning outcomes](#learning-outcomes)

## Overview
This assignment applies software engineering tools to two tasks: planning and modelling software, and improving JavaScript code with a linter.

## Learning objectives
1. Understand the phases of the SDLC.
2. Define a simple software project.
3. Document requirements and create a basic project plan.
4. Understand the importance of UML in software design.
5. Create use case, class and activity diagrams.
6. Use code editors and linters to write maintainable code.

## Part 1: SDLC and UML
[SDLC, project definition, requirements and plan](docs/project-plan.md)

### SDLC cycle
![SDLC cycle](diagrams/sdlc-diagram.png)

### Use case diagram: Library Management System
![Use case diagram](diagrams/use-case-library.png)

The librarian processes borrowing and returning at the desk and adds books. The diagram shows the four use cases set by the assignment; the full requirements list is longer.

### Class diagram: To-Do List
![Class diagram](diagrams/class-todo-app.png)

One user owns zero or more tasks. Composition (filled diamond) means a task is deleted with its user.

### Activity diagram: User Login
![Activity diagram](diagrams/activity-user-login.png)

Invalid credentials show an error and allow another attempt.

Each diagram has an editable `.drawio` file in [diagrams/](diagrams/). Earlier drafts are kept in [diagrams/originals/](diagrams/originals/).

## Part 2: Code editors and linters
- [Editor and linter notes](docs/editor-and-linter-notes.md)
- [ESLint practical exercise](src/README.md)
- [Conclusion](docs/conclusion.md)

## Tools used
Node.js, npm, ESLint with `@stylistic/eslint-plugin`, Draw.io format, Mermaid, PlantUML, Git and GitHub.

## Repository structure
```text
sd-lc-tools-lab/
├── README.md
├── .gitignore
├── docs/          project plan, editor and linter notes, conclusion
├── diagrams/      .drawio, .png and text sources; originals/
└── src/           ESLint exercise
```

## Running the exercise
```bash
cd src
npm ci
npm run lint
npm start
```
Full instructions: [src/README.md](src/README.md)

## Learning outcomes
After this lab, a student can describe the SDLC, document project requirements, read and draw three kinds of UML diagram, and use ESLint while knowing its limits.

