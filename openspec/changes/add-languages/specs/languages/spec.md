# Spec Delta

## Purpose

Let a visitor read the site in Polish or in English.

## ADDED Requirements

### Requirement: Two languages
The front page SHALL exist in English and in Polish, each at an address of its own, and SHALL tell browsers and search engines which language it is in and where the other one is.

#### Scenario: The Polish page
- **WHEN** a visitor opens the Polish address
- **THEN** the menu, the figures, the list of repositories and the footer are in Polish

### Requirement: From one language to the other
Every page in both languages SHALL link to itself in the other language, named in that language.

#### Scenario: Without JavaScript
- **WHEN** scripts do not run and the visitor follows the link to the other language
- **THEN** the same page opens in that language

### Requirement: What was not written by the site
Names and descriptions that come from GitHub SHALL be shown as they were written.

#### Scenario: An English description
- **WHEN** a repository is described in English
- **THEN** the Polish page shows that description in English
