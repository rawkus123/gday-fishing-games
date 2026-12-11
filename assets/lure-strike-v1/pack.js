globalThis.LureArt = {
 "pack": "lure-strike",
 "version": 1,
 "status": "ready",
 "canvas": [
  272,
  480
 ],
 "scaling": "nearest-neighbour",
 "files": {
  "water.png": {
   "frame": [
    272,
    480
   ],
   "frames": 1,
   "frameMs": 100,
   "at": [
    0,
    0
   ],
   "layer": 1
  },
  "seabed.png": {
   "frame": [
    272,
    480
   ],
   "frames": 1,
   "frameMs": 100,
   "at": [
    0,
    0
   ],
   "layer": 3,
   "floorY": 362,
   "restY": 388
  },
  "plant-left.png": {
   "frame": [
    40,
    88
   ],
   "frames": 1,
   "frameMs": 100,
   "at": [
    0,
    320
   ],
   "layer": 7
  },
  "plant-right.png": {
   "frame": [
    40,
    88
   ],
   "frames": 1,
   "frameMs": 100,
   "at": [
    232,
    320
   ],
   "layer": 7
  },
  "flathead-idle.png": {
   "frame": [
    176,
    64
   ],
   "frames": 4,
   "frameMs": 100,
   "loop": [
    0,
    1,
    2,
    3,
    2,
    1
   ],
   "at": [
    92,
    330
   ],
   "facing": "left",
   "anchors": {
    "mouth": [
     19,
     36
    ],
    "bellyY": 58
   }
  },
  "flathead-strike.png": {
   "frame": [
    176,
    64
   ],
   "frames": 7,
   "frameMs": 100,
   "loop": false,
   "holdLast": true,
   "at": [
    92,
    330
   ],
   "facing": "left",
   "anchors": {
    "mouth": [
     24,
     38
    ],
    "bellyY": 58
   },
   "hideLureFromFrame": 2
  },
  "flathead-idle-silhouette.png": {
   "frame": [
    176,
    64
   ],
   "frames": 4,
   "frameMs": 100,
   "sameAs": "flathead-idle.png"
  },
  "flathead-strike-silhouette.png": {
   "frame": [
    176,
    64
   ],
   "frames": 7,
   "frameMs": 100,
   "sameAs": "flathead-strike.png"
  },
  "lure.png": {
   "frame": [
    48,
    48
   ],
   "frames": 1,
   "frameMs": 100,
   "facing": "right",
   "anchors": {
    "lineTie": [
     43,
     22
    ],
    "bottomY": 39
   }
  },
  "lure-wiggle.png": {
   "frame": [
    48,
    48
   ],
   "frames": 4,
   "frameMs": 100,
   "loop": true,
   "facing": "right",
   "anchors": {
    "lineTie": [
     43,
     22
    ],
    "bottomY": 39
   }
  },
  "fx-sand-puff.png": {
   "frame": [
    48,
    24
   ],
   "frames": 6,
   "frameMs": 100,
   "loop": false,
   "anchors": {
    "ground": [
     24,
     22
    ]
   },
   "use": "lure lands (draw behind the lure), or fish bursts off the bottom"
  },
  "fx-bubbles.png": {
   "frame": [
    24,
    32
   ],
   "frames": 6,
   "frameMs": 100,
   "loop": false,
   "anchors": {
    "source": [
     12,
     31
    ]
   },
   "use": "after a strike or a twitch"
  },
  "fx-hit.png": {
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
   "use": "at the mouth on a successful hook-up"
  }
 },
 "drawnByCode": [
  "fishing line (1 px, #C4D8E3)",
  "drifting particles",
  "all text, prompts, score and buttons"
 ]
};
