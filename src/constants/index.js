import {
  mobile,
  backend,
  creator,
  web,
  javascript,
  typescript,
  html,
  css,
  reactjs,
  redux,
  tailwind,
  nodejs,
  mongodb,
  git,
  figma,
  docker,
  explorelearning,
  dorsata,
  hamiltonbeach,
  innovation,
  threejs,
  awesomepour,
  froggizmo,
  gravitysim,
  acogprenatal,
} from "../assets";

export const navLinks = [
  {
    id: "about",
    title: "About",
  },
  {
    id: "work",
    title: "Work",
  },
  {
    id: "contact",
    title: "Contact",
  },
];

const services = [
  {
    title: "Educational Technology Developer",
    icon: web,
  },
  {
    title: "Interactive Simulation Engineer",
    icon: mobile,
  },
  {
    title: "Full Stack Developer",
    icon: backend,
  },
  {
    title: "Product Innovation Engineer",
    icon: creator,
  },
];

const technologies = [
  {
    name: "JavaScript",
    icon: javascript,
  },
  {
    name: "TypeScript",
    icon: typescript,
  },
  {
    name: "HTML 5",
    icon: html,
  },
  {
    name: "CSS 3",
    icon: css,
  },
  {
    name: "React JS",
    icon: reactjs,
  },
  {
    name: "Node JS",
    icon: nodejs,
  },
  {
    name: "Three JS",
    icon: threejs,
  },
  {
    name: "git",
    icon: git,
  },
  {
    name: "figma",
    icon: figma,
  },
  {
    name: "MongoDB",
    icon: mongodb,
  },
  {
    name: "Tailwind CSS",
    icon: tailwind,
  },
  {
    name: "docker",
    icon: docker,
  },
  {
    name: "Redux Toolkit",
    icon: redux,
  },
];

const experiences = [
  {
    title: "Software Engineer",
    company_name: "Explore Learning",
    icon: explorelearning,
    iconBg: "#383E56",
    date: "Oct 2020 - Present",
    points: [
      "Contributed to the development and maintenance of interactive simulations (Gizmos) used in K–12 math and science education.",
      "Implemented and updated mathematical models behind simulations to improve accuracy and educational value.",
      "Completed and enhanced a frog dissection simulation using PlayCanvas and integrated it into the Gizmo platform.",
      "Built internal tools to support curriculum authoring, student lessons and teacher-facing reporting using JavaScript, TypeScript, and Vue.js.",
      "Automated simulation(Gizmos) builds and deployments using AWS, improving team efficiency.",
      "Collaborated with cross-functional teams including curriculum designers, QA, and other engineers to deliver high-quality educational tools.",
    ],
  },
  {
    title: "Junior Software Engineer",
    company_name: "Dorsata - ACOG Prenatal Record",
    icon: dorsata,
    iconBg: "#E6DEDD",
    date: "Nov 2018 - Oct 2020",
    points: [
      "Collaborated within a dynamic team to develop a groundbreaking application aimed at assisting doctors in managing pregnancies.",
      "Built out the initial version of internal onboarding and account customization tool.",
      "Engaged in both front-end and back-end development using JavaScript, SQL, Ruby on Rails, and AngularJS.",
      "Utilized testing frameworks including Jest and Cypress to ensure code quality.",
      "Wrote comprehensive tests and thrived in the high-energy startup environment.",
    ],
  },
  {
    title: "Product Innovation Engineering Consultant",
    company_name: "Self Employed",
    icon: innovation,
    iconBg: "#383E56",
    date: "Jan 2018 - Nov 2018",
    points: [
      "Brought ideas to life through prototypes for various clients.",
      "Collaborated with clients to develop innovative solutions to unique problems.",
      "Guided designs to be both manufacture-able and cost effective.",
      "Managed overseas engineers to produce high quality prototype designs efficiently.",
    ],
  },
  {
    title: "Engineer",
    company_name: "Hamilton Beach",
    icon: hamiltonbeach,
    iconBg: "#E6DEDD",
    date: "Jul 2013 - Nov 2017",
    points: [
      "Held various positions as Test Engineer, Quality Engineer and Design Engineer.",
      "Managed projects with multidisciplinary teams, ensuring effective collaboration and project delivery.",
      "Interfaced with international manufacturers and engineers, facilitating seamless communication and coordination.",
      "Created automated Tableau dashboards to highlight quality data to identify emergent product issues.",
      "Played a key role in new product innovation, participating in brainstorming sessions and leading prototype development.",
    ],
  },
];

