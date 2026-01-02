# Unit Tests with Vitest

This repository contains the source code and tests for a project focused on learning how to use Vitest for unit testing in a JavaScript environment.

The source code in the `src` directory implements the logic for a simple card game, including creating a deck, shuffling, and dealing cards.

## Project Structure

- `src/`: Contains the main application logic.
  - `create-cards.js`: Logic for creating a standard deck of cards.
  - `deal.js`: Handles dealing cards from a deck.
  - `load-deck.js`: Responsible for loading a deck.
  - `setup-game.js`: Sets up the initial game state.
  - `shuffle.js`: Logic for shuffling the deck.
  - `helpers/`: Utility functions, like a logger.
- `tests/`: Contains the unit tests for the corresponding files in the `src` directory, written using Vitest.
- `package.json`: Defines project metadata and scripts.

## Getting Started

### Prerequisites

Make sure you have [Node.js](https://nodejs.org/) installed on your machine.

### Installation

1.  Clone the repository to your local machine:
    ```bash
    git clone https://github.com/BartekButrym/unit-tests-with-vitest
    ```
2.  Navigate into the project directory:
    ```bash
    cd unit-tests-with-vitest
    ```
3.  Install the necessary development dependencies:
    ```bash
    npm install
    ```

### Running Tests

This project includes the following scripts to run the tests:

- **Run tests in the console:**
  To execute all the unit tests in your terminal, run:

  ```bash
  npm test
  ```

- **Run tests with the Vitest UI:**
  To open the Vitest UI in your browser for an interactive testing experience, run:
  ```bash
  npm run test-ui
  ```
