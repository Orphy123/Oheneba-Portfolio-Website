import mastery from "../assets/homepage.gif";
import okada from "../assets/v2/okada.jpg";
import financialEdge from "../assets/v2/financial-edge.jpg";
import sports from "../assets/v2/sports.jpg";
import deriv from "../assets/v2/deriv.jpg";
import yolo from "../assets/v2/yolo.jpg";
import minesweeper from "../assets/v2/minesweeper.jpg";
import weather from "../assets/v2/weather.jpg";
import tictactoe from "../assets/v2/tictactoe.jpg";

const gh = (repo) => `https://github.com/Orphy123/${repo}`;

export const links = {
  email: "shiekwaku100@gmail.com",
  github: "https://github.com/Orphy123",
  linkedin: "https://www.linkedin.com/in/ohenebaberko-123/",
  resume: "/Oheneba-Berko-Resume.pdf",
  poster:
    "https://drive.google.com/file/d/1mrLhZc_mtbfsDO6nB5WDcrxeoEqvmSVP/view?usp=sharing",
};

export const nav = [
  { id: "about", label: "About" },
  { id: "research", label: "Research" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

// Pins on the globe. Clicking one flies there and shows its story. The first shows by default.
// `zoom` moves in closer, for cities that would otherwise sit almost on top of each other.
export const places = [
  {
    name: "New York",
    title: "New York, USA",
    tagline: "The current chapter.",
    lat: 40.7,
    lon: -74,
    zoom: 2.4,
    colour: "#ff7a59",
    text: "Home for now. I build software as a Senior Software Engineer at Open Trellis and teach mathematics and history in the Bronx. Somewhere between debugging code and managing 160 middle schoolers, I spend my evenings building algorithmic trading systems and exploring how AI can transform education.",
  },
  {
    name: "Richmond",
    title: "Richmond, USA",
    tagline: "Where curiosity became research.",
    lat: 37.5,
    lon: -77.4,
    zoom: 2.4,
    colour: "#ffd166",
    text: "I graduated magna cum laude from the University of Richmond with a degree in Computer Science and minors in Mathematics and Entrepreneurship. I also spent three years researching adversarial machine learning, essentially figuring out how to trick speech recognition systems and understand why they fall for it.",
  },
  {
    name: "Budapest",
    title: "Budapest, Hungary",
    tagline: "A semester across the Atlantic.",
    lat: 47.5,
    lon: 19,
    colour: "#4fe0b0",
    text: "In 2023, I traded Virginia for Hungary to study at the Budapest University of Technology and Economics. A semester of engineering, European exploration, and navigating life in a country whose language made learning a new programming language feel remarkably straightforward.",
  },
  {
    name: "Accra",
    title: "Accra, Ghana",
    tagline: "Where it all began.",
    lat: 5.6,
    lon: -0.2,
    colour: "#ff8ac4",
    text: "I got my first ever computer in seventh grade. Within months, I was building websites for local businesses. By high school, I was competing in national robotics and machine learning competitions, becoming a national Mathematics Olympiad finalist, and working on a self-driving car project entered into an IEEE competition in Chicago. Quite a journey from my first HTML file.",
  },
  {
    name: "Cape Town",
    title: "Cape Town, South Africa",
    tagline: "A summer in strategy.",
    lat: -33.9,
    lon: 18.4,
    colour: "#c3a6ff",
    text: "In the summer of 2022, I joined Diive as a strategy consulting intern. I stepped away from the code to explore the business side of problem-solving, learning how to navigate ambiguity, analyze markets, and turn complex business challenges into actionable recommendations. All with Table Mountain as a backdrop.",
  },
  {
    name: "Nairobi",
    title: "Nairobi, Kenya",
    tagline: "Four months of mathematics.",
    lat: -1.3,
    lon: 36.8,
    colour: "#c0ea62",
    text: "I spent four months in Nairobi training for the Mathematics Olympiad. Days filled with number theory, combinatorics, geometry, and problems that could take hours to solve and five lines to explain. Somewhere along the way, I developed a rather unhealthy appreciation for difficult problems that persists to this day.",
  },
];

export const about = [
  "I'm Oheneba Berko, a software engineer originally from Accra, Ghana, now based in New York City. My fascination with technology began in seventh grade, when I got my first computer. Within a few months I had taught myself web development and was building websites for local businesses.",
  "That curiosity took me to the University of Richmond, where I graduated magna cum laude in computer science, with minors in mathematics and entrepreneurship. Along the way I did research in adversarial machine learning and explainable AI, and went from software engineering intern to Senior Software Engineer at Open Trellis, helping build and launch a startup from the ground up.",
  "Today my interests sit where software engineering, artificial intelligence and quantitative finance meet. I'm drawn to problems that challenge conventional thinking and force me to question my own assumptions. That has led me to build algorithmic trading systems, analyze over 15 million market ticks in search of a statistical edge, and explore the limits of computational optimization.",
  "Beyond engineering, I teach sixth-grade history and math in the Bronx, which has shaped how I think about learning, communication and human potential. I'm now bringing these two worlds together by building an AI-powered learning platform that reimagines how students learn.",
];

export const aboutFacts = [
  { label: "From", value: "Accra, Ghana" },
  { label: "Based in", value: "New York City" },
  { label: "Speaks", value: "English, Twi and some French" },
];

// What the pretend voice assistant hears as the attack gets stronger.
export const transcripts = [
  "play my morning playlist",
  "play my mourning playlist",
  "pay my morning pay list",
  "pay a warning, may lift",
  "unlock the front door",
];

export const research = [
  {
    title: "Break it",
    text: "I used a model's own gradients, and gaps in how it cleans up audio, to craft sounds that fool RNN speech recognition.",
  },
  {
    title: "Explain it",
    text: "I combined two interpretability methods, LIME and LEMNA, to show which frequencies a model depends on when it transcribes.",
  },
  {
    title: "Prove it",
    text: "I built Python pipelines that rerun every attack and ablation across model setups, so the results can be reproduced.",
  },
];

export const jobs = [
  {
    company: "Open Trellis",
    role: "Senior Software Engineer",
    dates: "Aug 2023 – now",
    place: "Remote",
    points: [
      "Own production features from idea to release, across a React and Next.js front end and a Node.js and TypeScript back end.",
      "Architect the services behind the product with Prisma, PlanetScale (MySQL) and Redis caching, designed to stay fast and reliable as it grows.",
      "Built the OpenTrellis Discussion Board, where Richmond entrepreneurs trade ideas, with a custom feed, nested comments, image uploads and Google sign-in.",
      "Turn stakeholder goals into technical roadmaps, and mentor developers through code reviews and design discussions.",
    ],
  },
  {
    company: "Success Academy",
    role: "Math and History Teacher",
    dates: "Aug 2024 – now",
    place: "New York, NY",
    highlight: "100% of my math students passed the New York State Mathematics Exam.",
    points: [
      "Reached 100% pass rates on multiple trimester and sequence assessments, teaching more than 90 math students and 96 history students.",
      "Run lessons on discussion and evidence, so students learn to defend their reasoning out loud and in writing.",
    ],
  },
  {
    company: "University of Richmond",
    role: "Research Assistant",
    dates: "May 2021 – Aug 2024",
    place: "Richmond, VA",
    points: [
      "Attacked RNN speech recognition models such as DeepSpeech2 with gradient-driven noise and audio preprocessing exploits, exposing security weaknesses in deployed voice systems.",
      "Developed a hybrid LIME and LEMNA method that identifies which sound frequencies a model relies on, and evaluated its explanations with R² and mean squared error.",
      "Began a LEMNA implementation with Gaussian mixture models to capture nonlinear patterns that simpler explanations missed, and changed the method when results contradicted my hypotheses.",
      "Built automated experiment and ablation pipelines in Python with SciPy, Pandas and scikit-learn, so every result can be reproduced.",
    ],
  },
  {
    company: "Llamawood",
    role: "Software Engineering Intern",
    dates: "May – Aug 2024",
    place: "Richmond, VA",
    points: [
      "Led development of the company's first scalable firewood delivery platform, using the Uber Freight API to automate routing, pricing and dispatch in real time.",
      "Brought scattered customer, inventory and delivery data into one back-end system, giving the team usable analytics and better inventory decisions.",
    ],
  },
  {
    company: "Bashpole Software",
    role: "Software Engineering Intern",
    dates: "Nov 2022 – Feb 2023",
    place: "North Webster, IN",
    highlight: "Raised daily active engagement 20% within one release cycle.",
    points: [
      "Led the React and Node.js interface overhaul behind that jump, modernizing how the whole product looks and feels.",
      "Ran peer code reviews that lifted intern throughput 10%, and coached teammates on clean code and test coverage.",
    ],
  },
];

export const projects = [
  {
    name: "Mastery.ai",
    text: "A study companion that explains, quizzes and schedules reviews so what you learn sticks.",
    tags: ["React", "Node.js", "MongoDB", "OpenAI"],
    code: gh("Mastery.ai"),
    image: mastery,
  },
  {
    name: "Boom and Crash 1000 study",
    text: "Can you trade the patterns in Deriv's synthetic indices? I fixed the rules in advance and tested 15 million ticks. The edge didn't survive the costs.",
    tags: ["Python", "MetaTrader 5", "Statistics"],
    code: gh("deriv-research"),
    article:
      "https://medium.com/@shiekwaku100/i-analyzed-15-million-ticks-of-deriv-synthetic-data-the-edge-did-not-survive-the-costs-5e1e85481c4d",
    image: deriv,
  },
  {
    name: "Financial Edge AI",
    text: "Live market data, interactive charts and news sentiment, with an AI assistant you can ask about any ticker.",
    tags: ["TypeScript", "Finnhub", "NLP"],
    code: gh("financial-edge-ai"),
    image: financialEdge,
  },
  {
    name: "Okada real estate AI",
    text: "Ask for “properties above 15K SF with rent below $90” and get ranked results, charts and exports. Built at a hackathon.",
    tags: ["Python", "FastAPI", "React", "RAG"],
    code: gh("Okada-CO-Hackathon"),
    image: okada,
  },
  {
    name: "Sports With Me",
    text: "Swipe to find people nearby for a pick-up game. Built in six weeks and tested with real users.",
    tags: ["Kotlin", "Jetpack Compose", "Firebase"],
    code: gh("Sports-With-Me"),
    image: sports,
  },
  {
    name: "YOLO car detection",
    text: "A custom deep learning model that spots cars in traffic footage, modelled on YOLOv5.",
    tags: ["Python", "TensorFlow"],
    code: gh("YOLO-based-Car-Object-Detection"),
    image: yolo,
  },
  {
    name: "Android Minesweeper",
    text: "The classic, with a timer, flags and a minefield you can resize.",
    tags: ["Kotlin", "Java"],
    code: gh("Android-MineSweeper"),
    image: minesweeper,
  },
  {
    name: "Android weather app",
    text: "Forecasts for wherever you are, using your phone's location.",
    tags: ["Kotlin", "Location API"],
    code: gh("Android-Weather-App"),
    image: weather,
  },
  {
    name: "Android Tic-Tac-Toe",
    text: "Two players, one phone, and a cleaner take on Xs and Os.",
    tags: ["Java", "Android"],
    code: gh("TicTacToe"),
    image: tictactoe,
  },
];

export const smallProjects = [
  { name: "Vacuum robot simulator", text: "Planning under uncertainty with Markov decision processes" },
  { name: "Programming language", text: "An interpreter with closures and higher-order functions" },
  { name: "Assembler and CPU", text: "MIPS assembler in C++, running on a CPU I designed in Logisim" },
];

export const testimonials = [
  {
    quote:
      "Working with Oheneba has been an incredible experience. His expertise in web development has greatly enhanced my understanding of computer science.",
    name: "William",
    role: "Computer Science Student, University of Richmond",
  },
  {
    quote:
      "Oheneba's contributions to our projects at Bashpole Software have been invaluable. His deep understanding of software engineering and attention to detail have significantly improved our product's performance.",
    name: "Rose",
    role: "Software Engineer, Bashpole Software",
  },
  {
    quote:
      "I never thought I'd find someone as passionate about web development as Oheneba. His creativity and dedication shine through in every project he undertakes.",
    name: "Matilda",
    role: "Data Analyst Intern, LlamaWood",
  },
  {
    quote:
      "Give Oheneba a loose product idea and he comes back with a plan, a working build and the trade-offs spelled out. He makes the developers around him better.",
    name: "Henry",
    role: "Teammate, Open Trellis",
  },
  {
    quote:
      "Oheneba can explain a hard idea so that everyone in the room gets it. His students work hard because they know he believes they can do it.",
    name: "Fiona",
    role: "Colleague, Success Academy",
  },
];

export const skills = [
  { group: "Languages", items: "Python, Java, C/C++, Kotlin, TypeScript, R, Swift, C#" },
  { group: "Machine learning", items: "PyTorch, TensorFlow, Keras, scikit-learn, Pandas, NumPy, SciPy" },
  { group: "Web", items: "React, Next.js, Node.js, Django, Tailwind, Three.js" },
  { group: "Data and tools", items: "PostgreSQL, MySQL, MongoDB, PySpark, Airflow, Docker, Firebase, AWS" },
];

export const awards = [
  "Magna Cum Laude, University of Richmond",
  "Upsilon Pi Epsilon, computer science honor society",
  "Mortar Board and Phi Beta Delta honor societies",
  "Civic Business Fellowship",
  "Mathematics Olympiad national finalist, Ghana",
  "MISE Research Olympiad national finalist, Ghana",
  "International Science and Engineering Fair, for self-driving ambulance research",
  "NVIDIA certificate, Fundamentals of Deep Learning",
];
