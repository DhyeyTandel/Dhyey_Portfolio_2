export interface Project {
  sym: string;
  instrument: string;
  edge: string;
  opened: string;
  repo: string;
  blurb: string;
  specs: string[];
  stack: string[];
  sparklineData: number[]; // Array of 10 points for sparkline SVG
}

export interface LogEvent {
  timestamp: string;
  tag: string;
  message: string;
}

export interface PersonalInfo {
  name: string;
  kicker: string;
  role: string;
  resumeUrl: string;
  githubUrl: string;
  linkedinUrl: string;
  email: string;
  venue: string;
  uptime: string;
  status: string;
}

export const personalInfo: PersonalInfo = {
  name: "Dhyey Tandel",
  kicker: "mit bengaluru · open to 2026 swe internships",
  role: "backend & fintech systems — matching engines · protocols · pipelines",
  resumeUrl: "./résumé.pdf",
  githubUrl: "https://github.com/DhyeyTandel",
  linkedinUrl: "https://linkedin.com/in/dhyey-tandel",
  email: "dhyeytandel2005@gmail.com",
  venue: "bengaluru / remote",
  uptime: ">99.9%",
  status: "mkt: open",
};

export const projects: Project[] = [
  {
    sym: "QNTA",
    instrument: "QuantArena",
    edge: "2× engines",
    opened: "2026-02",
    repo: "quantarena",
    blurb: "Full-stack paper-trading platform simulating NSE/BSE markets — featuring live price feeds, seasonal leaderboards, and AI agents trading alongside humans.",
    specs: [
      "Wrote the price-time priority matching engine from scratch with T+1 settlement and circuit breakers",
      "Designed to handle 800–2,000 trades/sec design capacity under load (currently 15 trades/sec live test)",
      "Orchestrated dual-engine parallel execution for hot-standby high availability",
      "Supports 30 concurrent traders (architecture targets <10ms latency and 50,000 WebSockets clients at scale)",
      "Features a Trader Score metric (300-900 scale) based on Sharpe ratio and drawdown"
    ],
    stack: ["FastAPI", "Redis pub/sub", "WebSockets", "PostgreSQL", "React", "Docker"],
    sparklineData: [10, 15, 12, 18, 22, 20, 28, 35, 30, 42],
  },
  {
    sym: "FLUX",
    instrument: "FluxMQ",
    edge: "acks=all",
    opened: "2026-02",
    repo: "FluxMQ",
    blurb: "High-performance distributed message queue built in Python with asyncio implementing a Kafka-like append-only log engine.",
    specs: [
      "Achieved up to 419x throughput gains in localhost benchmarks via pre-serialization, batch-appends, and uvloop",
      "Guarantees zero data loss under acks=all verified via a container-killing chaos testing harness",
      "Avoids head-of-line blocking using connection-level request pipelining for up to 5 concurrent in-flight requests",
      "Implements partition rebalancing using range assignors and offset commits stored on internal topics"
    ],
    stack: ["Python", "asyncio", "Docker", "uvloop", "pytest"],
    sparklineData: [12, 18, 15, 26, 22, 34, 30, 40, 38, 48],
  },
  {
    sym: "MININ",
    instrument: "MiniNet",
    edge: "20% loss ok",
    opened: "2025-09",
    repo: "mininet",
    blurb: "A custom miniature internet simulator implementing TCP-like transport over UDP with Distance Vector routing.",
    specs: [
      "Guarantees message delivery over lossy channels using Go-Back-N with fast retransmit and 4x backoff cap",
      "Sustains reliable packet delivery under simulated loss up to ~20%",
      "Converges routing tables under topology shifts in ~6s (3 hops x 2s update interval) using Distance Vector with poison reverse",
      "Provides CLI tools to spin up virtual nodes, inject packet loss, and inspect routing dynamics"
    ],
    stack: ["Python", "UDP sockets", "asyncio", "DV routing"],
    sparklineData: [8, 12, 10, 14, 13, 19, 17, 24, 22, 32],
  },
  {
    sym: "SHLD",
    instrument: "AI Shield",
    edge: "<10ms tgt",
    opened: "2025-11",
    repo: "ai-shield",
    blurb: "Real-time network intrusion detection and prevention system aggregating per-IP features over sliding windows.",
    specs: [
      "Runs classic signature rules alongside IsolationForest + RandomForest models trained on CICIDS2017",
      "Auto-blocks confirmed network threats at the firewall level using iptables wrappers",
      "Satisfies a sub-10ms packet analysis target latency deployed locally",
      "Streams detection telemetry, live threat alerts, and firewall status to a socket-based web dashboard"
    ],
    stack: ["Python", "Scapy", "scikit-learn", "Flask", "Socket.IO", "iptables"],
    sparklineData: [20, 18, 22, 25, 23, 29, 27, 34, 38, 45],
  },
  {
    sym: "CLDT",
    instrument: "Claude Tracker",
    edge: "100% local",
    opened: "2025-12",
    repo: "claude-usage-tracker",
    blurb: "Privacy-focused status bar widget tracking Claude Code usage statistics, rate limits, and token-based billing locally.",
    specs: [
      "Tracks session/weekly rate-limit gauges and token counts read from local Claude CLI logs",
      "Calculates monthly API spend and alerts when approaching user-defined budgets",
      "Stores keys encrypted at rest using local OS Keychain integration"
    ],
    stack: ["Electron", "Node.js", "Anthropic Admin API"],
    sparklineData: [15, 22, 18, 24, 30, 28, 35, 38, 42, 50],
  },
  {
    sym: "TONE",
    instrument: "Tone Transfer",
    edge: "0 servers",
    opened: "2025-07",
    repo: "tone-transfer",
    blurb: "A serverless event-driven image processing pipeline deployed on AWS that transfers colors and lighting styles.",
    specs: [
      "Processes S3 file drops using AWS Lambda functions matching histogram configurations",
      "Achieves 0 server maintenance overhead by running OpenCV and scikit-image inside serverless containers",
      "Provides endpoint triggers using Amazon API Gateway for reference image uploads"
    ],
    stack: ["AWS Lambda", "S3", "API Gateway", "OpenCV", "scikit-image"],
    sparklineData: [12, 14, 18, 16, 22, 20, 25, 24, 30, 38],
  },
];

