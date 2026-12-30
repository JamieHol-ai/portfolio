export const work = [
  {
    slug: "formula-student",
    name: "Formula Student localisation",
    image: "/project-images/OSS.png",
    alt: "Illustration of an open-wheel racing car",
    tags: ["C++", "ROS 2", "LiDAR"],
    summary:
      "Estimating the position and motion of Edinburgh’s driverless race car.",
    sections: [
      [
        "Measuring ground speed",
        "A wheel encoder measures how fast a wheel turns. When the tyre slips, that can give a misleading estimate of the car’s speed. I connected an optical ground-speed sensor over CAN to measure motion relative to the track.",
      ],
      [
        "Combining sensors",
        "I implemented an eight-state iterated extended Kalman filter in C++ and ROS 2. A bicycle model predicts the car’s motion between measurements. The filter updates that prediction as IMU, wheel encoder, optical speed and LiDAR odometry measurements arrive.",
      ],
      [
        "LiDAR odometry",
        "I built a KISS-ICP pipeline with a constant-velocity prior to estimate motion independently of the wheels. The animation illustrates the idea of localisation using a synthetic path and cone observations. It doesn’t replay vehicle telemetry or run the filter.",
      ],
    ],
  },
  {
    slug: "room-scanner",
    name: "3D room scanner",
    image: "/Hero/Room Scanner.png",
    alt: "Room scan reconstructed from individual range measurements",
    tags: ["Arduino", "C++", "Python"],
    summary:
      "Turning infrared distance readings into a 3D point cloud of a room.",
    source: "https://github.com/JamieHol-ai/3D-Room-Scanner",
    sections: [
      [
        "Taking a scan",
        "I mounted an infrared range sensor on an Arduino-controlled pan and tilt unit. Changing both angles let me sweep a single sensor across the room.",
      ],
      [
        "Reconstructing the room",
        "Each reading gives a distance along one direction. I converted the pan angle, tilt angle and distance into Cartesian coordinates. Plotting those points together reveals the surfaces of the room.",
      ],
    ],
  },
  {
    slug: "studycat",
    name: "Studycat digital library",
    image: "/project-images/Library.svg",
    alt: "Studycat’s illustrated book selection screen",
    tags: ["React", "Astro", "Tailwind CSS"],
    summary: "A children’s library that has served over 50,000 unique users.",
    sections: [
      [
        "Updating the catalogue",
        "During my internship at Studycat in Taiwan, I built a digital library for children. The team needed to add books and change existing titles without releasing a new version of the app.",
      ],
      [
        "Building the interface",
        "I used Figma for design and built the interface with React, Astro and Tailwind CSS. The team can now update the collection independently of app releases.",
      ],
    ],
  },
  {
    slug: "orbits",
    name: "Planetary orbit simulator",
    tags: ["Python"],
    image: "/project-images/PlanetaryOrbits.png",
    alt: "Simulation of planetary orbits",
    summary:
      "Modelling the changing speed of a planet along an elliptical orbit.",
    sections: [
      [
        "Orbital motion",
        "I used Kepler’s laws to simulate planetary motion in Python. A planet sweeps out equal areas in equal intervals of time, so it travels faster near the Sun and slower further away.",
      ],
    ],
  },
  {
    slug: "flappy-bird",
    name: "AI Flappy Bird",
    tags: ["Python", "TensorFlow"],
    image: "/project-images/flappyBird.svg",
    alt: "Flappy Bird training environment",
    summary: "Evolving a neural network to navigate obstacles.",
    sections: [
      [
        "Selection and mutation",
        "I used TensorFlow and Python to train agents in groups of ten. A genetic algorithm selected the most successful birds and mutated their neural networks to create the next generation.",
      ],
    ],
  },
];

export const experience = [
  [
    "2023 – present",
    "Edinburgh University Formula Student",
    "Senior engineer, localisation and mapping",
    "I build state estimation and LiDAR odometry software. From July 2025 to September 2026, I led ten engineers developing localisation and mapping for our driverless car.",
  ],
  [
    "Summer 2025",
    "VIOOH",
    "Innovation and data science intern · London",
    "I built an interactive map for checking billboard availability. Planners could search in natural language using Snowflake Cortex AI. I built the interface in React and TypeScript and the API in Python with FastAPI.",
  ],
  [
    "Summer 2024",
    "Studycat",
    "Software intern · Taiwan",
    "I built a children’s digital library that lets the team update books without shipping a new version of the app.",
  ],
  [
    "2023 – 2028 (expected)",
    "University of Edinburgh",
    "Integrated Master of Informatics",
    "My dissertation explores how graph structure can make optimisation more efficient for robot mapping. I’ve also modelled a TIAGo robot and planned paths for carrying objects.",
  ],
];
