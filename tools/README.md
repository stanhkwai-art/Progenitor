# 工具 Tools

- 自動試玩 Automated player：`cd tools && node bot.js 16 spa`（局數 games；業務 line：`spa car sw chp ai`）
- 畫圖 Art：喺 `art/` 裝 `three` 同 `playwright-core`，要有 Chrome 同 Python Pillow。`node render2.js` 畫圖，`python3 pack2.py` 砌成 `sprites.webp` 同 `sprites.json`。
  Install `three` and `playwright-core` in `art/`; Chrome and Python Pillow are needed. `node render2.js` renders and `python3 pack2.py` packs.
- 頭像 Portraits：`avatars.mjs` 要 needs `@dicebear/core` 同 and `@dicebear/personas`。
