# GATE 2027 CS Exam Tracker Design Spec

## Overview
A frontend-only web application to track study progress for the GATE 2027 Computer Science exam from July 22nd, 2026, to December 31st, 2026. The application features a "Teenage Engineering" (OP-1 synthesizer) inspired aesthetic, prioritizing a tactile, vibrant, and highly mechanical user experience. 

## Architecture & Tech Stack
*   **Core:** React (initialized via Vite) for component-based UI and state management.
*   **Styling:** Vanilla CSS. Strict adherence to TE aesthetics requires precise control over gradients, box-shadows (for physical depth), and layout grids without the constraints of generic utility classes.
*   **Deployment:** Static bundle optimized for Cloudflare Pages.

## Data Model & Persistence
*   **Syllabus Data (`syllabus.json`):** The 10 sections of the CS GATE 2027 syllabus (e.g., Engineering Mathematics, Digital Logic) and their respective subtopics are hardcoded into a JSON tree structure.
*   **State Management:** The user's progress (an array of completed subtopic IDs) is saved automatically to the browser's `localStorage`.
*   **Portability (Export/Import):** Users can download their current state as a JSON file and upload it to sync progress across different devices.

## Core Features & Logic
*   **Progressive Unlocking:** The app does not force rigid daily schedules. Users complete topics at their own pace.
*   **Velocity Monitor:** 
    *   Calculates total days (162 days between July 22 and Dec 31).
    *   Calculates remaining topics vs. remaining days.
    *   Outputs a dynamic metric: "TARGET: X TOPICS / WEEK" to guide the user's pacing.
    *   Color-codes the metric (e.g., green if ahead of pace, orange/red if falling behind).
*   **Tape Reel Progress:** A prominent visual progress indicator showing overall percentage completed, styled like a physical tape reel or LCD bar graph.

## UI / UX Design (OP-1 Style)
*   **Color Palette:** Matte dark gray/black background with bright, distinct accent colors for each syllabus section (Neon Blue, Vibrant Orange, Mint Green, etc.).
*   **Typography:** Bold, mechanical sans-serif (e.g., Inter or Roboto) for headers; Monospace font for data readouts (dates, percentages, velocity).
*   **Interactions:** 
    *   Subtopics are represented as chunky, pill-shaped mechanical buttons.
    *   Clicking a button triggers a CSS micro-animation that visually "depresses" the button into the interface (manipulating box-shadow and transform).
    *   Completed items dim to visually deprioritize them.

## Scope & Constraints
*   **Out of Scope:** User authentication, backend databases, automatic syncing across devices (handled manually via Export/Import), strict calendar blocking.
*   **Dependencies:** React, Vite. No external UI component libraries (e.g., MUI, Tailwind) will be used to ensure the bespoke TE aesthetic.
