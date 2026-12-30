# repositories Specification

## Purpose

Show what the organization makes, and let a visitor find one thing among it.

## Requirements

### Requirement: Every public repository is listed
The front page SHALL list every public repository of the organization with its name, its description when it has one, and its main language when it is known. Each SHALL lead to the repository. The one worked on last SHALL stand first.

#### Scenario: Without JavaScript
- **WHEN** scripts do not run
- **THEN** all repositories are listed, and no tabs or search field are shown that would do nothing

### Requirement: Tabs narrow the list
The list SHALL have tabs for all repositories, for the organization's own work and for forks, and SHALL mark the chosen one also for those who do not see it.

#### Scenario: Only forks
- **WHEN** the tab of forks is chosen
- **THEN** only repositories forked from others are shown

### Requirement: Searching the list
A search field SHALL narrow the chosen tab to repositories whose name, description, language or topics hold every word typed, whatever the case or the diacritics.

#### Scenario: Polish letters
- **WHEN** a visitor types "narzedzi" and a description holds "narzędzi"
- **THEN** that repository is shown

#### Scenario: Nothing found
- **WHEN** no repository fits
- **THEN** the page says so, and the number of those shown is told to screen readers

### Requirement: Figures of the organization
The front page SHALL show how many repositories there are, how many are own work and how many are forks, and how many public events the last 30 days before the build had. It SHALL NOT name the people behind the events.

#### Scenario: A quiet month
- **WHEN** the watcher kept no event of the last 30 days
- **THEN** the figure is 0

### Requirement: Who made it, and what may be done with it
Every page SHALL end with the author, the license with a link to its terms, and a link to the source.

#### Scenario: The page of an unknown address
- **WHEN** a visitor opens an address that does not exist
- **THEN** that page has the same ending
