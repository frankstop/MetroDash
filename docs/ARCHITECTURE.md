# Architecture

```mermaid
flowchart TD
  App[GameApp state coordinator] --> Loop[Fixed-step game loop]
  App --> Input[InputManager]
  App --> Audio[AudioManager]
  App --> Save[SaveManager]
  App --> UI[DOM menu and HUD]
  Loop --> Run[RunSession simulation]
  Run --> Data[Chunks, missions, obstacles]
  Run --> Scene[GameScene renderer]
  Scene --> Pools[Render object pools]
  Scene --> Three[Three.js WebGL]
```

`RunSession` owns deterministic player, collision, score, power-up, mission, and chunk state. `GameScene` reads snapshots and renders them without owning game rules. UI updates do not drive per-frame simulation. Input, audio, save data, and install behavior are independent services.

The loop clamps slow frames to 50 ms and advances gameplay in 1/120-second steps. Coins and obstacles are pooled in the renderer. Track geometry is prebuilt and recycled.
