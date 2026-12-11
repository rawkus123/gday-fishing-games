/* Offline browser wrapper for the adjacent T-77 pack.json. */
globalThis.ArcadeSpeciesArt = {
 "pack": "arcade-species",
 "version": 1,
 "status": "ready",
 "canvas": [
  272,
  480
 ],
 "scaling": "nearest-neighbour",
 "addsTo": "arcade-fishing-v1 (same format, arena, hooks and effects)",
 "conventions": {
  "bounds": "[left, top, right, bottom] in frame pixels, right and bottom exclusive",
  "anchors": "[x, y] pixel in the frame; put anchors.mouth on the hook's catch point",
  "pivot": "put this frame pixel on the fish's game position; centre of the suggested hitbox",
  "facing": "the direction of travel; a squid travels tail-fin first"
 },
 "species": {
  "sardine": {
   "label": "Sardine",
   "frame": [
    42,
    14
   ],
   "suggestedPoints": 20,
   "suggestedSpeed": 55
  },
  "puffer": {
   "label": "Puffer fish",
   "frame": [
    40,
    30
   ],
   "suggestedPoints": 30,
   "suggestedSpeed": 22
  },
  "yakka": {
   "label": "Yakka",
   "frame": [
    52,
    26
   ],
   "suggestedPoints": 50,
   "suggestedSpeed": 48
  },
  "squid": {
   "label": "Squid",
   "frame": [
    84,
    34
   ],
   "suggestedPoints": 120,
   "suggestedSpeed": 36
  },
  "snapper": {
   "label": "Snapper",
   "frame": [
    74,
    46
   ],
   "suggestedPoints": 180,
   "suggestedSpeed": 40
  },
  "marlin": {
   "label": "Marlin",
   "frame": [
    164,
    68
   ],
   "suggestedPoints": 500,
   "suggestedSpeed": 95
  }
 },
 "files": {
  "sardine-swim-left.png": {
   "frame": [
    42,
    14
   ],
   "frames": 7,
   "species": "sardine",
   "state": "swim",
   "facing": "left",
   "layer": 4,
   "frameMs": 100,
   "loop": true,
   "pivot": [
    18,
    7
   ],
   "anchors": {
    "mouth": [
     2,
     6
    ]
   },
   "visibleBounds": [
    1,
    1,
    41,
    12
   ],
   "hitbox": [
    2,
    4,
    35,
    10
   ]
  },
  "sardine-swim-right.png": {
   "frame": [
    42,
    14
   ],
   "frames": 7,
   "species": "sardine",
   "state": "swim",
   "facing": "right",
   "layer": 4,
   "frameMs": 100,
   "loop": true,
   "pivot": [
    24,
    7
   ],
   "anchors": {
    "mouth": [
     39,
     6
    ]
   },
   "visibleBounds": [
    1,
    1,
    41,
    12
   ],
   "hitbox": [
    7,
    4,
    40,
    10
   ]
  },
  "sardine-caught-left.png": {
   "frame": [
    42,
    14
   ],
   "frames": 4,
   "species": "sardine",
   "state": "caught",
   "facing": "left",
   "layer": 4,
   "frameMs": 90,
   "loop": true,
   "pivot": [
    18,
    7
   ],
   "anchors": {
    "mouth": [
     2,
     6
    ]
   },
   "visibleBounds": [
    2,
    1,
    41,
    12
   ],
   "hitbox": [
    2,
    4,
    35,
    10
   ]
  },
  "sardine-caught-right.png": {
   "frame": [
    42,
    14
   ],
   "frames": 4,
   "species": "sardine",
   "state": "caught",
   "facing": "right",
   "layer": 4,
   "frameMs": 90,
   "loop": true,
   "pivot": [
    24,
    7
   ],
   "anchors": {
    "mouth": [
     39,
     6
    ]
   },
   "visibleBounds": [
    1,
    1,
    40,
    12
   ],
   "hitbox": [
    7,
    4,
    40,
    10
   ]
  },
  "puffer-swim-left.png": {
   "frame": [
    40,
    30
   ],
   "frames": 8,
   "species": "puffer",
   "state": "swim",
   "facing": "left",
   "layer": 4,
   "frameMs": 100,
   "loop": true,
   "pivot": [
    17,
    15
   ],
   "anchors": {
    "mouth": [
     4,
     14
    ]
   },
   "visibleBounds": [
    1,
    1,
    37,
    28
   ],
   "hitbox": [
    4,
    5,
    31,
    26
   ]
  },
  "puffer-swim-right.png": {
   "frame": [
    40,
    30
   ],
   "frames": 8,
   "species": "puffer",
   "state": "swim",
   "facing": "right",
   "layer": 4,
   "frameMs": 100,
   "loop": true,
   "pivot": [
    23,
    15
   ],
   "anchors": {
    "mouth": [
     35,
     14
    ]
   },
   "visibleBounds": [
    3,
    1,
    39,
    28
   ],
   "hitbox": [
    9,
    5,
    36,
    26
   ]
  },
  "puffer-caught-left.png": {
   "frame": [
    40,
    30
   ],
   "frames": 4,
   "species": "puffer",
   "state": "caught",
   "facing": "left",
   "layer": 4,
   "frameMs": 90,
   "loop": true,
   "pivot": [
    17,
    15
   ],
   "anchors": {
    "mouth": [
     4,
     14
    ]
   },
   "visibleBounds": [
    1,
    1,
    38,
    28
   ],
   "hitbox": [
    4,
    5,
    31,
    26
   ]
  },
  "puffer-caught-right.png": {
   "frame": [
    40,
    30
   ],
   "frames": 4,
   "species": "puffer",
   "state": "caught",
   "facing": "right",
   "layer": 4,
   "frameMs": 90,
   "loop": true,
   "pivot": [
    23,
    15
   ],
   "anchors": {
    "mouth": [
     35,
     14
    ]
   },
   "visibleBounds": [
    2,
    1,
    39,
    28
   ],
   "hitbox": [
    9,
    5,
    36,
    26
   ]
  },
  "yakka-swim-left.png": {
   "frame": [
    52,
    26
   ],
   "frames": 8,
   "species": "yakka",
   "state": "swim",
   "facing": "left",
   "layer": 4,
   "frameMs": 100,
   "loop": true,
   "pivot": [
    22,
    13
   ],
   "anchors": {
    "mouth": [
     3,
     14
    ]
   },
   "visibleBounds": [
    1,
    3,
    50,
    24
   ],
   "hitbox": [
    3,
    7,
    41,
    20
   ]
  },
  "yakka-swim-right.png": {
   "frame": [
    52,
    26
   ],
   "frames": 8,
   "species": "yakka",
   "state": "swim",
   "facing": "right",
   "layer": 4,
   "frameMs": 100,
   "loop": true,
   "pivot": [
    30,
    13
   ],
   "anchors": {
    "mouth": [
     48,
     14
    ]
   },
   "visibleBounds": [
    2,
    3,
    51,
    24
   ],
   "hitbox": [
    11,
    7,
    49,
    20
   ]
  },
  "yakka-caught-left.png": {
   "frame": [
    52,
    26
   ],
   "frames": 4,
   "species": "yakka",
   "state": "caught",
   "facing": "left",
   "layer": 4,
   "frameMs": 90,
   "loop": true,
   "pivot": [
    22,
    13
   ],
   "anchors": {
    "mouth": [
     3,
     14
    ]
   },
   "visibleBounds": [
    1,
    1,
    48,
    24
   ],
   "hitbox": [
    3,
    7,
    41,
    20
   ]
  },
  "yakka-caught-right.png": {
   "frame": [
    52,
    26
   ],
   "frames": 4,
   "species": "yakka",
   "state": "caught",
   "facing": "right",
   "layer": 4,
   "frameMs": 90,
   "loop": true,
   "pivot": [
    30,
    13
   ],
   "anchors": {
    "mouth": [
     48,
     14
    ]
   },
   "visibleBounds": [
    4,
    1,
    51,
    24
   ],
   "hitbox": [
    11,
    7,
    49,
    20
   ]
  },
  "squid-swim-left.png": {
   "frame": [
    84,
    34
   ],
   "frames": 8,
   "species": "squid",
   "state": "swim",
   "facing": "left",
   "layer": 4,
   "frameMs": 100,
   "loop": true,
   "pivot": [
    32,
    18
   ],
   "anchors": {
    "mouth": [
     57,
     17
    ]
   },
   "visibleBounds": [
    1,
    1,
    82,
    32
   ],
   "hitbox": [
    4,
    8,
    60,
    28
   ]
  },
  "squid-swim-right.png": {
   "frame": [
    84,
    34
   ],
   "frames": 8,
   "species": "squid",
   "state": "swim",
   "facing": "right",
   "layer": 4,
   "frameMs": 100,
   "loop": true,
   "pivot": [
    52,
    18
   ],
   "anchors": {
    "mouth": [
     26,
     17
    ]
   },
   "visibleBounds": [
    2,
    1,
    83,
    32
   ],
   "hitbox": [
    24,
    8,
    80,
    28
   ]
  },
  "squid-caught-left.png": {
   "frame": [
    84,
    34
   ],
   "frames": 4,
   "species": "squid",
   "state": "caught",
   "facing": "left",
   "layer": 4,
   "frameMs": 90,
   "loop": true,
   "pivot": [
    32,
    18
   ],
   "anchors": {
    "mouth": [
     57,
     17
    ]
   },
   "visibleBounds": [
    2,
    3,
    82,
    31
   ],
   "hitbox": [
    4,
    8,
    60,
    28
   ]
  },
  "squid-caught-right.png": {
   "frame": [
    84,
    34
   ],
   "frames": 4,
   "species": "squid",
   "state": "caught",
   "facing": "right",
   "layer": 4,
   "frameMs": 90,
   "loop": true,
   "pivot": [
    52,
    18
   ],
   "anchors": {
    "mouth": [
     26,
     17
    ]
   },
   "visibleBounds": [
    2,
    3,
    82,
    31
   ],
   "hitbox": [
    24,
    8,
    80,
    28
   ]
  },
  "snapper-swim-left.png": {
   "frame": [
    74,
    46
   ],
   "frames": 7,
   "species": "snapper",
   "state": "swim",
   "facing": "left",
   "layer": 4,
   "frameMs": 100,
   "loop": true,
   "pivot": [
    33,
    22
   ],
   "anchors": {
    "mouth": [
     4,
     27
    ]
   },
   "visibleBounds": [
    2,
    1,
    72,
    43
   ],
   "hitbox": [
    5,
    10,
    61,
    35
   ]
  },
  "snapper-swim-right.png": {
   "frame": [
    74,
    46
   ],
   "frames": 7,
   "species": "snapper",
   "state": "swim",
   "facing": "right",
   "layer": 4,
   "frameMs": 100,
   "loop": true,
   "pivot": [
    41,
    22
   ],
   "anchors": {
    "mouth": [
     69,
     27
    ]
   },
   "visibleBounds": [
    2,
    1,
    72,
    43
   ],
   "hitbox": [
    13,
    10,
    69,
    35
   ]
  },
  "snapper-caught-left.png": {
   "frame": [
    74,
    46
   ],
   "frames": 4,
   "species": "snapper",
   "state": "caught",
   "facing": "left",
   "layer": 4,
   "frameMs": 90,
   "loop": true,
   "pivot": [
    33,
    22
   ],
   "anchors": {
    "mouth": [
     4,
     27
    ]
   },
   "visibleBounds": [
    1,
    2,
    73,
    44
   ],
   "hitbox": [
    5,
    10,
    61,
    35
   ]
  },
  "snapper-caught-right.png": {
   "frame": [
    74,
    46
   ],
   "frames": 4,
   "species": "snapper",
   "state": "caught",
   "facing": "right",
   "layer": 4,
   "frameMs": 90,
   "loop": true,
   "pivot": [
    41,
    22
   ],
   "anchors": {
    "mouth": [
     69,
     27
    ]
   },
   "visibleBounds": [
    1,
    2,
    73,
    44
   ],
   "hitbox": [
    13,
    10,
    69,
    35
   ]
  },
  "marlin-swim-left.png": {
   "frame": [
    164,
    68
   ],
   "frames": 8,
   "species": "marlin",
   "state": "swim",
   "facing": "left",
   "layer": 4,
   "frameMs": 100,
   "loop": true,
   "pivot": [
    76,
    36
   ],
   "anchors": {
    "mouth": [
     23,
     42
    ]
   },
   "visibleBounds": [
    1,
    2,
    163,
    65
   ],
   "hitbox": [
    24,
    22,
    128,
    50
   ]
  },
  "marlin-swim-right.png": {
   "frame": [
    164,
    68
   ],
   "frames": 8,
   "species": "marlin",
   "state": "swim",
   "facing": "right",
   "layer": 4,
   "frameMs": 100,
   "loop": true,
   "pivot": [
    88,
    36
   ],
   "anchors": {
    "mouth": [
     140,
     42
    ]
   },
   "visibleBounds": [
    1,
    2,
    163,
    65
   ],
   "hitbox": [
    36,
    22,
    140,
    50
   ]
  },
  "marlin-caught-left.png": {
   "frame": [
    164,
    68
   ],
   "frames": 4,
   "species": "marlin",
   "state": "caught",
   "facing": "left",
   "layer": 4,
   "frameMs": 90,
   "loop": true,
   "pivot": [
    76,
    36
   ],
   "anchors": {
    "mouth": [
     23,
     42
    ]
   },
   "visibleBounds": [
    1,
    1,
    161,
    66
   ],
   "hitbox": [
    24,
    22,
    128,
    50
   ]
  },
  "marlin-caught-right.png": {
   "frame": [
    164,
    68
   ],
   "frames": 4,
   "species": "marlin",
   "state": "caught",
   "facing": "right",
   "layer": 4,
   "frameMs": 90,
   "loop": true,
   "pivot": [
    88,
    36
   ],
   "anchors": {
    "mouth": [
     140,
     42
    ]
   },
   "visibleBounds": [
    3,
    1,
    163,
    66
   ],
   "hitbox": [
    36,
    22,
    140,
    50
   ]
  }
 }
};
