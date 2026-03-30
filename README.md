# Tech Skill Exams

A simple frontend quiz app for technical skill assessment across 3 skills and 3 difficulty levels.

## Overview

This project provides MCQ-based exams for:

- Java
- Python
- C++

Each skill includes:

- Basic
- Intermediate
- Advanced

Each exam contains exactly **10 multiple-choice questions**.

## Features

- Exam dashboard with filter buttons (`All`, `Java`, `Python`, `C++`)
- 9 exam cards (3 skills x 3 levels)
- Question-by-question exam flow
- Progress bar and question counter
- `Previous` and `Next/Submit` navigation
- Final score and percentage screen
- Exam review page (selected answer vs correct answer)
- Retake and back-to-dashboard actions
- Responsive layout for desktop and mobile

## Project Structure

- `index.html` - Page structure and view sections
- `styles.css` - UI styling, layout, and responsive rules
- `script.js` - Question bank, filters, exam logic, scoring, and review handling

## How To Run

1. Open the project folder.
2. Open `index.html` in your browser.

No build step or external dependencies are required.

## Data Model

Exam data is defined in `script.js` as an `exams` array.

Each exam object includes:

- `id`
- `skill`
- `skillKey`
- `level`
- `title`
- `description`
- `questions` (array of 10 question objects)

Each question object includes:

- `q` (question text)
- `options` (4 answer choices)
- `answer` (index of correct option)

## Customization

To update or add exams:

1. Edit the `exams` array in `script.js`.
2. Keep each exam at 10 questions if you want to preserve current requirement.
3. Ensure each question has 4 options and a valid `answer` index.

Built-in sanity checks in `script.js` validate this structure on app load.

