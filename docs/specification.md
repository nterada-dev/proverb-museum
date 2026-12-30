# Proverb Museum — Game Specification

## 1. Project Overview

**Proverb Museum** is a browser-based escape room game inspired by English proverbs.

The player explores a classical European art museum, solves puzzles based on paintings, collects words, and unlocks new areas.

The game is designed to help players become familiar with English proverbs through visual storytelling and interactive word puzzles.

### Technology Stack

- Frontend: React
- Language: TypeScript
- Build tool: Vite
- Hosting: AWS S3 + CloudFront
- Infrastructure: AWS CloudFormation
- Save data: Browser localStorage

No backend or database is required for the initial version.

---

## 2. Repository Structure

```text
proverb-museum/
├── .codex/
│   └── config.toml
├── .devcontainer/
│   └── devcontainer.json
├── frontend/
│   ├── public/
│   │   └── assets/
│   └── src/
├── infra/
│   └── cloudformation/
│       └── template.yaml
├── docs/
│   └── specification.md
├── .gitignore
├── LICENSE
└── README.md
```

---

## 3. General Design

### 3.1 Game Viewport

The game is displayed inside a centered game viewport on a normal webpage.

- Reference resolution: 1280 × 720 pixels
- Aspect ratio: 16:9
- Maximum size: 1280 × 720 pixels
- The viewport should scale down proportionally when the browser window is smaller.
- The aspect ratio must always be maintained.
- Images must not be distorted.
- The game viewport should be centered horizontally and vertically where possible.
- The area outside the game viewport should have a dark background.

The webpage itself should remain simple and unobtrusive.

### 3.2 Responsive Scaling and Coordinate System

The game uses a fixed internal coordinate system based on 1280 × 720 pixels.

When the browser viewport becomes smaller, the entire game viewport must scale down proportionally while maintaining its 16:9 aspect ratio.

Implementation requirements:

- Use a single game container with a fixed internal size of 1280 × 720 pixels.
- Scale the entire game container uniformly using CSS transforms or an equivalent approach.
- Calculate the scale factor based on the available browser width and height.
- Never scale the width and height independently.
- All game elements, including backgrounds, paintings, doors, plaques, buttons, and clickable areas, must use the same internal coordinate system.
- Clickable areas must remain correctly aligned with their corresponding visual elements after scaling.
- Mouse and pointer coordinates must be handled correctly when the game viewport is scaled.
- The game must not exceed the available browser viewport.
- Do not introduce a separate mobile layout in the initial version.

The scale factor should be the smaller of the available width ratio and available height ratio.

For example, if the available area is 960 × 600 pixels, the game should scale to 960 × 540 pixels.

### 3.3 Website Layout

The page contains:

- Header: `PROVERB MUSEUM`
- Subtitle: `A JOURNEY THROUGH ENGLISH PROVERBS`
- Centered game viewport
- Footer: `© 2026 Proverb Museum`

The game should be the main focus of the page.

### 3.4 Visual Style

The overall atmosphere should resemble a classical European art museum.

Visual elements:

- Stone walls
- Dark wooden floors
- Ornate gold picture frames
- Brass plaques
- Warm museum lighting
- Dark, elegant colors
- Classical serif typography

Use a font such as Cinzel for titles and proverb inscriptions.

The visual design should feel elegant, atmospheric, and slightly mysterious.

---

## 4. Title Screen

The title screen is the first screen displayed when the game starts.

### Elements

- Museum interior background
- Game title: `PROVERB MUSEUM`
- Subtitle: `A JOURNEY THROUGH ENGLISH PROVERBS`
- `NEW GAME` button
- `CONTINUE` button
- Copyright text

### Behavior

**NEW GAME**

- Starts a new game.
- If existing save data is present, display a confirmation dialog before overwriting it.
- After confirmation, reset the game progress and enter the gallery.

**CONTINUE**

- Loads the saved game.
- If no valid save data exists, the button must be disabled.

---

## 5. Game Progression

The game consists of the following areas:

1. Title Screen
2. First Gallery
3. Inner Room
4. Ending

The player solves three painting puzzles in the first gallery to collect words.

The collected words are used to unlock the door to the inner room.

In the inner room, the player solves one final puzzle using the available inventory.

The final puzzle has three possible correct answers, each leading to a different ending.

---

## 6. First Gallery

### 6.1 Gallery Design

The first gallery is a classical European art museum room containing:

- Three paintings
- One locked door
- Brass plaques below the paintings
- Left and right navigation arrows

