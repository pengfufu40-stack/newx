# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

A single-file HTML5 Canvas Snake game with zero dependencies. All HTML, CSS, and JavaScript code is contained in `snake_game.html`.

## Running the Game

Open `snake_game.html` directly in any modern browser. No build step or server required.

## Architecture Pattern

The game follows a classic game loop architecture:

```
Game Loop (setInterval, 150ms)
  ↓
update() → Game State Updates
  ↓
draw() → Canvas Rendering
```

### Core State Management

- **Snake**: Array of `{x, y}` objects, index 0 is head
- **Direction**: `dx` and `dy` represent movement vector
- **Food**: Single `{x, y}` object
- **Game Loop**: Managed by `setInterval`, not `requestAnimationFrame`

### Key Functions

1. `initGame()` - Reset all state and start game loop
2. `generateFood()` - Random placement with constraints
3. `update()` - Game logic (collision, movement, eating)
4. `draw()` - Render everything on canvas
5. `endGame()` - Stop loop and show game over

## Critical Constraints

### Food Generation Rules
- **Border margin**: Food must be ≥3 cells from edges
- **Calculation**: `x,y ∈ [3, 16]` for 20×20 grid
- **Formula**: `Math.floor(Math.random() * (tileCount - 6)) + 3`
- Must not overlap with snake body

### Movement Logic
- **Anti-180° rule**: Cannot reverse direction (prevents instant death)
  - If `dx !== 0`, only `dy` can change
  - If `dy !== 0`, only `dx` can change
- Snake grows when eating (don't pop tail)
- Snake moves when not eating (pop tail)

### Initial State
- Snake length: **5 segments** (not 1)
- Start position: Horizontal line at `(6,10)` to `(10,10)`, heading right
- Speed: 150ms per tick

## Code Modification Guidelines

### When Changing Grid Size
If modifying `gridSize` or `tileCount`:
1. Update canvas width/height proportionally
2. Adjust food border margin formula in `generateFood()`
3. Verify initial snake position is valid

### When Changing Game Speed
Modify the `setInterval(update, X)` value, where X is milliseconds per frame.

### When Changing Initial Snake Length
Update snake array in **two locations**:
1. Global `let snake = [...]` declaration
2. Inside `initGame()` function

Both must create identical horizontal snake arrays.

## Testing

Manual testing in browser:
1. Verify initial snake has 5 segments
2. Confirm food never spawns in outer 3-cell border
3. Test all four directions and anti-180° logic
4. Verify collision detection (wall and self)
5. Test restart button resets to 5 segments

See `plan.md` for complete testing checklist.

## Documentation Reference

- `plan.md` - Comprehensive development spec with all parameters, color codes, and coding standards
- This is the source of truth for configuration values and detailed implementation rules
