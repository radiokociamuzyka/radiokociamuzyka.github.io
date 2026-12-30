# Spec Delta

## Purpose

Lead a visitor to the collective's other places.

## ADDED Requirements

### Requirement: A row of places
Every page SHALL end with a row of icons, one per place of the collective, each leading there. Each SHALL say its name to those who do not see it.

#### Scenario: By keyboard
- **WHEN** a visitor moves through the row by keyboard
- **THEN** each icon can be reached and shows that it is

### Requirement: One look
The icons SHALL show their pixels and share one colour in either theme, and SHALL show their own colours when pointed at or reached by keyboard.

#### Scenario: Pointed at
- **WHEN** the pointer rests on an icon
- **THEN** its own colours appear

### Requirement: Nobody is told of the visit
Showing the icons SHALL NOT ask any of those places for anything.

#### Scenario: A place has no icon
- **WHEN** a place gave no icon while the site was built
- **THEN** the first letter of its name stands there
