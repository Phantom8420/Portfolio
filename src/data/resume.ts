export const resumeProfile = {
  name: "Phantom842",
  title: "Student | Computational Systems Engineer",
};

export const resumeExperience = [
  {
    company: "Adobe Inc.",
    role: "Project Intern",
    period: "4 months",
    bullets: [
      "Completed a project-based work experience program focused on Adobe Express and industry-standard creative workflows.",
      "Collaborated with a 4-member team to develop 5 projects and deliver 10 creative deliverables, incorporating feedback and iterative design improvements.",
    ],
  },
  {
    company: "buildspace",
    role: "buildspace - Nights and Weekends Programme",
    location: "Remote",
    period: "4 months",
    bullets: [
      "Developed an acoustic fire suppression project exploring sound-based fire control, collaborating with a global builder community to iterate on the concept.",
      "Design targets: 30-100 Hz at 100-120 dB, 10-30 cm range, 5-15 s suppression time, 20-30 test trials and a 60-80% target success rate on a small controlled flame.",
    ],
  },
];

export const resumeSkillGroups: { label: string; items: string[] }[] = [
  { label: "Languages", items: ["Python", "Java", "C++", "JavaScript", "SQL"] },
  { label: "Development", items: ["Android Development", "Software Architecture", "AI/ML Systems", "TensorFlow", "Alpaca API", "Quantum ML", "Astropy"] },
  {
    label: "Cybersecurity",
    items: ["Secure Systems", "Network Security", "Threat Analysis", "Data Protection", "LLM Security", "TLS / mTLS"],
  },
  { label: "Blockchain", items: ["Solidity", "Ethereum", "Smart Contracts", "Web3.py", "Hardhat", "ethers.js"] },
  { label: "Tools", items: ["Git", "GitHub", "Linux", "Android Studio", "VS Code", "Bash", "Terraform", "Jupyter", "Grafana"] },
  { label: "Engineering", items: ["Robotics", "Embedded Systems", "Control Systems", "Prototyping", "MQTT", "ESP32", "FPGA", "Isaac Sim"] },
];

export const resumeProjects = [
  {
    title: "tinyinfer",
    subtitle: "CPU Transformer Inference",
    tech: "Python, NumPy, SafeTensors",
    bullets: [
      "Wrote a safetensors loader and a NumPy forward pass (RoPE, RMSNorm, grouped-query attention) for SmolLM2-135M and 360M; 12 of 12 greedy runs of 64 tokens match the official implementation.",
      "Measured logit parity in float32 and float64 (worst float64 difference under 1e-5) and showed the test catches deliberately planted bugs.",
    ],
  },
  {
    title: "Garage",
    subtitle: "Verified Parametric Design Loop",
    tech: "Python, CadQuery, Gmsh, FEA",
    bullets: [
      "Built a parametric CAD to finite-element pipeline (ten-node tetrahedra, about 4 s per design) that passes 18 of 18 verification cases against analytical solutions and scikit-fem.",
      "Added a gate that refuses design results until verification passes, and a mesh study over 20 random designs (peak stress within 4.1% of a finer mesh).",
    ],
  },
  {
    title: "Landfall",
    subtitle: "Currency-Aware Market-Entry Ranking",
    tech: "Python, pandas, statsmodels",
    bullets: [
      "Built a reproducible macro-data pipeline over BIS, IMF, World Bank and FRED sources for 24 currencies, with a SHA-256 manifest and documented data gaps.",
      "Wrote a single quoting-convention layer for exchange rates, backed by data-integrity and FX-convention tests.",
    ],
  },
  {
    title: "Aegis",
    subtitle: "LLM Security Gateway",
    tech: "Python, FastAPI, PostgreSQL, React",
    bullets: [
      "Built a bidirectional LLM security gateway that screens every prompt and response through 8 detectors across 3 tiers (unicode and encoding pre-processing, regex and YARA rules, ML classifiers), mapped to OWASP LLM Top 10 risks.",
      "Added canary-token leak detection and a YAML policy engine (allow/sanitize/challenge/block), with Kafka event streaming, Docker deployment, a WebSocket incident console and precision/recall/F1 benchmarks on labelled attack and benign sets.",
    ],
  },
  {
    title: "OceanEmbed",
    subtitle: "Subsurface Ocean Reconstruction (Hackathon Project)",
    tech: "Python, PyTorch, Geospatial ML",
    bullets: [
      "Built a physics-constrained deep learning pipeline that reconstructs ocean temperature and salinity at 18 depths (0-2,000 m) from satellite surface data, trained on 8,340 Argo profiles matched to satellite passes (Indian Ocean, 2021-2023).",
      "Validated on a held-out Bay of Bengal region (1,044 profiles) and a held-out monsoon season; uncertainty bands calibrate to 81% coverage at the 80% level and 95% at the 95% level.",
    ],
  },
  {
    title: "AI Finance Controller",
    subtitle: "Razorpay AI Buildathon — Track 04",
    tech: "Python, LLM Agents, Streamlit",
    bullets: [
      "Built a reconciliation agent that proves each payment-ledger mismatch with a sandboxed, re-executable script hashed into an append-only chain; on a 60-record test batch it scored precision and recall of 1.0 at about 3,700 records/sec.",
      "Added a whole-batch conservation check that caught a systematic INR 175.87 ledger drift, plus a self-adversarial fuzzing layer that hunts the agent's own blind spots.",
    ],
  },
  {
    title: "UniHealth",
    subtitle: "Healthcare Interoperability Platform",
    tech: "Full Stack Development, Cyber-Security",
    bullets: [
      "Built a cloud-based healthcare interoperability platform enabling secure real-time hospital data exchange using APIs.",
      "Implemented role-based access control and a scalable patient identity system for secure inter-hospital coordination.",
    ],
  },
  {
    title: "Engram",
    subtitle: "Company Brain for Open-Source Projects",
    tech: "Python, FalkorDB, Graph Queries",
    bullets: [
      "Built a temporal knowledge graph from thousands of merged pull requests that shows who actually knows a module, why the code is the way it is, and how much unwritten knowledge leaves when a maintainer does.",
      "Added what-if forks of the graph to simulate a contributor stepping away or a decision being reversed.",
    ],
  },
];