const testimonials = [
  {
    testimonial:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation.",
    name: "Lorem Ipsum",
    designation: "Lorem Title",
    company: "Lorem Company",
    image: "https://randomuser.me/api/portraits/women/4.jpg",
  },
  {
    testimonial:
      "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit.",
    name: "Dolor Sit",
    designation: "Amet Title",
    company: "Consectetur Corp",
    image: "https://randomuser.me/api/portraits/men/5.jpg",
  },
  {
    testimonial:
      "Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. Sed ut perspiciatis unde omnis.",
    name: "Adipiscing Elit",
    designation: "Tempor Position",
    company: "Incididunt Industries",
    image: "https://randomuser.me/api/portraits/women/6.jpg",
  },
];

const projects = [
  {
    name: "Awesome Pour",
    description:
      "Cocktail library with mixing directions that connects to a Bluetooth scale to make pouring cocktails easier and more fun. Features real-time progress tracking and Chrome Bluetooth connectivity.",
    tags: [
      {
        name: "javascript",
        color: "blue-text-gradient",
      },
      {
        name: "react",
        color: "green-text-gradient",
      },
      {
        name: "mongodb",
        color: "pink-text-gradient",
      },
      {
        name: "nodejs",
        color: "blue-text-gradient",
      },
      {
        name: "bluetooth",
        color: "green-text-gradient",
      },
    ],
    image: awesomepour,
    source_code_link: "https://github.com/", // Update with actual GitHub link
    demo_link: "https://youtu.be/CgBpK0e9Xlo", // Main demo video
  },
  {
    name: "Frog Dissection Gizmo",
    description:
      "Interactive educational simulation for K-12 science education, allowing students to perform virtual frog dissections with realistic anatomy and educational content. Built using PlayCanvas for 3D rendering and interactive learning.",
    tags: [
      {
        name: "playcanvas",
        color: "blue-text-gradient",
      },
      {
        name: "html5",
        color: "green-text-gradient",
      },
      {
        name: "jquery",
        color: "pink-text-gradient",
      },
      {
        name: "education",
        color: "blue-text-gradient",
      },
    ],
    image: froggizmo,
    source_code_link: "https://gizmos.explorelearning.com/find-gizmos/launch-gizmo?resourceId=1097",
    demo_link: "https://gizmos.explorelearning.com/find-gizmos/launch-gizmo?resourceId=1097",
  },
  {
    name: "Gravity Simulation",
    description:
      "Physics-based simulation built with Vue 3 and PIXI.js demonstrating gravity, drag, buoyancy, and collisions. Features object selection (ball, balloon, feather), environment settings (air/vacuum), real-time data visualization, and interactive cursor for height measurement.",
    tags: [
      {
        name: "vue3",
        color: "blue-text-gradient",
      },
      {
        name: "pixijs",
        color: "green-text-gradient",
      },
      {
        name: "physics",
        color: "pink-text-gradient",
      },
      {
        name: "vite",
        color: "blue-text-gradient",
      },
      {
        name: "aws",
        color: "green-text-gradient",
      },
    ],
    image: gravitysim,
    source_code_link: "https://github.com/radforda/gravity-sim",
    demo_link: "https://main.d2j0r9hxyxtwtt.amplifyapp.com/",
  },
  {
    name: "ACOG Prenatal Record",
    description:
      "EHR integration to manage pregnancies including reading labs, billing codes, ensuring consistent care inline with the ACOG guidelines. Built for healthcare providers to streamline prenatal care and improve patient outcomes.",
    tags: [
      {
        name: "ruby-on-rails",
        color: "blue-text-gradient",
      },
      {
        name: "vue",
        color: "green-text-gradient",
      },
      {
        name: "angularjs",
        color: "pink-text-gradient",
      },
      {
        name: "postgresql",
        color: "blue-text-gradient",
      },
      {
        name: "scss",
        color: "green-text-gradient",
      },
    ],
    image: acogprenatal,
    source_code_link: "",
    demo_link: "https://dorsata.com/prenatal/",
  },
];

export { services, technologies, experiences, testimonials, projects };