The player explores the gallery by clicking the navigation arrows.

Each viewpoint should face its target directly.

Use prepared background images for each viewpoint rather than implementing free movement or 3D navigation.

Transitions between viewpoints should use a subtle slide or fade animation lasting approximately 0.2–0.3 seconds.

### 6.2 Gallery Viewpoints

There are four viewpoints.

| Current View | Left Navigation | Right Navigation |
|---|---|---|
| Painting 1 | Painting 2 | Painting 3 |
| Painting 2 | Locked Door | Painting 1 |
| Painting 3 | Painting 1 | Locked Door |
| Locked Door | Painting 3 | Painting 2 |

The navigation arrows should be positioned consistently.

### 6.3 Painting Interaction

When the player clicks a painting:

- Open the corresponding puzzle modal.
- Keep the gallery visible in the background.
- Apply a dark overlay behind the modal.
- Prevent interaction with the gallery while the modal is open.

When the player closes the modal, return to the previous gallery viewpoint.

After a painting puzzle has been solved:

- The painting remains viewable.
- Its brass plaque displays the completed proverb.
- The player can reopen the painting to review it.
- The puzzle should remain marked as cleared.

### 6.4 Locked Door

Before obtaining the key:

- Clicking the door displays the message: `This door is locked.`

After obtaining the key:

- Clicking the door plays a key-turn sound.
- The door changes to an image showing it slightly open.
- Clicking the open door again enters the inner room.

The unlocked state must be saved.

---

## 7. Painting Puzzles

### 7.1 Puzzle Modal

When the player clicks a painting, a puzzle modal appears over the gallery screen.

The gallery remains visible in the background, with a dark overlay to focus attention on the puzzle.

The modal should have a clear visual separation from the gallery while maintaining the classical museum aesthetic.

### 7.2 Modal Layout

Use a consistent two-column layout for all painting puzzle modals.

**Left column:**

- Large painting image, including its frame where appropriate.
- Brass plaque positioned directly below the painting.
- Empty or filled word slots displayed on the plaque.

**Right column:**

- Inventory word tiles.
- `PREV` and `NEXT` buttons.
- Page indicator.
- `RESET` button.

A `CLOSE` button should be placed in the modal header, preferably in the upper-right corner.

The painting image and answer slots should be the main visual focus of the left column.

The inventory should be clearly separated from the painting area.

Do not display explanatory labels such as `BRASS PLAQUE` above the plaque. The plaque should look like a natural part of the museum environment.

### 7.3 Word Slots

- All word slots must have the same width and height.
- Slots should be arranged in a consistent grid or horizontal sequence, depending on the available space.
- Text should be centered vertically and horizontally.
- Long words should use a smaller font size when necessary to fit inside a slot.
- Placing a word must not change the slot dimensions.
- Empty slots should be visually distinguishable from filled slots.
- Filled slots should use a subtle brass or gold visual treatment.

The same slot design should be used in the final puzzle.

### 7.4 Word Placement

- Click an inventory word tile, then click a slot to place the word.
- Drag and drop is not required.
- Word tiles are reusable and are not consumed.
- The same word can be used multiple times.
- Changing inventory pages does not clear placed words.
- `RESET` clears all placed words.
- Individual slots may optionally be cleared by clicking them.
- The puzzle is considered solved only when all slots contain the correct words in the correct order.

### 7.5 Inventory

The initial inventory contains the following words:

```text
A
ACTIONS
AN
AND
BIRD
BOILS
CATCHES
CRY
DON'T
IS
ISLAND
LOUDER
MAN
MILK
NEVER
NO
OVER
POT
RACE
SLOW
SPEAK
STEADY
THAN
THE
THE
THE
WATCHED
WINS
WORDS
WORM
```

Duplicate words are intentional.

For simplicity, word tiles are reusable. The player does not need to manage the number of copies of each word.

### 7.6 Inventory Layout

- Sort words alphabetically.
- Display 12 words per page.
- Use a 3-column × 4-row layout.
- Provide `PREV` and `NEXT` buttons.
- Display the current page and total number of pages.

Example:

`PAGE 1 / 3`

The number of pages should be calculated from the inventory size.

### 7.7 Brass Plaque

The brass plaque is displayed directly below the painting.

- Initially, it contains empty word slots.
- The player fills the slots to complete the proverb.
- When the correct answer is entered, the plaque displays the completed proverb.
- The completed proverb should have a subtle glowing or engraved effect.

The plaque text must be rendered using HTML/CSS rather than being baked into the image.

