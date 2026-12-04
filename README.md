# Last Light: Nord Station

A browser puzzle about restoring power to a polar station after a storm. Repair 48 sectors across four facilities, or tackle a separate daily circuit. The first call lets you choose whether to restore heat or radio contact first. The other repair follows immediately.

## Play locally

Open `index.html` in a browser. The standalone game works without a server or an internet connection. Russian and English are available in the header. Music begins after the first gameplay interaction when sound is enabled.

Rotate modules to route power from the reactor to the antenna through every relay. Some sectors require relays in numerical order, freeze modules in place, link rotations through matching letters, or cap the load on a circuit.

In dual-circuit sectors, each reactor must power its own receiver through its own relays. A powered module cannot rotate. If turning a linked pair affects both circuits, switch off both breakers. Combining circuits or feeding the wrong terminal causes a fault. Turn both breakers on to verify the repair. Diagnostics identifies a module, its remaining turns, and any breakers to switch off.

## Controls and progress

Use Tab to enter the board, the arrow keys to select a module, and Space or Enter to rotate it. Undo restores the previous layout, breaker state, and move count, including after restarting an unfinished attempt. The game saves each sector separately and retains up to 32 actions for an unfinished attempt. The sector map shows interrupted attempts, best ratings, and campaign progress.

The daily puzzle retains the best move count for the current UTC date. If the game stays open past midnight UTC, select Daily puzzle again to load the new circuit.

## Development

Run `node tests/browser-smoke.cjs <path-to-Chrome>` to test the campaign, daily generation, local saves, undo, and the interface at three viewport sizes. The suite uses temporary browser profiles. See [DEVELOPMENT_PLAN.md](DEVELOPMENT_PLAN.md) for iteration notes and known verification gaps.

`build-yandex.py` is the existing optional packaging script. Platform integration is currently outside the active development scope.

The station illustration was generated with ImageGen. Separate light masks illuminate the windows as the facilities come back online.

## Copyright

All rights reserved. See [COPYRIGHT.md](COPYRIGHT.md) for the rights notice.
