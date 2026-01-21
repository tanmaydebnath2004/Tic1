# Tic Tac Toe Game

A simple and interactive Tic Tac Toe game built with HTML, CSS, and JavaScript.

## Overview

This is a classic two-player Tic Tac Toe game where players alternate between marking spaces with X and O. The first player to get three marks in a row (horizontally, vertically, or diagonally) wins the game. If all nine spaces are filled without a winner, the game ends in a draw.

## Features

- **Two-player gameplay** - Play as X and O alternately
- **Win detection** - Automatically detects winning combinations
- **Draw detection** - Identifies when the board is full with no winner
- **Simple UI** - Clean and intuitive game board interface
- **Interactive feedback** - Alerts notify players of game outcomes

## How to Play

1. Open `index.html` in your web browser
2. Players take turns clicking on empty squares
3. Player X goes first
4. Get three of your marks in a row (horizontally, vertically, or diagonally) to win
5. If all 9 squares are filled with no winner, the game ends in a draw
6. Refresh the page to play again

## Winning Combinations

The game checks for wins across:
- **Rows**: Top, middle, bottom
- **Columns**: Left, middle, right
- **Diagonals**: Top-left to bottom-right, top-right to bottom-left

## File Structure

- `index.html` - Main HTML file with the game board layout
- `style.css` - Styling for the game interface
- `script.js` - Game logic and player interaction handling
- `README.md` - Project documentation

## Technologies Used

- **HTML5** - Structure and layout
- **CSS** - Styling and visual design
- **JavaScript (Vanilla)** - Game mechanics and interactivity

## Getting Started

Simply download or clone the project files and open `index.html` in any modern web browser to start playing!

## Future Enhancements

Possible improvements:
- Add a reset button to start a new game without refreshing
- Implement AI opponent (single-player mode)
- Add score tracking for multiple rounds
- Enhance visual design with animations and better styling
- Add difficulty levels for AI player