Do not display a separate `BRASS PLAQUE` heading or label.

### 7.8 Painting 1 — Tortoise and Hare

**Visual concept:**

A classical oil painting depicting a tortoise and a hare competing in a race.

The composition should clearly communicate the race and the contrast between the two animals.

**Correct answer:**

`SLOW AND STEADY WINS THE RACE`

**Reward:**

`EARLY`

### 7.9 Painting 2 — Early Bird

**Visual concept:**

A classical oil painting depicting a bird catching a worm early in the morning.

**Correct answer:**

`THE EARLY BIRD CATCHES THE WORM`

**Reward:**

`SPILT`

### 7.10 Painting 3 — Spilled Milk

**Visual concept:**

A classical still-life painting depicting spilled milk, such as an overturned jug or glass with milk spread across a table.

**Correct answer:**

`DON'T CRY OVER SPILT MILK`

**Reward:**

`KEY`

### 7.11 Puzzle Completion

When the player enters the correct answer:

- Play a success sound.
- Display a success animation.
- Show a message indicating that the puzzle has been solved.
- Add the reward word to the inventory.
- Update the painting's plaque.
- Save the game progress.

Each painting can only reward its word once.

---

## 8. Inner Room

### 8.1 Entering the Room

The inner room becomes accessible after the player obtains the `KEY`.

The room should have a visual style distinct from the first gallery.

It contains:

- A large final door positioned as the main focal point.
- A navigation arrow to return to the first gallery.

The final door should be visible from the main viewpoint of the room.

Clicking the return arrow takes the player back to the locked-door viewpoint in the first gallery.

### 8.2 Final Door Interaction

Clicking the final door opens the final puzzle modal.

Before the modal opens, the player should see the entire inner room and the final door as part of the environment.

The door should be large and visually prominent, not displayed as a small thumbnail.

The final door may have a brass plaque or decorative details, but no puzzle slots or inventory tiles should be visible in the room itself.

### 8.3 Final Puzzle Modal

Use the same two-column layout as the painting puzzle modals.

**Left column:**

- Large image of the final door.
- Brass plaque positioned below the door image.
- Exactly five word slots.

**Right column:**

- Inventory word tiles.
- `PREV` and `NEXT` buttons.
- Page indicator.
- `RESET` button.

A `CLOSE` button should be placed in the modal header.

The final door image should be displayed prominently, not as a small thumbnail.

The modal should reuse the same layout and interaction components as the painting puzzles wherever practical.

### 8.4 Valid Answers

The player must arrange five words to form one of three valid proverbs.

**Ending 1**

`ACTIONS SPEAK LOUDER THAN WORDS`

**Ending 2**

`A WATCHED POT NEVER BOILS`

**Ending 3**

`NO MAN IS AN ISLAND`

The puzzle should validate the answer only after all five slots have been filled.

If the answer is incorrect, display an error message.

If the answer is correct:

- Play a door-opening sound.
- Display an animation of the final door opening.
- Transition to the corresponding ending using a white fade.

Each valid answer must lead to its own distinct ending.

---

## 9. Endings

There are three possible endings.

Each ending should display a visual scene representing the meaning of the proverb.

The scene may be implemented using a static image, a short video, or a GIF.

Display the following information:

- Ending visual
- English proverb
- Japanese translation
- `END` button

### Ending 1

**Proverb:**

`Actions speak louder than words`

**Japanese:**

行動は言葉よりも雄弁である。

### Ending 2

**Proverb:**

`A watched pot never boils`

**Japanese:**

待っている時間はなかなか過ぎない。

### Ending 3

**Proverb:**

`No man is an island`

**Japanese:**

人は一人では生きていけない。

### Ending Behavior

- Record which endings the player has viewed.
- Allow the player to replay the game and discover other endings.
- Clicking `END` returns to the title screen.
- Preserve ending history in the save data.

---

## 10. Save System

Use browser localStorage for saving game progress.

No user account or backend is required.

### 10.1 Saved Data

Save the following information:

- Game started status
- Cleared paintings
- Acquired reward words
- Key possession
- Inner door unlocked status
- Viewed endings

Partial puzzle inputs do not need to be saved in the initial version.

### 10.2 Save Timing

Save data after major events:

- Starting a new game
- Solving a painting puzzle
- Obtaining a reward word
- Unlocking the inner door
- Viewing an ending

### 10.3 Save Data Version

Include a version field in the save data.

This allows the save format to be updated in future versions.

### 10.4 New Game

When the player starts a new game while existing save data is present:

