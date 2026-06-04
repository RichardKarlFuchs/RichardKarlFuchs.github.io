export const siteConfig = {
  name: "Richard Karl Fuchs",
  title: "Research Software Engineer",
  description: "Portfolio website of Richard Karl Fuchs",
  accentColor: "#1d4ed8",
  social: {
    email: "Richard.Karl.Fuchs@gmail.com",
    linkedin: "https://linkedin.com/in/richard-karl-fuchs",
    github: "https://github.com/RichardKarlFuchs",
  },
  aboutMe:
    "I am a computer science graduate with an interest in software engineering, simulation systems, and data processing. Through research projects and academic work, I have gained experience developing software prototypes, working with geospatial and scientific data, and implementing interactive systems.<br>My projects include simulation frameworks, routing and visualization systems based on OpenStreetMap data, and assistive technologies developed in interdisciplinary research environments. I particularly enjoy working on technically challenging problems that combine algorithms, data processing, and practical applications.<br>Outside of academic work, I maintain a small homelab environment and work on personal 3D printing and CAD projects.",
  skills: ["Python", "TypeScript", "Node.js", "NumPy", "Jupyter Notebooks", "Docker"],
  projects: [
    {
      name: "PyALBSim",
      description:
        "Python-based simulation framework for Airborne Laser Bathymetry (ALB) using photon tracing and photon mapping techniques. The project focuses on modeling underwater optical behavior and generating simulated sensor data for scientific analysis and evaluation.",
      link: "https://github.com/DxnnySch/PyALBSim",
      skills: ["Python", "Jupyter Notebooks", "Numpy", "Photon Tracing", "Simulation"],
    },
    {
      name: "SmartHeadphones",
      description:
        "Assistive headphone control system developed as part of the AutARK research project to support autistic individuals in shared work environments. The system integrates Bluetooth-based Active Noise Cancelling control, customizable masking sounds, and wakeword-driven speech interaction to improve focus and reduce sensory overload.",
      link: "https://github.com/AutARK-Research-Project/SmartHeadphones",
      skills: ["Python", "PyTorch", "Bluetooth", "PySide6", "Reverse Engineering", "Accessibility"],
    },
    {
      name: "Indoor Routing for Blind Navigation",
      description:
        "Master's thesis project focused on accessible indoor navigation for blind users. Developed a routing algorithm based on OpenStreetMap data and implemented tactile route visualization on a haptic display to support orientation inside buildings.",
      link: "https://github.com/Accessible-InfoPoint",
      skills: ["Python", "C#", "OpenStreetMap", "Routing Algorithms", "Data Processing", "Accessibility"],
    },
    {
      name: "2.5D Indoor Maps",
      description:
        "Master's thesis project focused on accessible indoor navigation for blind users. Developed a routing algorithm based on OpenStreetMap data and implemented tactile route visualization on a haptic display to support orientation inside buildings.",
      link: "https://github.com/Accessible-InfoPoint/2.5D-Indoor-Maps",
      skills: ["Python", "OpenStreetMap", "Visualization", "Data Processing"],
    },
    {
      name: "Animation of Tactile Patterns on a Pin Matrix Device",
      description:
        "Bachelor's thesis investigating tactile patterns for directional guidance on pin-array displays. Conducted a user study with blind participants to evaluate the effectiveness of different haptic interaction concepts. The work was later presented at HCI International 2026.",
      link: "https://doi.org/10.1007/978-3-031-94156-6_6",
      skills: ["C#", "Accessibility"],
    },
    {
      name: "Traffic Simulation on Intersections",
      description:
        "Traffic simulation project focused on modeling realistic vehicle behavior and traffic flow dynamics. The simulation explores concepts such as vehicle movement, lane interactions, and congestion behavior, with a strong emphasis on 3D visualization.",
      link: "https://github.com/RichardKarlFuchs/traffic-sim",
      skills: ["C#", "Unity", "Simulation", "Visualization"],
    },
  ],
  experience: [
    {
      company: "AutARK Research Project",
      title: "Student research assistant",
      dateRange: "06/2024 - 03/2026",
      bullets: [
        "Development of software prototypes that support autistic individuals in the workplace",
        "Support for Published Papers and User Studies",
        "Organization of workshops and other events",
      ],
    },
    {
      company: "Technical University Dresden",
      title: "Student assistant",
      dateRange: "10/2022 - 03/2023, 10/2023 - 03/2024",
      bullets: [
        "Supervision and guidance of three student groups on programming projects (development of a web application in Java)",
        "Leading 4 seminar groups and conducting tutorials",
      ],
    },
  ],
  education: [
    {
      school: "Technische Universität Dresden, Germany",
      degree: "Master of Science in Computer Science",
      dateRange: "2024 - 2026",
      achievements: [
        // "Graduated Magna Cum Laude with 3.8 GPA",
        // "Dean's List all semesters",
        // "President of Computer Science Club",
      ],
    },
    {
      school: "Technische Universität Dresden, Germany",
      degree: "Bachelor of Science in Computer Science",
      dateRange: "2020 - 2024",
      achievements: [
        // "Graduated Magna Cum Laude with 3.8 GPA",
        // "Dean's List all semesters",
        // "President of Computer Science Club",
      ],
    },
    {
      school: "Herder-Gymnasium Berlin, Germany",
      degree: "Abitur",
      dateRange: "2020",
      achievements: [
        // "Completed 500+ hours of coursework",
        // "Built 10+ portfolio projects",
        // "Specialized in React and Node.js",
      ],
    },
  ],
};
