/* Offline browser wrapper for the adjacent T-77 pack.json. */
globalThis.ArcadeArt = {
 "pack": "arcade-fishing",
 "version": 1,
 "status": "ready",
 "canvas": [
  272,
  480
 ],
 "scaling": "nearest-neighbour",
 "safeArea": [
  8,
  64,
  264,
  432
 ],
 "conventions": {
  "bounds": "[left, top, right, bottom] in frame pixels, right and bottom exclusive",
  "anchors": "[x, y] pixel in the frame, from its top left",
  "pivot": "put this frame pixel on the fish's game position; it is the centre of the suggested hitbox",
  "strips": "frames are side by side in one row, all the same size"
 },
 "layers": {
  "1": "water",
  "2": "far reef",
  "3": "seabed",
  "4": "fish",
  "5": "foreground plants",
  "6": "line (code) then hook; a caught fish goes just under its hook",
  "7": "effects",
  "8": "HUD (code)"
 },
 "swimArea": {
  "y": [
   135,
   390
  ],
  "note": "plants cover only x 0-40 and 232-272 below y 320"
 },
 "species": {
  "bream": {
   "points": 100,
   "frame": [
    68,
    40
   ]
  },
  "flathead": {
   "points": 140,
   "frame": [
    64,
    24
   ]
  },
  "kingfish": {
   "points": 220,
   "frame": [
    84,
    42
   ]
  }
 },
 "difficulties": "Easy, Normal, Hard and Extreme share every file. Change speed, routes and hitbox size in code; never resample a sprite.",
 "files": {
  "water.png": {
   "frame": [
    272,
    480
   ],
   "frames": 1,
   "at": [
    0,
    0
   ],
   "layer": 1,
   "reusedFrom": "lure-strike-v1/water.png"
  },
  "seabed.png": {
   "frame": [
    272,
    480
   ],
   "frames": 1,
   "at": [
    0,
    0
   ],
   "layer": 3,
   "reusedFrom": "lure-strike-v1/seabed.png",
   "floorY": 362
  },
  "plant-left.png": {
   "frame": [
    40,
    88
   ],
   "frames": 1,
   "at": [
    0,
    320
   ],
   "layer": 5,
   "reusedFrom": "lure-strike-v1/plant-left.png"
  },
  "plant-right.png": {
   "frame": [
    40,
    88
   ],
   "frames": 1,
   "at": [
    232,
    320
   ],
   "layer": 5,
   "reusedFrom": "lure-strike-v1/plant-right.png"
  },
  "reef-far.png": {
   "frame": [
    272,
    480
   ],
   "frames": 1,
   "at": [
    0,
    0
   ],
   "layer": 2
  },
  "bream-swim-left.png": {
   "frame": [
    68,
    40
   ],
   "frames": 8,
   "species": "bream",
   "state": "swim",
   "facing": "left",
   "layer": 4,
   "frameMs": 100,
   "loop": true,
   "pivot": [
    31,
    21
   ],
   "anchors": {
    "mouth": [
     2,
     20
    ]
   },
   "visibleBounds": [
    1,
    1,
    67,
    38
   ],
   "hitbox": [
    3,
    9,
    59,
    33
   ]
  },
  "bream-swim-right.png": {
   "frame": [
    68,
    40
   ],
   "frames": 8,
   "species": "bream",
   "state": "swim",
   "facing": "right",
   "layer": 4,
   "frameMs": 100,
   "loop": true,
   "pivot": [
    37,
    21
   ],
   "anchors": {
    "mouth": [
     65,
     20
    ]
   },
   "visibleBounds": [
    1,
    1,
    67,
    38
   ],
   "hitbox": [
    9,
    9,
    65,
    33
   ]
  },
  "bream-caught-left.png": {
   "frame": [
    68,
    40
   ],
   "frames": 4,
   "species": "bream",
   "state": "caught",
   "facing": "left",
   "layer": 4,
   "frameMs": 90,
   "loop": true,
   "pivot": [
    31,
    21
   ],
   "anchors": {
    "mouth": [
     2,
     20
    ]
   },
   "visibleBounds": [
    1,
    2,
    64,
    39
   ],
   "hitbox": [
    3,
    9,
    59,
    33
   ]
  },
  "bream-caught-right.png": {
   "frame": [
    68,
    40
   ],
   "frames": 4,
   "species": "bream",
   "state": "caught",
   "facing": "right",
   "layer": 4,
   "frameMs": 90,
   "loop": true,
   "pivot": [
    37,
    21
   ],
   "anchors": {
    "mouth": [
     65,
     20
    ]
   },
   "visibleBounds": [
    4,
    2,
    67,
    39
   ],
   "hitbox": [
    9,
    9,
    65,
    33
   ]
  },
  "flathead-swim-left.png": {
   "frame": [
    64,
    24
   ],
   "frames": 6,
   "species": "flathead",
   "state": "swim",
   "facing": "left",
   "layer": 4,
   "frameMs": 100,
   "loop": true,
   "pivot": [
    29,
    12
   ],
   "anchors": {
    "mouth": [
     2,
     12
    ]
   },
   "visibleBounds": [
    1,
    1,
    62,
    23
   ],
   "hitbox": [
    2,
    5,
    57,
    19
   ]
  },
  "flathead-swim-right.png": {
   "frame": [
    64,
    24
   ],
   "frames": 6,
   "species": "flathead",
   "state": "swim",
   "facing": "right",
   "layer": 4,
   "frameMs": 100,
   "loop": true,
   "pivot": [
    35,
    12
   ],
   "anchors": {
    "mouth": [
     61,
     12
    ]
   },
   "visibleBounds": [
    2,
    1,
    63,
    23
   ],
   "hitbox": [
    7,
    5,
    62,
    19
   ]
  },
  "flathead-caught-left.png": {
   "frame": [
    64,
    24
   ],
   "frames": 4,
   "species": "flathead",
   "state": "caught",
   "facing": "left",
   "layer": 4,
   "frameMs": 90,
   "loop": true,
   "pivot": [
    29,
    12
   ],
   "anchors": {
    "mouth": [
     2,
     12
    ]
   },
   "visibleBounds": [
    1,
    2,
    61,
    23
   ],
   "hitbox": [
    2,
    5,
    57,
    19
   ]
  },
  "flathead-caught-right.png": {
   "frame": [
    64,
    24
   ],
   "frames": 4,
   "species": "flathead",
   "state": "caught",
   "facing": "right",
   "layer": 4,
   "frameMs": 90,
   "loop": true,
   "pivot": [
    35,
    12
   ],
   "anchors": {
    "mouth": [
     61,
     12
    ]
   },
   "visibleBounds": [
    3,
    2,
    63,
    23
   ],
   "hitbox": [
    7,
    5,
    62,
    19
   ]
  },
  "kingfish-swim-left.png": {
   "frame": [
    84,
    42
   ],
   "frames": 8,
   "species": "kingfish",
   "state": "swim",
   "facing": "left",
   "layer": 4,
   "frameMs": 100,
   "loop": true,
   "pivot": [
    38,
    23
   ],
   "anchors": {
    "mouth": [
     4,
     24
    ]
   },
   "visibleBounds": [
    1,
    6,
    82,
    39
   ],
   "hitbox": [
    4,
    13,
    72,
    34
   ]
  },
  "kingfish-swim-right.png": {
   "frame": [
    84,
    42
   ],
   "frames": 8,
   "species": "kingfish",
   "state": "swim",
   "facing": "right",
   "layer": 4,
   "frameMs": 100,
   "loop": true,
   "pivot": [
    46,
    23
   ],
   "anchors": {
    "mouth": [
     79,
     24
    ]
   },
   "visibleBounds": [
    2,
    6,
    83,
    39
   ],
   "hitbox": [
    12,
    13,
    80,
    34
   ]
  },
  "kingfish-caught-left.png": {
   "frame": [
    84,
    42
   ],
   "frames": 4,
   "species": "kingfish",
   "state": "caught",
   "facing": "left",
   "layer": 4,
   "frameMs": 90,
   "loop": true,
   "pivot": [
    38,
    23
   ],
   "anchors": {
    "mouth": [
     4,
     24
    ]
   },
   "visibleBounds": [
    3,
    1,
    81,
    41
   ],
   "hitbox": [
    4,
    13,
    72,
    34
   ]
  },
  "kingfish-caught-right.png": {
   "frame": [
    84,
    42
   ],
   "frames": 4,
   "species": "kingfish",
   "state": "caught",
   "facing": "right",
   "layer": 4,
   "frameMs": 90,
   "loop": true,
   "pivot": [
    46,
    23
   ],
   "anchors": {
    "mouth": [
     79,
     24
    ]
   },
   "visibleBounds": [
    3,
    1,
    81,
    41
   ],
   "hitbox": [
    12,
    13,
    80,
    34
   ]
  },
  "hook.png": {
   "frame": [
    9,
    16
   ],
   "frames": 1,
   "layer": 6,
   "facing": "point-right",
   "anchors": {
    "lineTie": [
     3,
     1
    ],
    "catch": [
     4,
     12
    ]
   },
   "hitbox": [
    1,
    8,
    8,
    15
   ]
  },
  "hook-double.png": {
   "frame": [
    23,
    20
   ],
   "frames": 1,
   "layer": 6,
   "anchors": {
    "lineTie": [
     11,
     1
    ],
    "catchLeft": [
     4,
     15
    ],
    "catchRight": [
     18,
     15
    ]
   },
   "hitboxes": [
    [
     1,
     11,
     8,
     19
    ],
    [
     15,
     11,
     22,
     19
    ]
   ]
  },
  "icon-fast-retrieve.png": {
   "frame": [
    24,
    24
   ],
   "frames": 1,
   "use": "faster-retrieval power-up"
  },
  "icon-slow-motion.png": {
   "frame": [
    24,
    24
   ],
   "frames": 1,
   "use": "slow-motion power-up"
  },
  "icon-double-hook.png": {
   "frame": [
    24,
    24
   ],
   "frames": 1,
   "use": "double-hook power-up (the prototype's other power)"
  },
  "fx-catch.png": {
   "frame": [
    32,
    32
   ],
   "frames": 4,
   "frameMs": 60,
   "loop": false,
   "anchors": {
    "centre": [
     16,
     16
    ]
   },
   "layer": 7,
   "use": "once, at the hook the moment a fish connects"
  },
  "fx-score.png": {
   "frame": [
    24,
    32
   ],
   "frames": 6,
   "frameMs": 70,
   "loop": false,
   "anchors": {
    "source": [
     12,
     28
    ]
   },
   "layer": 7,
   "use": "once, at the top of the line when the catch is banked"
  },
  "fx-bubbles.png": {
   "frame": [
    24,
    32
   ],
   "frames": 6,
   "frameMs": 100,
   "loop": false,
   "layer": 7,
   "anchors": {
    "source": [
     12,
     31
    ]
   },
   "reusedFrom": "lure-strike-v1/fx-bubbles.png",
   "use": "optional, when a fish escapes"
  }
 },
 "drawnByCode": [
  "fishing line (1 px, #C4D8E3)",
  "drifting particles",
  "collision",
  "all text, score, timers and buttons"
 ]
};