- Display a confirmation dialog.
- If confirmed, reset the existing progress.
- If canceled, return to the title screen without changing the save data.

### 10.5 Continue

- Load the saved progress.
- Restore cleared paintings, acquired words, key possession, door state, and ending history.
- If the save data is missing or invalid, disable `CONTINUE`.

---

## 11. Animation and Sound

Use subtle animations and sound effects to improve immersion.

### Animations

- Gallery viewpoint transitions: approximately 0.2–0.3 seconds
- Puzzle modal opening and closing
- Correct answer feedback
- Brass plaque glow effect
- Door unlocking
- Final door opening
- White fade before the ending

### Sound Effects

Potential sound effects:

- Button click
- Painting puzzle opened
- Correct answer
- Item acquired
- Door unlocking
- Door opening

Sound should not be intrusive.

Provide a way to mute sound effects if practical.

---

## 12. Development Scope

The initial version should remain small and manageable.

### Included

- PC browser support
- Title screen
- First gallery with four viewpoints
- Three painting puzzles
- Word inventory
- Reusable two-column puzzle modal
- Key collection and door unlocking
- Inner room with final door
- Final puzzle with three valid answers
- Three endings
- localStorage save system
- Basic animations and sound effects

### Out of Scope

- Mobile support
- 3D environments
- Free movement
- Backend
- Database
- User accounts
- Online rankings
- Cloud save synchronization
- Achievements
- Multiple language settings

---

## 13. Development Phases

Implement the game incrementally.

### Phase 1 — Foundation and Title Screen

- Set up the React application.
- Establish the game viewport and overall layout.
- Implement the title screen.
- Implement `NEW GAME` and `CONTINUE` buttons.
- Add basic screen transition handling.
- Implement responsive scaling of the 1280 × 720 game viewport.

### Phase 2 — Gallery Exploration

- Implement the first gallery.
- Create the four gallery viewpoints.
- Implement left/right navigation.
- Add painting and door interactions.
- Implement basic viewpoint transitions.
- Ensure all clickable areas remain aligned after viewport scaling.

### Phase 3 — Painting Puzzles

- Implement the reusable two-column puzzle modal.
- Implement the painting image and brass plaque layout.
- Implement equal-sized word slots.
- Implement word inventory tiles.
- Implement inventory pagination.
- Implement word placement and reset.
- Add the three painting puzzles.
- Implement puzzle completion and reward collection.

### Phase 4 — Progression and Inner Room

- Implement key possession.
- Implement door unlocking.
- Implement the inner room and final door.
- Reuse the puzzle modal for the final door.
- Implement the five-slot final puzzle.
- Implement validation for all three valid answers.

### Phase 5 — Endings and Save System

- Implement the three endings.
- Implement ending history.
- Implement localStorage save and load.
- Implement `CONTINUE` and `NEW GAME` behavior.

### Phase 6 — Polish and Testing

- Improve visual quality.
- Add sound effects and animations.
- Test all puzzle answers.
- Test game progression.
- Test save and load behavior.
- Test scaling at different browser viewport sizes.
- Verify that clickable areas remain aligned with visual elements after scaling.

---

## 14. Acceptance Criteria

The initial version is considered complete when:

1. The title screen is displayed correctly.
2. The player can start a new game.
3. The player can navigate between all four gallery viewpoints.
4. Clicking a painting opens its puzzle modal.
5. The gallery remains visible behind the puzzle modal.
6. The painting puzzle modal uses a two-column layout.
7. The painting image and answer slots appear in the left column.
8. The inventory appears in the right column.
9. All word slots have the same dimensions.
10. The player can place words into slots.
11. The player can switch inventory pages without losing placed words.
12. The player can reset the puzzle.
13. All three painting puzzles can be solved.
14. Each solved painting rewards the correct word only once.
15. The player can unlock the door using the key.
16. The player can enter and leave the inner room.
17. The final door is displayed prominently in the inner room.
18. Clicking the final door opens the final puzzle modal.
19. The final puzzle modal uses the same two-column layout.
20. The final puzzle has exactly five equal-sized word slots.
21. The final puzzle accepts all three valid answers.
22. Each valid answer leads to the correct ending.
23. The player can return to the title screen.
24. Game progress is saved and restored correctly.
25. The game viewport maintains its 16:9 aspect ratio.
26. The game viewport scales down proportionally when the browser viewport becomes smaller.
27. All clickable areas remain correctly aligned after scaling.
28. The game works in a desktop browser without requiring a backend.

