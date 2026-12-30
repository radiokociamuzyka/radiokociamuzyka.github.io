# lost-page Specification

## Purpose

Tell a visitor that the address does not exist, with a smile and a way back.

## Requirements

### Requirement: It says what happened
The page of an unknown address SHALL say that nothing is there and SHALL hold a link to the front page.

#### Scenario: Without JavaScript
- **WHEN** scripts do not run
- **THEN** the words and the link are there

### Requirement: The cat in letters
Behind the words the page SHALL show the cat drawn in letters, bouncing, in the colour of the page's text. Screen readers SHALL NOT read the letters.

#### Scenario: Reduced motion
- **WHEN** the visitor's system asks for less motion
- **THEN** the cat stands still

#### Scenario: The theme is switched
- **WHEN** the visitor switches the theme
- **THEN** the letters take the new colour of the text
