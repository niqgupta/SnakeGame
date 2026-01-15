# Android Snake Game Implementation Plan

The goal is to implement a classic Snake game optimized for mobile devices (Android) using web technologies (HTML5 Canvas + JavaScript). The game will feature a snake that moves around an arena, eats food to grow, and dies upon self-collision or hitting walls.

## User Review Required
> [!IMPORTANT]
> This implementation will **overwrite** the existing "Neon Runner" game code in `src/`. The project will be repurposed entirely for the Snake Game.

## Proposed Changes

### Configuration
#### [MODIFY] [index.html](file:///c:/Users/Nikhil/.gemini/antigravity/scratch/android_game/index.html)
- Update `<title>` to "Snake Game".
- Ensure viewport meta tag disables zooming for a native app feel.

#### [MODIFY] [style.css](file:///c:/Users/Nikhil/.gemini/antigravity/scratch/android_game/src/style.css)
- Reset margins/padding.
- Set `canvas` to full screen block.
- Disable touch actions on body to prevent scrolling/zooming gestures interfering with game controls.

### Game Logic
#### [MODIFY] [main.js](file:///c:/Users/Nikhil/.gemini/antigravity/scratch/android_game/src/main.js)
- Clear existing runner code.
- Initialize the `Game` class.
- Handle window resize events to keep canvas full screen.

#### [NEW] [Game.js](file:///c:/Users/Nikhil/.gemini/antigravity/scratch/android_game/src/game/Game.js)
- Main game loop (using `requestAnimationFrame`).
- Manages state (Playing, GameOver).
- Orchestrates `Snake`, `Food`, and `Renderer`.

#### [NEW] [Snake.js](file:///c:/Users/Nikhil/.gemini/antigravity/scratch/android_game/src/game/Snake.js)
- Class `Snake`:
    - Properties: `segments` (array of coordinates), `direction`, `nextDirection`.
    - Methods: `update()`, `draw(ctx)`, `grow()`, `checkCollision(bounds)`.

#### [NEW] [Food.js](file:///c:/Users/Nikhil/.gemini/antigravity/scratch/android_game/src/game/Food.js)
- Class `Food`:
    - Properties: `position`.
    - Methods: `spawn(bounds, snakeSegments)`, `draw(ctx)`.

#### [NEW] [Input.js](file:///c:/Users/Nikhil/.gemini/antigravity/scratch/android_game/src/game/Input.js)
- keydown listeners (Arrow keys).
- Touch start/move/end listeners (Swipe detection for Android).

## Verification Plan

### Automated Tests
- None (Visual Game).

### Manual Verification
1.  **Start Game**: Run `npm run dev`.
2.  **Browser Test**: Open the localhost URL.
3.  **Gameplay**:
    -   Verify the snake moves automatically.
    -   Use **Arrow Keys** to change direction.
    -   Use **Mouse/Touch Swipes** to change direction (simulate Android swipe).
    -   Verify snake grows when hitting food.
    -   Verify game resets or shows Game Over when hitting self.
