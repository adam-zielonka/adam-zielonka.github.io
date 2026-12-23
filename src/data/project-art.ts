export type ProjectArt = {
  description: string;
  drawing: string;
};

export const projectArt = {
  "server-status": {
    description:
      "A server dashboard with CPU and memory bars and a resource history chart",
    drawing: String.raw` .----------------------.
 | [o] CPU [||||......] |
 | [o] RAM [|||||||...] |
 |----------------------|
 |     /\      /\       |
 | ___/  \____/  \___   |
 '----------------------'
         [ online ]`,
  },
  questions: {
    description:
      "An exam sheet with multiple-choice answers and saved progress",
    drawing: String.raw` .----------------------.
 |    EXAM PRACTICE     |
 |                      |
 |  [x] Answer A        |
 |  [ ] Answer B        |
 |  [ ] Answer C        |
 |  progress [|||||..]  |
 '----------------------'`,
  },
  soma: {
    description:
      "A body silhouette with marked regions beside a list of emotions",
    drawing: String.raw` .----------------------.
 |   SOMA / BODY MAP    |
 |                      |
 |     O     [joy]      |
 |   /[+]\   [anger]    |
 |     |     [sadness]  |
 |    / \    [compare]  |
 '----------------------'`,
  },
  "game-of-life": {
    description:
      "A Game of Life glider evolving from one generation to the next",
    drawing: String.raw`  CONWAY'S GAME OF LIFE

. O . . .       . . . . .
. . O . .       O . O . .
O O O . .  -->  . O O . .
. . . . .       . O . . .
. . . . .       . . . . .
    n             n + 1`,
  },
  portfolio: {
    description: "A terminal window with whoami and projects commands",
    drawing: String.raw` .----------------------.
 | o o o    portfolio   |
 |----------------------|
 | ~ > whoami           |
 | Adam Zielonka        |
 | ~ > projects         |
 | _                    |
 '----------------------'`,
  },
  "frontend-tutorial": {
    description: "Two programming books about React components and MobX stores",
    drawing: String.raw`   _________ _________
  / React  /|  MobX  /|
 /________/ |_______/ |
 | <App/> | | store | |
 |        | /       | /
 |________|/|_______|/

     LEARN + BUILD`,
  },
  "unit-converter": {
    description:
      "A unit converter turning one metre into one hundred centimetres",
    drawing: String.raw` .----------------------.
 |   UNIT CONVERTER     |
 |                      |
 |   1 m  ->  100 cm    |
 |                      |
 |   [7] [8] [9] [+]    |
 |   [4] [5] [6] [=]    |
 '----------------------'`,
  },
  paintaz: {
    description: "A painted mountain landscape on an easel with a paintbrush",
    drawing: String.raw` .--------------------.
 |    /\         .    |
 |   /  \   /\        |
 |  /____\ /__\       |
 '--------------------'
       /      \     //
      /        \   //
                   \/`,
  },
  "dos-pascal-docker": {
    description:
      "Pascal source compiled inside Docker and DOSBox into an executable that runs in a browser",
    drawing: String.raw`       [ .PAS ]
           |
 .----------------------.
 |  Docker + DOSBox     |
 |    Turbo Pascal      |
 '----------------------'
           |
   .EXE -> [ browser ]`,
  },
  "analytic-hierarchy-process": {
    description:
      "A decision split into weighted criteria that produce a ranking of alternatives",
    drawing: String.raw`       [ DECISION ]
          /   \
    [cost]   [quality]
       \       /
        [ AHP ]
           |
     1. A  [|||||||]
     2. B  [||||   ]`,
  },
  tiles: {
    description:
      "Four dashboard tiles for planning, transfers, picking and posting",
    drawing: String.raw`.----------. .----------.
| PLAN     | | TRANSFER |
|    12    | |    08    |
'----------' '----------'
.----------. .----------.
| PICK     | | POST     |
|    05    | |    03    |
'----------' '----------'`,
  },
  "mobx-example": {
    description:
      "An action updates an observable counter, which updates its view",
    drawing: String.raw`     [ action: +1 ]
            |
            v
    .---------------.
    |   count = 1   |
    '---------------'
            |
       [ view: 1 ]`,
  },
  deska: {
    description: "Breakout-style bricks above a ball and a paddle",
    drawing: String.raw` .----------------------.
 | [] [] [] [] [] [] [] |
 | [] [] [] [] [] [] [] |
 |             .        |
 |           o          |
 |                      |
 |        ======        |
 '----------------------'`,
  },
  saper: {
    description: "A Minesweeper board with numbered clues and two mines",
    drawing: String.raw`  +---+---+---+---+
  | 1 | 1 | 1 |   |
  +---+---+---+---+
  | 1 | * | 2 | 1 |
  +---+---+---+---+
  | 1 | 2 | * | 1 |
  +---+---+---+---+
       MINESWEEPER`,
  },
  tetris: {
    description: "A falling T-shaped tetromino above a stack of blocks",
    drawing: String.raw`   |      []        |
   |    [][][]      |
   |                |
   |                |
   |[][]    []      |
   |[][][][][][][]  |
   +----------------+
         TETRIS`,
  },
  statki: {
    description:
      "A battleship above water and a coordinate grid with hits and misses",
    drawing: String.raw`          |>
       ___|____
   ___/  [] [] \___
  /________________\
 ~~~ ~~~ ~~~ ~~~ ~~~
      A  B  C  D
   1  .  X  .  .
   2  .  X  .  O`,
  },
  pan: {
    description:
      "Three overlapping playing cards showing an ace, king and queen",
    drawing: String.raw` .------.
 | A    |------.
 |  /\  | K    |------.
 |  \/  |  <>  | Q    |
 |    A |      |  ()  |
 '------|    K |      |
        '------|    Q |
               '------'`,
  },
  chinczyk: {
    description:
      "A Ludo board with four groups of pieces, a route to the centre and a die",
    drawing: String.raw` [o o] . . . [x x]
 [o o] . + . [x x]
   . . . . . . .
 . . . [>] . . . .
   . . . . . . .
 [* *] . + . [# #]
 [* *] . . . [# #]
       [:::] 6`,
  },
  tysiac: {
    description:
      "A king and queen of the same suit beside a score sheet climbing to 1000",
    drawing: String.raw` .-----.-----.  .-------.
 | K   | Q   |  | SCORE |
 |  <> |  <> |  |-------|
 |     |     |  |   120 |
 |   K |   Q |  |   340 |
 '-----'-----'  |   620 |
  marriage 100  |  1000 |
                '-------'`,
  },
  "klasyczna-tarcza": {
    description:
      "A watch screen with cut corners, hands at ten past ten, the moon in a round window and the date along the corners",
    drawing: String.raw`   .--------------.---.
  / STY    12     ( C )|
 /           /    '---'|
|  10     \ /       2  |
| 9        o         3 |
|                      |
|  8                4  |
 \ PN  7   6   5  30  /
  '------------------'`,
  },
  skryba: {
    description:
      "A quill writing the first chapter on a page, above a line of saved versions",
    drawing: String.raw` .----------------.    .
 |  CHAPTER ONE   |   /|
 |                |  //|
 | ~~~~~~~~~~~~~  | ///
 | ~~~~~~~~~~     |//'
 | ~~~~~~~~~~~~~  /'
 | ~~~~~~~ _____.'|
 '----------------'
   v1 --- v2 --- v3`,
  },
} satisfies Record<string, ProjectArt>;
