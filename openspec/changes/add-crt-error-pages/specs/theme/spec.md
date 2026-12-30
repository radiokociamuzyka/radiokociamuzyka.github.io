# Spec Delta

## MODIFIED Requirements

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
