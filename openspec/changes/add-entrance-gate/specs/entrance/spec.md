# Spec Delta

## Purpose

Welcome a visitor, and say once what the site keeps and whom it asks.

## ADDED Requirements

### Requirement: A card on the first visit
On the first visit of a front page the site SHALL show a card with a notice in the language of the page: what is kept in the browser and which other sites are asked for something. Behind it a cloud of emojis SHALL fly and the page SHALL be tinted.

#### Scenario: Reduced motion
- **WHEN** the visitor's system asks for less motion
- **THEN** the emojis stand still

#### Scenario: Without JavaScript
- **WHEN** scripts do not run
- **THEN** no card is shown and the page can be read

### Requirement: Three ways to say yes
The card SHALL have three buttons that do the same: let the visitor in. The Escape key SHALL do so too.

#### Scenario: Okidoki
- **WHEN** any of the three buttons is pressed
- **THEN** the card, the cloud and the tint are gone

### Requirement: Once per notice
The card SHALL NOT be shown again in the same browser until the notice changes.

#### Scenario: The notice changed
- **WHEN** a visitor who was let in comes back after the notice was rewritten
- **THEN** the card is shown again

#### Scenario: Storage is refused
- **WHEN** the browser does not let the page store anything
- **THEN** no card is shown, since nothing can be kept
