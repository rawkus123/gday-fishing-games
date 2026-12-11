globalThis.LureFishArt = {
 "pack": "lure-strike-fish",
 "version": 1,
 "status": "ready",
 "extends": "../lure-strike-v1/pack.json",
 "canvas": [
  272,
  480
 ],
 "scaling": "nearest-neighbour",
 "difficulty": {
  "Easy": "bream",
  "Normal": "flathead",
  "Hard": "mulloway",
  "Extreme": "kingfish"
 },
 "files": {
  "bream-idle.png": {
   "frame": [
    68,
    40
   ],
   "frames": 8,
   "frameMs": 100,
   "loop": true,
   "facing": "left",
   "at": [
    109,
    330
   ],
   "anchors": {
    "mouth": [
     2,
     20
    ],
    "bellyY": 38
   }
  },
  "bream-idle-silhouette.png": {
   "frame": [
    68,
    40
   ],
   "frames": 8,
   "frameMs": 100,
   "sameAs": "bream-idle.png"
  },
  "bream-strike.png": {
   "frame": [
    68,
    40
   ],
   "frames": 9,
   "frameMs": 100,
   "loop": false,
   "facing": "left",
   "at": [
    107,
    328
   ],
   "anchors": {
    "mouth": [
     4,
     22
    ],
    "bellyY": 39
   },
   "holdLast": true,
   "hideLureFromFrame": 3
  },
  "bream-strike-silhouette.png": {
   "frame": [
    68,
    40
   ],
   "frames": 9,
   "frameMs": 100,
   "sameAs": "bream-strike.png"
  },
  "mulloway-idle.png": {
   "frame": [
    128,
    64
   ],
   "frames": 8,
   "frameMs": 100,
   "loop": true,
   "facing": "left",
   "at": [
    87,
    315
   ],
   "anchors": {
    "mouth": [
     24,
     35
    ],
    "bellyY": 49
   }
  },
  "mulloway-idle-silhouette.png": {
   "frame": [
    128,
    64
   ],
   "frames": 8,
   "frameMs": 100,
   "sameAs": "mulloway-idle.png"
  },
  "mulloway-strike.png": {
   "frame": [
    128,
    64
   ],
   "frames": 9,
   "frameMs": 100,
   "loop": false,
   "facing": "left",
   "at": [
    90,
    314
   ],
   "anchors": {
    "mouth": [
     21,
     36
    ],
    "bellyY": 49
   },
   "holdLast": true,
   "hideLureFromFrame": 3
  },
  "mulloway-strike-silhouette.png": {
   "frame": [
    128,
    64
   ],
   "frames": 9,
   "frameMs": 100,
   "sameAs": "mulloway-strike.png"
  },
  "kingfish-idle.png": {
   "frame": [
    128,
    64
   ],
   "frames": 5,
   "frameMs": 100,
   "loop": true,
   "facing": "left",
   "at": [
    105,
    314
   ],
   "anchors": {
    "mouth": [
     6,
     36
    ],
    "bellyY": 56
   }
  },
  "kingfish-idle-silhouette.png": {
   "frame": [
    128,
    64
   ],
   "frames": 5,
   "frameMs": 100,
   "sameAs": "kingfish-idle.png"
  },
  "kingfish-strike.png": {
   "frame": [
    128,
    64
   ],
   "frames": 9,
   "frameMs": 100,
   "loop": false,
   "facing": "left",
   "at": [
    102,
    313
   ],
   "anchors": {
    "mouth": [
     9,
     37
    ],
    "bellyY": 56
   },
   "holdLast": true,
   "hideLureFromFrame": 4
  },
  "kingfish-strike-silhouette.png": {
   "frame": [
    128,
    64
   ],
   "frames": 9,
   "frameMs": 100,
   "sameAs": "kingfish-strike.png"
  }
 }
};