export const logEvents: LogEvent[] = [
  { timestamp: "2025-05", tag: "SCHNEIDER ELECTRIC", message: "internship.started — Software Engineering Intern at Bengaluru" },
  { timestamp: "2025-06", tag: "SCHNEIDER ELECTRIC", message: "sql.lifecycles — cut reporting runtime 168h -> 12h (-98% delay)" },
  { timestamp: "2025-06", tag: "SCHNEIDER ELECTRIC", message: "etl.pipeline — built Python pipeline saving 34h/week manual work" },
  { timestamp: "2025-07", tag: "SCHNEIDER ELECTRIC", message: "azure.upload — automated inventory upload of 40M items/week" },
  { timestamp: "2025-07", tag: "SCHNEIDER ELECTRIC", message: "api.testing — covered 40 endpoints, resolved 20+ bugs before prod" },
  { timestamp: "2025-07", tag: "SCHNEIDER ELECTRIC", message: "internship.completed — software engineering credits certified" },
  { timestamp: "2025-09", tag: "MIT-BENGALURU", message: "B.Tech CS terms — focus on distributed systems, networking, OS" },
  { timestamp: "2025-11", tag: "SHLD", message: "ai-shield dual engine network sniffing active" },
  { timestamp: "2026-02", tag: "FLUX", message: "FluxMQ released — distributed Kafka-like message log with zero loss" },
  { timestamp: "2026-02", tag: "QNTA", message: "QuantArena price-time priority matching engine live" },
  { timestamp: "2026-07", tag: "SYS", message: "system active at Bengaluru — open to 2026 swe internships" },
];

export const readmeParagraphs: string[] = [
  "I build the plumbing. The parts of software nobody sees but everything relies on — matching engines, network protocols, and data pipelines. I am a Computer Science undergraduate at Manipal Institute of Technology, Bengaluru (MIT '27) focusing on fintech and high-performance systems.",
  "Recently, I worked as a Software Engineering Intern at Schneider Electric in Bengaluru, where I automated Azure inventory pipelines handling 40M items/week, reduced reporting SQL query runtimes by 98% (from ~1 week to 12 hours), and saved 34 hours of weekly manual work with automated Python ETL routines.",
  "Currently seeking Software Engineering internship roles for 2026. Based in Bengaluru (open to remote). Feel free to submit a contact order ticket below or ping me directly on my channels."
];

export const skills: string[] = [
  "Python",
  "Java",
  "C",
  "JavaScript",
  "TypeScript",
  "SQL",
  "FastAPI",
  "Flask",
  "Node.js",
  "React",
  "WebSockets",
  "PostgreSQL",
  "MySQL",
  "MongoDB",
  "Redis",
  "Docker",
  "Git",
  "Linux",
  "AWS",
  "Azure",
  "asyncio",
  "OpenCV"
];
