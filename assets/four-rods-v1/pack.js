/* Offline browser wrapper for the adjacent T-77 pack.json. */
globalThis.FourRodsArt = {
 "pack": "four-rods",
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
  "anchors": "[x, y] pixel in the frame, from its top left",
  "tips": "rod tip pixel for each frame; the code draws the line from it",
  "strips": "frames are side by side in one row, all the same size"
 },
 "layout": {
  "laneX": [
   36,
   100,
   164,
   228
  ],
  "rodButt": [
   [
    32,
    150
   ],
   [
    96,
    150
   ],
   [
    160,
    150
   ],
   [
    224,
    150
   ]
  ],
  "anglerStand": [
   [
    18,
    152
   ],
   [
    82,
    152
   ],
   [
    146,
    152
   ],
   [
    210,
    152
   ]
  ],
  "waterY": 176,
  "baitY": 270,
  "alertY": 98,
  "line": {
   "colour": "#C4D8E3",
   "width": 1,
   "rest": "straight down from tip to baitY",
   "nibble": "same, middle point wobbles 1 px",
   "take": "taut from tip to 7 px right of it at baitY + 8",
   "strike": "from strike tip to 4 px right at baitY - 40"
  }
 },
 "layers": {
  "1": "wharf",
  "2": "line (code)",
  "3": "holders and rods",
  "4": "angler",
  "5": "fish shadows",
  "6": "bait",
  "7": "effects and catch reveal",
  "8": "HUD (code)"
 },
 "difficulties": "Easy, Normal, Hard and Extreme share every file. Change timing in code.",
 "files": {
  "wharf.png": {
   "frame": [
    272,
    480
   ],
   "frames": 1,
   "at": [
    0,
    0
   ],
   "layer": 1
  },
  "angler-idle.png": {
   "frame": [
    64,
    64
   ],
   "frames": 1,
   "facing": "right",
   "anchors": {
    "feet": [
     22,
     61
    ]
   },
   "layer": 4
  },
  "angler-walk-right.png": {
   "frame": [
    64,
    64
   ],
   "frames": 4,
   "facing": "right",
   "frameMs": 80,
   "loop": true,
   "anchors": {
    "feet": [
     22,
     61
    ]
   },
   "layer": 4
  },
  "angler-walk-left.png": {
   "frame": [
    64,
    64
   ],
   "frames": 4,
   "facing": "left",
   "frameMs": 80,
   "loop": true,
   "anchors": {
    "feet": [
     41,
     61
    ]
   },
   "layer": 4
  },
  "angler-strike.png": {
   "frame": [
    64,
    64
   ],
   "frames": 5,
   "facing": "right",
   "frameMs": 60,
   "loop": false,
   "holdLast": true,
   "anchors": {
    "feet": [
     22,
     61
    ]
   },
   "tips": [
    [
     50,
     14
    ],
    [
     48,
     9
    ],
    [
     49,
     4
    ],
    [
     43,
     4
    ],
    [
     37,
     4
    ]
   ],
   "layer": 4,
   "note": "has its own rod: hide that lane's rod while this shows"
  },
  "rod-rest.png": {
   "frame": [
    40,
    56
   ],
   "frames": 1,
   "frameMs": 100,
   "loop": false,
   "anchors": {
    "butt": [
     3,
     50
    ]
   },
   "tips": [
    [
     29,
     8
    ]
   ],
   "layer": 3
  },
  "rod-nibble.png": {
   "frame": [
    40,
    56
   ],
   "frames": 6,
   "frameMs": 100,
   "loop": true,
   "anchors": {
    "butt": [
     3,
     50
    ]
   },
   "tips": [
    [
     30,
     8
    ],
    [
     30,
     16
    ],
    [
     30,
     10
    ],
    [
     30,
     18
    ],
    [
     30,
     8
    ],
    [
     30,
     8
    ]
   ],
   "layer": 3
  },
  "rod-take.png": {
   "frame": [
    40,
    56
   ],
   "frames": 4,
   "frameMs": 100,
   "loop": true,
   "anchors": {
    "butt": [
     3,
     50
    ]
   },
   "tips": [
    [
     36,
     40
    ],
    [
     36,
     42
    ],
    [
     36,
     41
    ],
    [
     36,
     42
    ]
   ],
   "layer": 3
  },
  "rod-holder.png": {
   "frame": [
    7,
    9
   ],
   "frames": 1,
   "anchors": {
    "butt": [
     4,
     5
    ]
   },
   "layer": 3
  },
  "bait.png": {
   "frame": [
    5,
    6
   ],
   "frames": 1,
   "anchors": {
    "line": [
     2,
     0
    ]
   },
   "layer": 6
  },
  "fx-nibble.png": {
   "frame": [
    12,
    10
   ],
   "frames": 6,
   "frameMs": 100,
   "loop": true,
   "anchors": {
    "tip": [
     0,
     5
    ]
   },
   "layer": 7,
   "sync": "same frame index as rod-nibble"
  },
  "fx-alert.png": {
   "frame": [
    7,
    14
   ],
   "frames": 4,
   "frameMs": 100,
   "loop": true,
   "anchors": {
    "centre": [
     3,
     6
    ]
   },
   "layer": 7
  },
  "fx-take-splash.png": {
   "frame": [
    20,
    8
   ],
   "frames": 3,
   "frameMs": 100,
   "loop": true,
   "anchors": {
    "water": [
     10,
     6
    ]
   },
   "layer": 7
  },
  "fx-catch-splash.png": {
   "frame": [
    32,
    24
   ],
   "frames": 6,
   "frameMs": 80,
   "loop": false,
   "anchors": {
    "water": [
     16,
     21
    ]
   },
   "layer": 7
  },
  "fx-got-away.png": {
   "frame": [
    24,
    28
   ],
   "frames": 6,
   "frameMs": 100,
   "loop": false,
   "anchors": {
    "source": [
     12,
     24
    ]
   },
   "layer": 7
  },
  "fish-shadow-left.png": {
   "frame": [
    40,
    32
   ],
   "frames": 4,
   "facing": "left",
   "frameMs": 120,
   "loop": true,
   "anchors": {
    "mouth": [
     2,
     17
    ]
   },
   "layer": 5
  },
  "fish-shadow-right.png": {
   "frame": [
    40,
    32
   ],
   "frames": 4,
   "facing": "right",
   "frameMs": 120,
   "loop": true,
   "anchors": {
    "mouth": [
     37,
     17
    ]
   },
   "layer": 5
  },
  "catch-bream.png": {
   "frame": [
    68,
    40
   ],
   "frames": 4,
   "frameMs": 90,
   "loop": true,
   "species": "bream",
   "facing": "left",
   "layer": 7,
   "reusedFrom": "arcade-fishing-v1/bream-caught-left.png"
  },
  "catch-flathead.png": {
   "frame": [
    64,
    24
   ],
   "frames": 4,
   "frameMs": 90,
   "loop": true,
   "species": "flathead",
   "facing": "left",
   "layer": 7,
   "reusedFrom": "arcade-fishing-v1/flathead-caught-left.png"
  },
  "catch-mulloway.png": {
   "frame": [
    128,
    64
   ],
   "frames": 8,
   "frameMs": 100,
   "loop": true,
   "species": "mulloway",
   "facing": "left",
   "layer": 7,
   "reusedFrom": "lure-strike-fish-v1/mulloway-idle.png"
  }
 }
};
