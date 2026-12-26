---
title: "GraphDLC"
summary: "Performance and quality-of-life mod for Logic Arrows with an optimized simulation engine, debugging tools, dark theme, and design utilities."
---

A performance-focused mod for Logic Arrows featuring an optimized simulation engine, advanced debugging tools, and convenient utilities for logic design.

Supports Chromium-based browsers, Firefox, Tampermonkey, and Via Browser. Mod settings are available in the in-game Settings menu.

## Features

- **Dark theme**
- **Ring-based RAM optimization**
- **Additional speed modes**
- **Consistent TPS regardless of FPS**
- **Current tick counter next to FPS**
- **Relative tick counter** — toggle by clicking the FPS display
- **Improved save system**
- **Steam save import** — paste saves directly from the Steam version
- **Debug modes** — highlight unused arrows
- **Toggle arrows on/off** — `P` / `Shift+P`
- **Path autorouting** — `RMB`
- **Path highlighting / pinning** — `Alt` / `Alt+LMB`
- **Select path nodes** — `Ctrl+Alt+LMB`
- **Move selected arrows** — `Ctrl+LMB`
- **Tiled paste** — `Ctrl+LMB` / `Ctrl+Shift+LMB`
- **Select all arrows** — `Ctrl+A`
- **Tick rollback** — `Shift+Enter`
- **Breakpoints** — automatic pause when a signal reaches two opposing blockers
- **Screenshot / video recording** — `L` / `Shift+L`

## Benchmarks

20 FPS, experimental native engine with paths:

| Map                                                                                                                                    |     Vanilla |       GraphDLC |     Speedup |
| -------------------------------------------------------------------------------------------------------------------------------------- | ----------: | -------------: | ----------: |
| <a href="https://logic-arrows.io/map-computer" target="_blank" rel="noopener noreferrer">Chubrik's Computer Running Game of Life ↗</a> |    ~570 TPS | ~6,600,000 TPS | **12,000x** |
| <a href="https://logic-arrows.io/map-cz9Xil8p" target="_blank" rel="noopener noreferrer">Benchmark ↗</a>                               | ~40,000 TPS | ~1,500,000 TPS |     **38x** |
