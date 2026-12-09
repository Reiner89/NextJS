# Admin Todos: visual direction

## Purpose

A calm, focused workspace for reviewing and organizing tasks. The interface is independent from the course reference and uses Spanish copy.

## Foundations

- Background: `#F4F6F8`; surface: `#FFFFFF`; raised surface: `#EDF1F4`.
- Text: `#18242B`; secondary text: `#52636C`; borders: `#CBD5DA`.
- Single accent: `#17675B`, with darker accessible states.
- Typography: Geist Sans for interface text, with a clear hierarchy and generous line height.
- Spacing: 4px base scale; restrained borders and shadows; visible keyboard focus.

## Layout

Use a compact horizontal header and a centered workspace rather than a permanent sidebar. Place the task introduction and creation area above a single-column list. Show filters and task counts as a compact toolbar. On narrow screens, stack controls and keep the task list easy to scan.

## Components and states

Use reusable accessible components for actions, task status and menus. Provide loading, empty, error and populated visual states. Example tasks and controls are presentation only until connected by the user.

## Scope

No API integration, database changes, task mutations or business logic. The user installs dependencies. Preserve the course work and avoid inspecting folders outside those explicitly shown.
