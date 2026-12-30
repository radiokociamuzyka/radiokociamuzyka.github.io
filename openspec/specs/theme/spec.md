# theme Specification

## Purpose

Let the visitor read the page in light or dark, and remember which.

## Requirements

### Requirement: Dark by default
The page SHALL be dark for a visitor who has not chosen a theme.

#### Scenario: A first visit
- **WHEN** someone opens the page for the first time
- **THEN** the page is dark

#### Scenario: Without JavaScript
- **WHEN** scripts do not run
- **THEN** the page is dark and no button is shown that would do nothing

### Requirement: The theme can be switched
The navigation bar SHALL hold a button that turns a dark page light and a light page dark, by pointer and by keyboard. The button SHALL show a sun on a dark page and a moon on a light one, and SHALL say in words what it does to those who do not see it.

#### Scenario: From dark to light
- **WHEN** the button is pressed on a dark page
- **THEN** the page becomes light at once and the button shows the moon

### Requirement: The choice is remembered
The page SHALL open in the theme chosen last in this browser, without showing the other one first. Error pages SHALL always be dark, SHALL NOT show the button and SHALL NOT forget the choice.

#### Scenario: Coming back
- **WHEN** a visitor who chose light opens the front page again
- **THEN** it is light from the first moment

#### Scenario: Storage is refused
- **WHEN** the browser does not let the page store anything
- **THEN** the button still switches the theme for the open page

#### Scenario: Past an error page
- **WHEN** a visitor who chose light comes to an error page and goes back to the front page
- **THEN** the error page is dark and the front page is light
