# Spec Delta

## Purpose

Let a visitor open the site without a network.

## ADDED Requirements

### Requirement: Visited pages open without a network
A page visited before in the same browser SHALL open without a network, with its look and its scripts.

#### Scenario: On a train
- **WHEN** a visitor opens the front page again without a network
- **THEN** it is shown as it was on the last visit

#### Scenario: Never visited
- **WHEN** a visitor without a network opens a page they never visited
- **THEN** the front page they know is shown

### Requirement: Online, the newest page
With a network the visitor SHALL always get the newest page.

#### Scenario: After a release
- **WHEN** a visitor comes back after a release
- **THEN** the first page they open is the new one
