# Software Development Life Cycle and Project Plan

[Back to main README](../README.md)

## 1. Introduction to the SDLC
The Software Development Life Cycle (SDLC) is a structured process for planning, building, delivering and maintaining software. It matters because it clarifies what must be built, divides work into manageable stages, exposes problems early and makes progress measurable.

![SDLC cycle](../diagrams/sdlc-diagram.png)

Editable source: [sdlc-diagram.drawio](../diagrams/sdlc-diagram.drawio)

## 2. SDLC phases
| Phase | Purpose | Example for the library system |
|-------|---------|--------------------------------|
| 1. Planning | Decide goals, scope, schedule and risks | Agree to replace paper records |
| 2. Requirement Analysis | Establish what users need | List borrowing rules |
| 3. System Design | Decide how the system will work | Draw UML diagrams |
| 4. Development | Write the software | Code the borrow and return features |
| 5. Testing | Find and fix defects | Try to borrow an unavailable book |
| 6. Deployment | Release to users | Install at the library |
| 7. Maintenance | Correct and improve after release | Fix bugs and add reports |

Findings from maintenance feed the next round of planning, so the process is drawn as a cycle.

## 3. Project definition
**Project title:** Library Management System

**Problem statement:** Paper-based library records are slow to search and easy to lose or get wrong, so staff cannot quickly tell which books are available or who has borrowed them.

**General objective:** To design a system that manages library members, books and borrowing accurately.

**Specific objectives:**
1. Register members and maintain the book catalog.
2. Let users search for books.
3. Record every borrowing and return.
4. Restrict management functions to librarians.

**Scope:** member registration, book management, search, borrowing, returning, borrowing records and login.

**Limitations:** no fines or online payments, e-books, multiple branches or mobile app. This lab covers analysis and design only; the system itself is not implemented.

**Target users:** library members and librarians.

## 4. Requirements
### 4.1 Functional requirements
| ID | Requirement | Main user |
|----|-------------|-----------|
| FR1 | Register library members | Librarian |
| FR2 | Add, update and remove books | Librarian |
| FR3 | Search for books by title, author or ISBN | Member, Librarian |
| FR4 | Borrow an available book and record the due date | Member, Librarian |
| FR5 | Return a book and mark it available | Member, Librarian |
| FR6 | View and manage borrowing records | Librarian |
| FR7 | Log in with email and password | Member, Librarian |

### 4.2 Non-functional requirements
| Quality | Requirement |
|---------|-------------|
| Security | Passwords are stored hashed; only librarians can manage books and members |
| Usability | A new member can find a book without training |
| Reliability | Data is backed up daily |
| Performance | Search results appear within 2 seconds for 10,000 books |
| Maintainability | Code is modular, and JavaScript passes ESLint |

### 4.3 Business rules (assumed)
- A member may hold up to 3 books at once.
- The loan period is 14 days.
- A borrowed copy cannot be borrowed again until it is returned.

## 5. Project plan
An estimated six-week schedule that follows the phases in sequence.

| Phase | Week | Activities | Deliverable |
|-------|------|------------|-------------|
| Planning | 1 | Define goal, scope and risks | Project definition |
| Requirement Analysis | 1 | List requirements and business rules | Requirements list |
| System Design | 2 | UML diagrams, database and screen design | Design documents |
| Development | 3-4 | Code, lint and commit | Working features |
| Testing | 5 | Test each requirement and fix defects | Test results |
| Deployment | 6 | Install, load sample data, demonstrate | Released system |
| Maintenance | After week 6 | Fix and improve | Updated releases |

## 6. Risks
| Risk | Response |
|------|----------|
| Too many features for the time | Keep to FR1-FR7 |
| Data lost | Daily backup |
| Team is new to the tools | Practise Git and ESLint in week 1 |
