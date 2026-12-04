# Development plan for Last Light: Nord Station

## Scope and current state

The standalone browser game has a 48-sector campaign across four facilities, two opening repair orders, and deterministic daily dual-circuit puzzles. Board art uses canvas and sound uses Web Audio. Platform work is on hold. The active scope is gameplay, interface, stability, and local verification.

## Iteration 1. Gameplay and save audit

- Added separate saves for campaign sectors and migrated the old single-slot format. Position validation checks the joint rotation of paired modules.
- Fixed hints and star calculations for pairs with a symmetric member. Added breaker highlighting and arrow-key navigation.
- Ran the full 48-sector campaign in headless Chrome at 1280 × 800 and 780 × 720, including both opening orders. Fixed an old width cap that reduced tile size at 320 × 700 and reran all three viewports.

## Iteration 2. Controls and campaign feedback

- Added undo for rotations, breaker switches, and hints that change the board. The undo history was initially scoped to the current visit.
- The map and campaign finale report completion and total stars. Reselecting the daily mode after midnight UTC opens the new puzzle.
- Moved the station art below the dual-circuit console on narrow screens. Verified that the breakers, board, and diagnostics fit at 320 × 700.
- Solved four daily layouts through the interface and validated daily generation for all 365 dates of 2026. Checked reduced motion, localization, and saved breaker states on a fresh page.

## Iteration 3. Replay and platform events

- Marked interrupted attempts on the map, made an unfinished restart reversible, and added a distinct Replay action after victory.
- Retained the daily best move count. A powered circuit with reversed relay order now identifies the affected breaker and explains the fault.
- Fixed the order of the platform ready and gameplay events. Local simulations covered pause, resume, rewarded hints, and navigation after an ad error. A real platform session was outside the verification performed.
- Chrome passed the full suite at three sizes. Edge passed the same sizes before the final relay-order feedback change.

## Iteration 4. Onboarding and keyboard flow

- Sector 4 guides the player through isolating both circuits, assembling the routes, and switching the breakers back on. Circuit terminals and relays carry I and II labels independent of color.
- The opening highlight remains visible if the player experiments with other modules. Keyboard focus advances to the opening repair choice, the next action, or the new board.
- Verified every onboarding stage in Chrome and inspected the 320-pixel training console screenshot. The 2026 daily seeds yielded 331 unique route pairs before geometric transformations.

## Iteration 5. Recoverable attempts and accessible state

- Persisted up to 32 undo actions per unfinished attempt. Older saves still open, and corrupt history is discarded independently of the current board.
- Kept the restart reversible through repeated presses on a fresh board. A storage error shows a notice while the current session remains playable. A successful write clears it.
- Exposed board coordinates, connector directions, live state, and diagnostic marks in accessible names. Tested keyboard focus after the last undo and after a winning hint.
- Chrome passed all three viewports, including reload and undo, damaged history, and recovery after a simulated storage failure.

## Iteration 6. Early campaign pacing and sound feedback

- Measured the built-in solution paths before changing the early campaign. Sector 4 required 5 rotations and sector 7 jumped to 24.
- For new attempts, sectors 7 and 15 now require 13 and 22 rotations along the built-in routes instead of 24 and 28. Existing saves on the previous layouts retain those layouts and their positions. These counts describe the built-in solutions and do not measure human solving time.
- Added distinct sounds for cross-feed and overload. A fault takes priority over an ordinary relay tone, and muting immediately silences active notes.
- The Chrome suite passed all 48 sectors and both opening branches on three viewport sizes. Tests covered old layout saves, the new rotation counts, generated fault feedback, Web Audio initialization, and muting. Actual listening on a physical device remains unverified.
- A separate headless Firefox run passed the same in-page game assertions at 1000 × 800 and 320 × 700. The fresh-page reload check remains covered by the Chrome suite.

## Opening and storefront research

The opening hook asks which system should get reserve power first, heating or radio. Candidate storefront images include the dark station with the repair premise and the first repair choice. For a future playtest, record how many players reach the choice and complete both repairs, and measure play sessions longer than one and three minutes and return on the next day. These retention metrics have not been collected.

## Next checks

1. Observe first-time players through sector 4 and compare solving times around sectors 7–15. Check whether the difficulty stays engaging in the final run of dual-circuit boards.
2. Run the opening, undo flow, and daily puzzle on a physical phone in portrait and landscape, including audio playback and interruptions.
3. Check announcements with a real screen reader and verify the full save and reload flow in Firefox and on mobile Safari.
