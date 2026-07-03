# Test plan

## Automated

- Fixed-step run advances distance and score.
- Lane input remains inside the three-lane bounds.
- Hoverboard inventory cannot be double-consumed while active.
- Difficulty speed stays within its cap.
- TypeScript production build succeeds.
- PWA service worker and manifest are emitted.

## Manual acceptance

- Start, play, pause, resume, crash, results, replay, and menu loops.
- Keyboard: arrows/WASD/Space/Shift/Escape.
- Touch: four buttons, swipe directions, double-tap board.
- Jump clears low obstacles; roll clears high gates; lane changes avoid blocks and trains.
- Coin and power-up feedback changes HUD and audio.
- High score, coins, XP, unlocks, and settings persist after reload.
- Music/SFX sliders, reduced motion, screen shake, contrast, left-hand, and tap-control settings apply.
- Desktop and portrait mobile layouts contain no clipped controls.
- Production build works offline after one successful load.
