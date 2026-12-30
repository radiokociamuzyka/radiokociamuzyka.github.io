# navigation Specification

## Purpose

Give every visitor the same links, whatever the width of the screen.

## Requirements

### Requirement: A menu on narrow screens
On a screen too narrow for the navigation bar's links the bar SHALL show a button that opens a menu holding the same links, grouped under labels, and the theme button.

#### Scenario: Opened on a phone
- **WHEN** a visitor with a phone presses the button
- **THEN** the menu appears above the page with every link the wide bar has

#### Scenario: Without JavaScript
- **WHEN** scripts do not run
- **THEN** the menu opens and closes all the same

### Requirement: The menu lets go
The menu SHALL close by its close button, by the Escape key and by a press outside of it, and SHALL give the keyboard back to the button that opened it.

#### Scenario: Escape
- **WHEN** the menu is open and Escape is pressed
- **THEN** it closes and the button that opened it has the focus

### Requirement: The same links everywhere
The links of the wide bar and of the menu SHALL be the same.

#### Scenario: A link is added
- **WHEN** the site gets a new link in its navigation
- **THEN** the bar and the menu both show it
