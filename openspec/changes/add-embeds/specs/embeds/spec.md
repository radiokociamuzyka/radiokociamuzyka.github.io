# Spec Delta

## Purpose

Show things of other sites without telling those sites of every visitor.

## ADDED Requirements

### Requirement: Closed until opened
A thing of another site SHALL be shown as a closed frame that names the site, and SHALL be loaded only when the visitor opens it.

#### Scenario: Not opened
- **WHEN** a visitor reads the page and opens no frame
- **THEN** the other site is not asked for anything

#### Scenario: Without JavaScript
- **WHEN** scripts do not run
- **THEN** the frame holds a link to the thing on its own site

### Requirement: One calendar from several
A calendar SHALL be able to show several calendars together, each in its own colour, tinted to fit the theme.

#### Scenario: Two calendars
- **WHEN** a frame is given two calendars
- **THEN** the events of both are shown in one, in two colours
