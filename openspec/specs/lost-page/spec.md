# lost-page Specification

## Purpose

Tell a visitor that the address does not exist, with a smile and a way back.

## Requirements

### Requirement: It says what happened
The page of an unknown address SHALL say that nothing is there and SHALL hold a link to the front page.

#### Scenario: Without JavaScript
- **WHEN** scripts do not run
- **THEN** the words and the link are there

### Requirement: A page for each error
The site SHALL have a page for each of the error codes 400, 401, 402, 403, 404, 405, 408, 410, 418, 429, 451, 500, 501, 502, 503 and 504, and each SHALL link to the others.

#### Scenario: A teapot
- **WHEN** a visitor opens the page of the code 418
- **THEN** it names the code and explains it in a sentence

### Requirement: The picture and its source
Every error page SHALL show the picture http.cat has for its code, and SHALL say where the picture is from with a link to its page there.

#### Scenario: The picture does not come
- **WHEN** http.cat does not answer
- **THEN** the code, its meaning, the quotation and the way back are there all the same

### Requirement: A quotation that fits
Every error page SHALL show a quotation of a philosopher or of a work of thought that fits the error, with its author and work.

#### Scenario: Nothing found
- **WHEN** a visitor opens an address that does not exist
- **THEN** the page quotes someone on looking for what one does not know

### Requirement: The way the cats slide tells the release
The cats SHALL slide one way in one release and the other way in the next. Building the same release again SHALL NOT turn them.

#### Scenario: After a release
- **WHEN** a visitor opens an error page again after a new release
- **THEN** the cats slide the other way than before

### Requirement: Cats on an old television
Behind the words every error page SHALL show the black screen of an old television with glitches, and on it a row of cats drawn in green letters, bouncing and sliding sideways without an end. Screen readers SHALL NOT read the letters. Nothing SHALL flash more than three times in a second.

#### Scenario: Reduced motion
- **WHEN** the visitor's system asks for less motion
- **THEN** the cats and the screen stand still

#### Scenario: Without JavaScript
- **WHEN** scripts do not run
- **THEN** the screen is black with its lines, and no cats are on it
