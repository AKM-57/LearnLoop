export const ROADMAPS = {
  dsa: {
    topicId: "dsa",
    stages: [
      {
        id: "dsa-s1",
        title: "Arrays & Hashing Foundations",
        description: "Master array operations, hash map lookups, sliding window bounds, and two-pointer traversals.",
        duration: "1 Week",
        status: "in-progress",
        subtopics: [
          { title: "Static vs. Dynamic Arrays", desc: "Understanding memory allocation and O(1) random accesses." },
          { title: "Hash Map Implementations", desc: "Collision handling, load factors, and average-case O(1) insertions." },
          { title: "Two-Pointer Strategy", desc: "Optimizing O(N^2) search loops to O(N) by traversing from both boundaries." },
          { title: "Sliding Window Core Patterns", desc: "Dynamically resizing array ranges to track maximum/minimum sub-ranges." }
        ]
      },
      {
        id: "dsa-s2",
        title: "Linked Lists, Stacks & Queues",
        description: "Explore linear sequential data structures, pointer manipulations, and FIFO/LIFO ordering.",
        duration: "1 Week",
        status: "locked",
        subtopics: [
          { title: "Singly & Doubly Linked Lists", desc: "Node pointer linkages, boundary edge conditions, and sentinel nodes." },
          { title: "List Reversal & Cycle Detection", desc: "Implementing in-place reversals and Floyd's Tortoise and Hare algorithm." },
          { title: "Stacks (LIFO)", desc: "Push/pop bounds and bracket matching compiler parsers." },
          { title: "Queues (FIFO)", desc: "Enqueue/dequeue ring buffers and dual-stack queue designs." }
        ]
      },
      {
        id: "dsa-s3",
        title: "Recursion & Binary Search Trees",
        description: "Divide and conquer problems, recursive call-stacks, and binary search properties.",
        duration: "1.5 Weeks",
        status: "locked",
        subtopics: [
          { title: "Call Stack Mechanics", desc: "Recursive base cases, stack overflow risks, and tail call optimizations." },
          { title: "Binary Trees & Traversals", desc: "In-order, pre-order, post-order, and level-order breadth search." },
          { title: "Binary Search Trees (BST)", desc: "Left-smaller right-larger insertion, deletion, and search properties." }
        ]
      },
      {
        id: "dsa-s4",
        title: "Graphs & Pathfinding Networks",
        description: "Map nodes and edges. Traverse complex graph topologies and find shortest routes.",
        duration: "2 Weeks",
        status: "locked",
        subtopics: [
          { title: "Representations: Adjacency Matrix vs List", desc: "Tradeoffs in memory footprints and edge check efficiency." },
          { title: "Depth First Search (DFS)", desc: "Recursive graph explorations and cycle checking protocols." },
          { title: "Breadth First Search (BFS)", desc: "Queue-based level traversals and short path hops on unweighted graphs." },
          { title: "Dijkstra's Algorithm", desc: "Priority queue pathfinders for single-source short paths on weighted graphs." }
        ]
      },
      {
        id: "dsa-s5",
        title: "Dynamic Programming (DP) Summit",
        description: "Solve complex problems by breaking them into overlapping subproblems and memoizing results.",
        duration: "2 Weeks",
        status: "locked",
        subtopics: [
          { title: "Memoization (Top-Down)", desc: "Caching recursive outputs using hash maps or array buffers." },
          { title: "Tabulation (Bottom-Up)", desc: "Constructing multi-dimensional arrays iteratively to compute answers." },
          { title: "Classic 1D DP Problems", desc: "Climbing stairs, house robber, and Fibonacci sequences." }
        ]
      }
    ]
  },
  webdev: {
    topicId: "webdev",
    stages: [
      {
        id: "webdev-s1",
        title: "Semantic HTML5 & Modern CSS Layouts",
        description: "Create accessible page structures and arrange layouts with Flexbox and CSS Grid.",
        duration: "1 Week",
        status: "in-progress",
        subtopics: [
          { title: "Semantic Tags", desc: "Header, nav, main, article, footer, and their SEO/Accessibility importance." },
          { title: "Flexbox Layouts", desc: "Aligning items, justifying content, and distributing space along axes." },
          { title: "CSS Grid structures", desc: "Defining template areas, grid gaps, auto-fit, and minmax sizing patterns." }
        ]
      },
      {
        id: "webdev-s2",
        title: "JS ES6+ Logic & Async Operations",
        description: "Unravel advanced JavaScript, scope systems, closures, promises, and network requests.",
        duration: "1.5 Weeks",
        status: "locked",
        subtopics: [
          { title: "Block Scopes & Closures", desc: "Let/const limitations, lexical scope binding, and closures." },
          { title: "DOM Nodes Manipulation", desc: "Selecting objects, listening to event flows, and dynamically modifying HTML styles." },
          { title: "Promises & Event Loop", desc: "Synchronous vs asynchronous processing, and Microtask queues." }
        ]
      },
      {
        id: "webdev-s3",
        title: "React Core Framework & Hooks",
        description: "Build reactive user interfaces using component models, rendering trees, and hooks.",
        duration: "2 Weeks",
        status: "locked",
        subtopics: [
          { title: "React Component lifecycle", desc: "Props vs React state, mounting trees, and virtual DOM diffing logic." },
          { title: "useState & useEffect hooks", desc: "Handling local variables and triggers for API calls or document listeners." },
          { title: "Handling Forms & Events", desc: "Controlled inputs vs uncontrolled inputs, and event bubbling prevention." }
        ]
      },
      {
        id: "webdev-s4",
        title: "Backend HTTP Servers & API Design",
        description: "Construct Node.js backends, process request routing, and implement security middleware.",
        duration: "2 Weeks",
        status: "locked",
        subtopics: [
          { title: "Node.js runtime basics", desc: "CommonJS vs ESM modules, file reading/writing, and stream operations." },
          { title: "Express Server routing", desc: "Mapping routes for GET, POST, PUT, DELETE, and processing parameters." },
          { title: "Express Middleware", desc: "Validating headers, enabling CORS, parsing JSON, and handling exceptions." }
        ]
      },
      {
        id: "webdev-s5",
        title: "Databases & Full-Stack Deployment",
        description: "Connect servers to data stores, run queries, and launch products to the cloud.",
        duration: "1.5 Weeks",
        status: "locked",
        subtopics: [
          { title: "NoSQL vs Relational Databases", desc: "Contrasting MongoDB document patterns with SQL tabular relationships." },
          { title: "Mongoose ODM schemas", desc: "Creating schemas, validation rules, and indexing collections for speed." },
          { title: "Production Hosting pipelines", desc: "Hosting frontend bundles on Vercel and backend services on Render/Heroku." }
        ]
      }
    ]
  },
  datascience: {
    topicId: "datascience",
    stages: [
      {
        id: "ds-s1",
        title: "Python Data Analysis Basics",
        description: "Learn Python fundamentals, data structures, and statistical packages for scientific operations.",
        duration: "1 Week",
        status: "in-progress",
        subtopics: [
          { title: "Lists, Dicts & Tuples", desc: "Understanding mutability, lookup speeds, and list comprehensions." },
          { title: "Control Flow & Functions", desc: "Writing loops, writing modular functions, and exception handling blocks." },
          { title: "Jupyter Notebook Environments", desc: "Interactive development, cell executions, and document annotations." }
        ]
      },
      {
        id: "ds-s2",
        title: "Data Manipulation (NumPy & Pandas)",
        description: "Wrangle tabular and numerical structures, handle missing data, and merge dataframes.",
        duration: "1.5 Weeks",
        status: "locked",
        subtopics: [
          { title: "NumPy Vector Arrays", desc: "Vectorized arithmetic operations, array indexing, and broadcasting." },
          { title: "Pandas DataFrame structures", desc: "Reading CSV files, indexing, selecting columns, and slicing datasets." },
          { title: "Data Cleaning processes", desc: "Imputing empty values, filtering duplicates, and converting types." }
        ]
      },
      {
        id: "ds-s3",
        title: "Exploratory Data Visualization",
        description: "Generate charts to discover trends, evaluate outliers, and find relationships.",
        duration: "1 Week",
        status: "locked",
        subtopics: [
          { title: "Matplotlib Foundations", desc: "Plotting line graphs, scatter plots, error bars, and custom layouts." },
          { title: "Seaborn Styling Engine", desc: "Rendering heatmaps, box plots, violin distribution charts, and theme sets." },
          { title: "Interactive Plots", desc: "Generating HTML-based zoomable charts using Plotly/Bokeh." }
        ]
      },
      {
        id: "ds-s4",
        title: "Statistics & Probability Foundations",
        description: "Understand variables distributions, probability formulas, and testing scientific assumptions.",
        duration: "1.5 Weeks",
        status: "locked",
        subtopics: [
          { title: "Descriptive Statistics", desc: "Calculating mean, median, mode, standard deviation, and variance metrics." },
          { title: "Probability Distributions", desc: "Normal, Binomial, and Poisson behaviors, and Central Limit Theorem." },
          { title: "Hypothesis Testing", desc: "Defining null/alternative statements, finding p-values, and using t-tests." }
        ]
      },
      {
        id: "ds-s5",
        title: "Machine Learning (Scikit-Learn)",
        description: "Train regressions, apply classifications, and optimize algorithms for predictive outputs.",
        duration: "2 Weeks",
        status: "locked",
        subtopics: [
          { title: "Supervised vs Unsupervised ML", desc: "Label-based learning arrays vs unlabeled clustering algorithms." },
          { title: "Linear & Logistic Regression", desc: "Line fit equations and logit threshold bounds for classifications." },
          { title: "Decision Trees & Random Forests", desc: "Splitting branches on entropy gains and bagging ensembles." }
        ]
      }
    ]
  },
  ml: {
    topicId: "ml",
    stages: [
      {
        id: "ml-s1",
        title: "Math & Python Foundations",
        description: "Learn linear algebra matrices, calculus derivatives, and basic Python ML modules.",
        duration: "1.5 Weeks",
        status: "in-progress",
        subtopics: [
          { title: "Linear Algebra Matrices", desc: "Matrix multiplication, dot products, eigenvalues and vectors." },
          { title: "Calculus Derivatives", desc: "Partial derivatives, chain rule, and gradient descent updates." },
          { title: "Python Scientific Stack", desc: "Working with NumPy vectors and importing Scikit-Learn structures." }
        ]
      },
      {
        id: "ml-s2",
        title: "Supervised Learning Algorithms",
        description: "Explore core supervised models for classification and regression tasks.",
        duration: "2 Weeks",
        status: "locked",
        subtopics: [
          { title: "Linear & Logistic Regressions", desc: "Fitting lines and optimizing sigmoid boundary limits." },
          { title: "Decision Trees & Random Forests", desc: "Splitting criteria, Gini impurity, and ensemble bagging." },
          { title: "Support Vector Machines (SVM)", desc: "Hyperplane margins and kernel tricks for non-linear mappings." }
        ]
      },
      {
        id: "ml-s3",
        title: "Unsupervised Clustering & Dimensions",
        description: "Learn to group unlabeled data and reduce feature dimensionality.",
        duration: "1.5 Weeks",
        status: "locked",
        subtopics: [
          { title: "K-Means Clustering", desc: "Centroid updates, distance metrics, and elbow evaluation methods." },
          { title: "Principal Component Analysis (PCA)", desc: "Covariance matrices and projecting high-dimensions to lower states." },
          { title: "Anomaly Detection", desc: "Fitting Gaussian distributions to capture outlier data nodes." }
        ]
      },
      {
        id: "ml-s4",
        title: "Neural Networks & Deep Learning",
        description: "Examine multi-layer perceptrons, convolutional networks, and training backpropagation.",
        duration: "2 Weeks",
        status: "locked",
        subtopics: [
          { title: "Multi-Layer Perceptron (MLP)", desc: "Activation functions (ReLU, Sigmoid), weights bias, and forward pass." },
          { title: "Backpropagation algorithm", desc: "Computing loss errors and updating weights via gradient derivatives." },
          { title: "Convolutional Networks (CNN)", desc: "Kernels filters, pooling strides, and spatial image processing." }
        ]
      },
      {
        id: "ml-s5",
        title: "MLOps & Model Deployment",
        description: "Deploy trained models to production endpoints and monitor performance.",
        duration: "1 Week",
        status: "locked",
        subtopics: [
          { title: "Model Serialization", desc: "Saving weights using Pickle, Joblib, or ONNX runtimes." },
          { title: "Flask/FastAPI REST APIs", desc: "Wrapping models in HTTP route methods to process input requests." },
          { title: "Docker Containerization", desc: "Packaging Python environments and dependencies for stable hosting." }
        ]
      }
    ]
  },
  aws: {
    topicId: "aws",
    stages: [
      {
        id: "aws-s1",
        title: "Cloud Infrastructure Fundamentals",
        description: "Gain core knowledge of global virtualization and fundamental cloud paradigms.",
        duration: "1 Week",
        status: "in-progress",
        subtopics: [
          { title: "Cloud Deployment Types", desc: "Public vs Private vs Hybrid infrastructures and cloud benefit principles." },
          { title: "AWS Global Architecture", desc: "Regions, Availability Zones (AZs), and Edge locations." },
          { title: "AWS Management Console", desc: "Navigating tools dashboard and configuring the AWS CLI credentials." }
        ]
      },
      {
        id: "aws-s2",
        title: "Compute & Auto-Scaling Services",
        description: "Set up virtual servers, load balancers, and serverless compute functions.",
        duration: "1.5 Weeks",
        status: "locked",
        subtopics: [
          { title: "Elastic Compute Cloud (EC2)", desc: "Selecting instance types, key pairs, and security group rules." },
          { title: "AWS Lambda (Serverless)", desc: "Writing stateless trigger functions and managing execution scopes." },
          { title: "Auto-Scaling & Load Balancers", desc: "Distributing network requests and scaling instances dynamically." }
        ]
      },
      {
        id: "aws-s3",
        title: "AWS Storage & Database Engines",
        description: "Learn global cloud storage solutions and relational vs. non-relational database services.",
        duration: "1.5 Weeks",
        status: "locked",
        subtopics: [
          { title: "Simple Storage Service (S3)", desc: "Creating buckets, object storage logic, and hosting static sites." },
          { title: "Relational Database Service (RDS)", desc: "Deploying managed SQL engines with multi-AZ failovers." },
          { title: "DynamoDB (NoSQL)", desc: "Key-value schema-less storage, read/write capacities, and query indexes." }
        ]
      },
      {
        id: "aws-s4",
        title: "Networking & VPC Structures",
        description: "Design isolated cloud networks, subnets, route tables, and DNS setups.",
        duration: "1.5 Weeks",
        status: "locked",
        subtopics: [
          { title: "Virtual Private Cloud (VPC)", desc: "Mapping CIDR blocks, public vs private subnets, and internet gateways." },
          { title: "Route 53 (DNS)", desc: "Registering domain records and routing policies." },
          { title: "AWS CloudFront", desc: "Configuring global content delivery networks (CDNs) with cache origins." }
        ]
      },
      {
        id: "aws-s5",
        title: "IAM Security & Billing Management",
        description: "Govern users permissions, monitor audits, and manage resource budgets.",
        duration: "1 Week",
        status: "locked",
        subtopics: [
          { title: "Identity & Access Management (IAM)", desc: "Creating policies, group hierarchies, roles, and MFA parameters." },
          { title: "AWS CloudWatch & CloudTrail", desc: "Monitoring resource metrics logs and auditing API requests." },
          { title: "Cost Explorer & Budgets", desc: "Setting up alarm limits to prevent unexpected cloud invoice charges." }
        ]
      }
    ]
  },
  uiux: {
    topicId: "uiux",
    stages: [
      {
        id: "uiux-s1",
        title: "Design Thinking & UX Foundations",
        description: "Master user-centric theories, research methodologies, and mapping user journeys.",
        duration: "1 Week",
        status: "in-progress",
        subtopics: [
          { title: "Design Thinking Steps", desc: "Empathize, Define, Ideate, Prototype, Test framework." },
          { title: "User Persona Creation", desc: "Conducting user interviews and consolidating findings into user profiles." },
          { title: "User Journey Mapping", desc: "Documenting timeline interactions, pain points, and product opportunities." }
        ]
      },
      {
        id: "uiux-s2",
        title: "Information Architecture & Wireframes",
        description: "Organize site contents structure and construct low-fidelity layout plans.",
        duration: "1 Week",
        status: "locked",
        subtopics: [
          { title: "Sitemaps & Card Sorting", desc: "Grouping features logically and mapping structural page links." },
          { title: "Low-Fidelity Sketching", desc: "Drafting rapid hand sketches of interface layouts." },
          { title: "Digital Wireframing (Figma)", desc: "Converting sketches into gray-box grid frames inside Figma." }
        ]
      },
      {
        id: "uiux-s3",
        title: "UI Styling & Typography Systems",
        description: "Learn visual hierarchy rules, color theories, and typographic grids.",
        duration: "1.5 Weeks",
        status: "locked",
        subtopics: [
          { title: "Visual Hierarchy", desc: "Using sizing scale, negative space, and contrasts to direct eye focus." },
          { title: "Color Theory & Contrast", desc: "Harmonizing palettes and satisfying WCAG 2.1 accessibility benchmarks." },
          { title: "Grid Systems & Sizing", desc: "Applying 8px layout grids to space columns, cards, and text components." }
        ]
      },
      {
        id: "uiux-s4",
        title: "High-Fidelity Prototyping & Motion",
        description: "Build interactive high-fidelity mocks with transitions, animations, and flows.",
        duration: "1.5 Weeks",
        status: "locked",
        subtopics: [
          { title: "Figma Component Sets", desc: "Creating master components, variant states (hover/pressed), and auto-layouts." },
          { title: "Interactive Prototyping", desc: "Wiring navigation links, overlays, and modal displays." },
          { title: "Smart Animate & Motion", desc: "Creating spring transitions and animated loaders for high fidelity." }
        ]
      },
      {
        id: "uiux-s5",
        title: "Usability Testing & Developer Handoff",
        description: "Conduct tests on prototypes, analyze feedback metrics, and prepare specs handoff.",
        duration: "1 Week",
        status: "locked",
        subtopics: [
          { title: "Usability Test Plans", desc: "Writing scenarios, task guides, and recording user testing responses." },
          { title: "Heuristic Evaluations", desc: "Auditing layout designs against Nielsen's 10 usability guidelines." },
          { title: "Developer Handoff Specs", desc: "Documenting CSS margins, fonts, assets export, and redline guides." }
        ]
      }
    ]
  },
  marketing: {
    topicId: "marketing",
    stages: [
      {
        id: "marketing-s1",
        title: "SEO Foundations & Content Strategy",
        description: "Optimize web search rankings and align organic content campaigns.",
        duration: "1 Week",
        status: "in-progress",
        subtopics: [
          { title: "Keyword Research", desc: "Finding high-volume, low-competition keywords via Google Planner." },
          { title: "On-Page SEO Opts", desc: "Optimizing title tags, headers structure, meta descriptions, and image alt text." },
          { title: "Technical SEO basics", desc: "Managing site XML sitemaps, robots.txt bounds, and page speed index." }
        ]
      },
      {
        id: "marketing-s2",
        title: "Social Media & Community Building",
        description: "Manage brand visibility, post organic assets, and build online communities.",
        duration: "1 Week",
        status: "locked",
        subtopics: [
          { title: "Platform Algorithms", desc: "Comparing engagement patterns of LinkedIn, Instagram, and Twitter." },
          { title: "Content Calendars", desc: "Scheduling posts, formatting assets, and planning launch cycles." },
          { title: "Community Moderation", desc: "Listening to user feedback, answering questions, and building forums." }
        ]
      },
      {
        id: "marketing-s3",
        title: "Paid Advertising (Google & Meta Ads)",
        description: "Plan budget spending campaigns, design ad creatives, and track target conversions.",
        duration: "1.5 Weeks",
        status: "locked",
        subtopics: [
          { title: "Meta Ads Manager", desc: "Defining custom target demographics, lookalike audiences, and tracking pixels." },
          { title: "Google Search Ads", desc: "Structuring bidding scopes, target match keywords, and writing copy text." },
          { title: "A/B Testing Creatives", desc: "Testing variations of banners, headers, and call-to-actions." }
        ]
      },
      {
        id: "marketing-s4",
        title: "Email Marketing & CRM Funnels",
        description: "Acquire leads, build automated email sequences, and nurture prospects.",
        duration: "1.5 Weeks",
        status: "locked",
        subtopics: [
          { title: "Lead Magnet Creation", desc: "Designing free checklists, guides, or trials to acquire email leads." },
          { title: "Drip Email Sequences", desc: "Configuring onboarding drips, value-adds, and promo campaigns." },
          { title: "Audience Segmentation", desc: "Dividing email lists by user engagement levels and buying intent." }
        ]
      },
      {
        id: "marketing-s5",
        title: "Marketing Analytics & Attribution",
        description: "Analyze campaign data, measure ROI, and map conversions.",
        duration: "1 Week",
        status: "locked",
        subtopics: [
          { title: "Google Analytics 4 (GA4)", desc: "Setting up web event trackers, conversion funnels, and bounce metrics." },
          { title: "UTM Parameters tracking", desc: "Creating campaign URL query codes to identify traffic origins." },
          { title: "Attribution Models", desc: "Contrasting first-touch, last-touch, and multi-touch credit assignments." }
        ]
      }
    ]
  },
  pm: {
    topicId: "pm",
    stages: [
      {
        id: "pm-s1",
        title: "Product Management Fundamentals",
        description: "Understand the product lifecycle and prioritize customer issues.",
        duration: "1 Week",
        status: "in-progress",
        subtopics: [
          { title: "PM Roles & Functions", desc: "Understanding the bridge between engineering, design, and business." },
          { title: "Product Life Cycle", desc: "Introduction, growth, maturity, and decline phases of features." },
          { title: "Customer Interviews", desc: "Conducting user discovery calls and documenting user complaints." }
        ]
      },
      {
        id: "pm-s2",
        title: "Product Discovery & Market Validation",
        description: "Validate opportunities, analyze competitors, and define MVP bounds.",
        duration: "1 Week",
        status: "locked",
        subtopics: [
          { title: "Competitor Matrices", desc: "Mapping competitor feature overlaps and market pricing scopes." },
          { title: "Minimum Viable Product (MVP)", desc: "Defining the narrowest feature scope to validate core value claims." },
          { title: "Product Market Fit (PMF)", desc: "Measuring user retention cohorts and validation indicators." }
        ]
      },
      {
        id: "pm-s3",
        title: "Metrics, Strategy & Roadmap Planning",
        description: "Define KPIs, align product vision, and build functional roadmaps.",
        duration: "1.5 Weeks",
        status: "locked",
        subtopics: [
          { title: "North Star Metric & KPIs", desc: "Establishing core success indicators and connecting them to team benchmarks." },
          { title: "Prioritization Frameworks", desc: "Using RICE (Reach, Impact, Confidence, Effort) or MoSCoW parameters." },
          { title: "Roadmap Construction", desc: "Building timeline themes (Now, Next, Later) instead of strict date deadlines." }
        ]
      },
      {
        id: "pm-s4",
        title: "Writing Specs & Agile Execution",
        description: "Compose clear PRDs, coordinate user stories, and manage agile sprint boards.",
        duration: "1.5 Weeks",
        status: "locked",
        subtopics: [
          { title: "Product Requirement Documents (PRDs)", desc: "Writing specs details, user stories, acceptance criteria, and edge states." },
          { title: "Sprint Planning & Backlogs", desc: "Grooming backlogs, sizing task tickets, and planning 2-week iterations." },
          { title: "Cross-Functional Syncs", desc: "Facilitating standups, design reviews, and engineering sync calls." }
        ]
      },
      {
        id: "pm-s5",
        title: "Product Launch & Post-Launch Analysis",
        description: "Coordinate go-to-market strategies, gather user feedback, and iterate features.",
        duration: "1 Week",
        status: "locked",
        subtopics: [
          { title: "Go-To-Market (GTM) Strategy", desc: "Aligning marketing, sales, and support loops for product launches." },
          { title: "A/B Testing launches", desc: "Releasing features to control/variant subsets and analyzing behaviors." },
          { title: "Feedback loops iteration", desc: "Auditing NPS scores, support tickets, and drafting next roadmap steps." }
        ]
      }
    ]
  },
  cybersecurity: {
    topicId: "cybersecurity",
    stages: [
      {
        id: "cyber-s1",
        title: "Security Foundations & Linux Basics",
        description: "Master security principles, port properties, and shell operations.",
        duration: "1 Week",
        status: "in-progress",
        subtopics: [
          { title: "CIA Triad principles", desc: "Confidentiality, Integrity, and Availability foundations." },
          { title: "TCP/IP Port Protocols", desc: "Understanding HTTP, HTTPS, SSH, FTP, DNS, and network packet structures." },
          { title: "Linux Command Line Security", desc: "Managing file permissions (chmod, chown) and auditing running processes." }
        ]
      },
      {
        id: "cyber-s2",
        title: "Network Security & Cryptography Basics",
        description: "Learn encryption standards, firewall setups, and packet capture tools.",
        duration: "1 Week",
        status: "locked",
        subtopics: [
          { title: "Symmetric vs Asymmetric Encryptions", desc: "Contrasting AES keys with RSA public-private key exchanges." },
          { title: "Firewalls & VPNs configuration", desc: "Setting up rules, packet filtering limits, and secure tunnel nodes." },
          { title: "Wireshark Packet Analysis", desc: "Capturing network packet frames and analyzing protocol handshakes." }
        ]
      },
      {
        id: "cyber-s3",
        title: "Penetration Testing & Attack Frameworks",
        description: "Understand exploit methods, vulnerability audits, and defense responses.",
        duration: "1.5 Weeks",
        status: "locked",
        subtopics: [
          { title: "OWASP Top 10 web vulnerabilities", desc: "Auditing SQL injection, XSS scripting, and broken authentication locks." },
          { title: "Nmap Network Scanning", desc: "Running network port scans to discover active hosts and open interfaces." },
          { title: "Metasploit Exploit framework", desc: "Understanding the lifecycle of scanning, picking payloads, and executing exploits." }
        ]
      },
      {
        id: "cyber-s4",
        title: "Threat Detection & Security Operations",
        description: "Deploy SIEM tools, analyze logs, and identify potential compromises.",
        duration: "1.5 Weeks",
        status: "locked",
        subtopics: [
          { title: "SIEM Dashboard Monitoring", desc: "Consolidating log files with Splunk or Elastic Security configurations." },
          { title: "Intrusion Detection Systems (IDS)", desc: "Writing signature patterns to trigger warnings on anomalous behaviors." },
          { title: "Log Analysis Investigations", desc: "Auditing auth logs, firewalls, and server access history sheets." }
        ]
      },
      {
        id: "cyber-s5",
        title: "Incident Response & Auditing Plans",
        description: "Formulate disaster response plans, contain breaches, and document audits.",
        duration: "1 Week",
        status: "locked",
        subtopics: [
          { title: "Incident Response Steps", desc: "Preparation, Identification, Containment, Eradication, Recovery framework." },
          { title: "Digital Forensic basics", desc: "Creating storage image drives and checking file hashes." },
          { title: "Compliance Audits", desc: "Understanding SOC2, ISO27001, and HIPAA data compliance regulations." }
        ]
      }
    ]
  },
  mobile: {
    topicId: "mobile",
    stages: [
      {
        id: "mobile-s1",
        title: "Mobile Development Architectures",
        description: "Compare native languages and configure mobile development environments.",
        duration: "1 Week",
        status: "in-progress",
        subtopics: [
          { title: "Native vs Cross-Platform", desc: "Contrasting Swift/Kotlin with React Native and Flutter frameworks." },
          { title: "Xcode & Android Studio Setup", desc: "Configuring SDK emulators and simulator runtimes." },
          { title: "App Components lifecycle", desc: "State boundaries: active, background, suspended, inactive." }
        ]
      },
      {
        id: "mobile-s2",
        title: "Declarative UI Frameworks",
        description: "Build reactive layouts using SwiftUI or Jetpack Compose interfaces.",
        duration: "1.5 Weeks",
        status: "locked",
        subtopics: [
          { title: "Layout Stacks & Components", desc: "VStack/HStack (SwiftUI) or Row/Column (Compose) layout models." },
          { title: "State & Binding variables", desc: "Managing reactive data updates within local view trees." },
          { title: "List views & Grids rendering", desc: "Rendering scroll lists with lazy loads to preserve system memory." }
        ]
      },
      {
        id: "mobile-s3",
        title: "Navigation & API Integration",
        description: "Configure app route views and connect to backend HTTP APIs.",
        duration: "1.5 Weeks",
        status: "locked",
        subtopics: [
          { title: "Client Router navigation", desc: "Pushing view states and passing parameters between screen stacks." },
          { title: "Fetching Web REST APIs", desc: "Parsing JSON payloads and handling network drops." },
          { title: "Local Image caching", desc: "Downloading and saving images locally to speed up feed loading." }
        ]
      },
      {
        id: "mobile-s4",
        title: "Local Database Storage",
        description: "Persist user settings and store structured data locally on devices.",
        duration: "1 Week",
        status: "locked",
        subtopics: [
          { title: "Key-Value Preferences Storage", desc: "Saving tokens and settings toggles using local device preferences." },
          { title: "SQLite & CoreData/Room Database", desc: "Creating local schemas, writing query indexes, and caching data models." },
          { title: "Offline Sync Strategy", desc: "Queuing database operations to upload when network connections return." }
        ]
      },
      {
        id: "mobile-s5",
        title: "App Publishing Pipelines",
        description: "Verify app bundles, configure store listings, and deploy live packages.",
        duration: "1 Week",
        status: "locked",
        subtopics: [
          { title: "Beta TestFlight Deployments", desc: "Deploying dev test packages to external testers." },
          { title: "App Store & Google Play metadata", desc: "Creating screenshots assets, description texts, and privacy policies." },
          { title: "Release Signatures signing", desc: "Generating release certificate keys and submitting packages for review." }
        ]
      }
    ]
  },
  analytics: {
    topicId: "analytics",
    stages: [
      {
        id: "analytics-s1",
        title: "SQL Databases Queries",
        description: "Learn relational database structures, database connections, and SELECT queries.",
        duration: "1 Week",
        status: "in-progress",
        subtopics: [
          { title: "Relational Schemas", desc: "Understanding tables, primary keys, and foreign key relations." },
          { title: "Basic SELECT & Joins", desc: "Filtering tables with WHERE, sorting, and executing INNER/LEFT JOINS." },
          { title: "Aggregation & GroupBy", desc: "Computing metrics using COUNT, SUM, AVG, and filtering with HAVING." }
        ]
      },
      {
        id: "analytics-s2",
        title: "Advanced SQL & Warehouses",
        description: "Write subqueries, window functions, and organize analytics datasets.",
        duration: "1 Week",
        status: "locked",
        subtopics: [
          { title: "Subqueries & CTEs", desc: "Nesting queries and declaring temporary tables via Common Table Expressions." },
          { title: "Window Functions", desc: "Computing rolling averages and rankings using ROW_NUMBER and PARTITION BY." },
          { title: "Data Warehouses concepts", desc: "Star vs Snowflake database schemas, and loading tables into BigQuery/Snowflake." }
        ]
      },
      {
        id: "analytics-s3",
        title: "Business Intelligence (BI) Dashboards",
        description: "Build interactive data visualizations and reports using Tableau or PowerBI.",
        duration: "1.5 Weeks",
        status: "locked",
        subtopics: [
          { title: "Data Connections", desc: "Importing SQL data tables and configuring live vs cached connections." },
          { title: "Visual Charts setup", desc: "Designing line plots, scatter plots, dual-axis graphs, and map grids." },
          { title: "Interactive Dashboards", desc: "Connecting parameter filters to allow business users to inspect data groups." }
        ]
      },
      {
        id: "analytics-s4",
        title: "Cohort Analysis & Funnel Metrics",
        description: "Analyze customer behaviors, conversion funnels, and retention over time.",
        duration: "1.5 Weeks",
        status: "locked",
        subtopics: [
          { title: "Cohort Retention Matrices", desc: "Grouping users by signup date and tracking active return patterns." },
          { title: "Conversion Funnels", desc: "Identifying drop-off percentages along multistep checkout flows." },
          { title: "A/B Testing Analytics", desc: "Checking statistical significance of user metric differences (Chi-Square/T-Test)." }
        ]
      },
      {
        id: "analytics-s5",
        title: "Reporting & Decision Frameworks",
        description: "Synthesize dashboards metrics into executive summaries and recommendations.",
        duration: "1 Week",
        status: "locked",
        subtopics: [
          { title: "Executive Presentations", desc: "Structuring reports around key business questions rather than raw metrics." },
          { title: "Data Storytelling", desc: "Using highlighting, labels, and text guides to make dashboards actionable." },
          { title: "ETL pipelines automation", desc: "Scheduling daily dashboard updates and log audits." }
        ]
      }
    ]
  },
  devops: {
    topicId: "devops",
    stages: [
      {
        id: "devops-s1",
        title: "Linux, Shell & Git versioning",
        description: "Master Linux terminal operations, bash automation scripts, and Git flows.",
        duration: "1 Week",
        status: "in-progress",
        subtopics: [
          { title: "Linux Filesystem CLI", desc: "Navigating structures, checking system logs, and searching with Grep/AWK." },
          { title: "Bash Shell Scripting", desc: "Writing loop statements, parsing system variables, and scheduling Cron jobs." },
          { title: "Git Version Control flows", desc: "Branch mergers, resolving conflicts, rebasing branches, and tag releases." }
        ]
      },
      {
        id: "devops-s2",
        title: "Docker Containerization",
        description: "Package applications and environments into lightweight, portable containers.",
        duration: "1 Week",
        status: "locked",
        subtopics: [
          { title: "Writing Dockerfiles", desc: "Choosing parent images, copying files, installing dependencies, and exposing ports." },
          { title: "Docker Volumes & Networks", desc: "Persisting container data and connecting multi-container networks." },
          { title: "Docker Compose stacks", desc: "Configuring multi-container applications (e.g. app + database) with YAML files." }
        ]
      },
      {
        id: "devops-s3",
        title: "CI/CD Integration Pipelines",
        description: "Automate app testing, container builds, and deployment steps.",
        duration: "1.5 Weeks",
        status: "locked",
        subtopics: [
          { title: "GitHub Actions Workflows", desc: "Writing YAML configurations to trigger tests and builds on code push." },
          { title: "Artifact Registries", desc: "Uploading compiled container images to DockerHub or AWS ECR." },
          { title: "Blue-Green Deployments", desc: "Setting up zero-downtime routing strategies to update production servers." }
        ]
      },
      {
        id: "devops-s4",
        title: "Infrastructure as Code (IaC)",
        description: "Declare and manage cloud resources programmatically using Terraform.",
        duration: "1.5 Weeks",
        status: "locked",
        subtopics: [
          { title: "Terraform Configurations", desc: "Declaring provider blocks, resources, and variable structures." },
          { title: "State File management", desc: "Understanding the local vs remote state locking protocols." },
          { title: "Ansible Config Management", desc: "Writing playbooks to automate system installations on servers." }
        ]
      },
      {
        id: "devops-s5",
        title: "Kubernetes Orchestration",
        description: "Scale, monitor, and manage container deployments across server clusters.",
        duration: "2 Weeks",
        status: "locked",
        subtopics: [
          { title: "Kubernetes Architecture", desc: "Understanding pods, deployment structures, services routing, and namespaces." },
          { title: "Helm Package Manager", desc: "Packaging Kubernetes resources and values overrides files." },
          { title: "Prometheus & Grafana logs", desc: "Tracking CPU utilization, network traffic, and node errors logs." }
        ]
      }
    ]
  },
  blockchain: {
    topicId: "blockchain",
    stages: [
      {
        id: "chain-s1",
        title: "Blockchain & Cryptography Fundamentals",
        description: "Understand decentralized ledgers, mining consensus, and cryptographic hashes.",
        duration: "1 Week",
        status: "in-progress",
        subtopics: [
          { title: "Distributed Ledger Technology", desc: "Comparing centralization database logs with decentralized nodes networks." },
          { title: "Consensus Algorithms", desc: "Proof of Work (PoW) hash limits vs Proof of Stake (PoS) validator pools." },
          { title: "Public Key Cryptography", desc: "Elliptic curve hashes, transaction signatures, and address derivations." }
        ]
      },
      {
        id: "chain-s2",
        title: "Solidity Smart Contracts",
        description: "Compose smart contracts using Solidity syntax and understand execution gas costs.",
        duration: "1.5 Weeks",
        status: "locked",
        subtopics: [
          { title: "Solidity Syntax Types", desc: "Declaring variables, mappings arrays, struct properties, and state scopes." },
          { title: "Functions & Modifiers", desc: "Adding permissions checks and validating requirements via require statements." },
          { title: "Gas Optimizations", desc: "Understanding EVM execution costs and structuring memory variables." }
        ]
      },
      {
        id: "chain-s3",
        title: "DApp Development Environments",
        description: "Compile smart contracts, run local test blockchains, and write test suites.",
        duration: "1.5 Weeks",
        status: "locked",
        subtopics: [
          { title: "Hardhat/Foundry compilers", desc: "Configuring development environments and managing deployment scripts." },
          { title: "Local Test Blockchains", desc: "Running local test nodes to mock contract deployments." },
          { title: "Unit Testing Contracts", desc: "Writing test assertions in JavaScript or Solidity to check state transitions." }
        ]
      },
      {
        id: "chain-s4",
        title: "Web3 Frontend Integration",
        description: "Connect browser wallets and query contract states using Ethers.js or Viem.",
        duration: "1.5 Weeks",
        status: "locked",
        subtopics: [
          { title: "Browser Wallet Connections", desc: "Requesting wallet permissions and listening to network/account shifts." },
          { title: "Contract ABI Instances", desc: "Initializing read-write contract objects with ABI JSON arrays." },
          { title: "Events logs tracking", desc: "Filtering historical block receipts logs to display app activity feeds." }
        ]
      },
      {
        id: "chain-s5",
        title: "Smart Contract Auditing & Audits",
        description: "Learn security exploit mitigations and audit contracts before launch.",
        duration: "1 Week",
        status: "locked",
        subtopics: [
          { title: "Reentrancy Exploit Defenses", desc: "Applying checks-effects-interactions patterns and reentrancy guard locks." },
          { title: "Integer Overflows & Underflows", desc: "Using safe math functions and compiler checks." },
          { title: "Testnet Deployments", desc: "Publishing smart contracts to testnets and verifying code on Etherscan." }
        ]
      }
    ]
  },
  spanish: {
    topicId: "spanish",
    stages: [
      {
        id: "spanish-s1",
        title: "Pronunciation & Basic Nouns",
        description: "Learn essential vocabulary, pronunciation keys, and articles agreement.",
        duration: "1 Week",
        status: "in-progress",
        subtopics: [
          { title: "Alphabet & Phonetics", desc: "Mastering vowels pronunciations and unique double consonants (rr, ll, ñ)." },
          { title: "Gender & Plurality agreements", desc: "Matching masculine/feminine nouns with definite/indefinite articles." },
          { title: "Greetings & Core Vocabulary", desc: "Building a foundation of conversational greetings and common objects." }
        ]
      },
      {
        id: "spanish-s2",
        title: "Sentence Structures & Present Tense",
        description: "Master simple sentence patterns and regular verb conjugations.",
        duration: "1.5 Weeks",
        status: "locked",
        subtopics: [
          { title: "Regular -AR, -ER, -IR verbs", desc: "Conjugating present tense endings for different pronouns." },
          { title: "Subject-Verb-Object word order", desc: "Structuring basic declarative statements and questions." },
          { title: "Irregular verbs (Ser vs Estar)", desc: "Understanding the difference between permanent identity and temporary state verbs." }
        ]
      },
      {
        id: "spanish-s3",
        title: "Conversational Spanish & Idioms",
        description: "Express daily needs, ask directions, and use common idioms.",
        duration: "1 Week",
        status: "locked",
        subtopics: [
          { title: "Asking Directions & Ordering", desc: "Practical phrases for navigating locations and ordering food." },
          { title: "Common Idioms", desc: "Using local phrases to sound more like a native speaker." },
          { title: "Listening Comprehension", desc: "Grasping key words in spoken Spanish audios." }
        ]
      },
      {
        id: "spanish-s4",
        title: "Past & Future Conjugations",
        description: "Describe past actions and outline future objectives.",
        duration: "1.5 Weeks",
        status: "locked",
        subtopics: [
          { title: "Preterite vs Imperfect Tense", desc: "Contrasting completed past events with ongoing past states." },
          { title: "Simple Future Conjugations", desc: "Adding endings to infinitives to describe future goals." },
          { title: "Object Pronouns placement", desc: "Integrating direct and indirect object pronouns in sentences." }
        ]
      },
      {
        id: "spanish-s5",
        title: "Business & Professional Spanish",
        description: "Draft emails, conduct basic business discussions, and translate documents.",
        duration: "1 Week",
        status: "locked",
        subtopics: [
          { title: "Professional Correspondence", desc: "Writing formal emails and greetings for office communication." },
          { title: "Business Terminology", desc: "Mastering terms for finance, contracts, and scheduling appointments." },
          { title: "Fluency Drills", desc: "Reading business news reports to refine vocabulary." }
        ]
      }
    ]
  },
  writing: {
    topicId: "writing",
    stages: [
      {
        id: "writing-s1",
        title: "Copywriting Principles",
        description: "Learn writing structures, target audiences, and writing compelling headlines.",
        duration: "1 Week",
        status: "in-progress",
        subtopics: [
          { title: "AIDA Writing Framework", desc: "Structuring copy using Attention, Interest, Desire, Action framework." },
          { title: "Target Audience Definition", desc: "Identifying audience pain points, goals, and tone preferences." },
          { title: "Writing Compelling Headlines", desc: "Creating magnetic headers that drive high click-through rates." }
        ]
      },
      {
        id: "writing-s2",
        title: "Blog & SEO Article Writing",
        description: "Compose informative articles optimized to rank high on search engines.",
        duration: "1 Week",
        status: "locked",
        subtopics: [
          { title: "Search Intent Mapping", desc: "Aligning blog layouts with what users expect to find." },
          { title: "SEO Writing Structures", desc: "Integrating target keywords naturally in titles, H2 tags, and paragraphs." },
          { title: "Readability optimizations", desc: "Using short paragraphs, bullet points, and clean sentence structures." }
        ]
      },
      {
        id: "writing-s3",
        title: "Narrative Storytelling & Voice",
        description: "Master storytelling hooks, descriptions, and developing unique brand voices.",
        duration: "1.5 Weeks",
        status: "locked",
        subtopics: [
          { title: "Storytelling Hooks", desc: "Writing engaging intro scenes that hook the reader immediately." },
          { title: "Showing vs Telling", desc: "Using descriptive action phrases instead of flat summaries." },
          { title: "Brand Voice Guidelines", desc: "Adopting formal, witty, academic, or conversational writing styles." }
        ]
      },
      {
        id: "writing-s4",
        title: "Editing & Structural Proofreading",
        description: "Refine article drafts, correct grammatical errors, and check flow transitions.",
        duration: "1 Week",
        status: "locked",
        subtopics: [
          { title: "Passive to Active Voice", desc: "Converting weak passive verbs into strong active verbs to drive momentum." },
          { title: "Sentence Clutter Removal", desc: "Editing out filler words and repetitive phrases." },
          { title: "Proofreading Checklists", desc: "Checking syntax accuracy, spelling, and referencing styles." }
        ]
      },
      {
        id: "writing-s5",
        title: "Freelancing & Content Strategy",
        description: "Build a portfolio, write proposals, and pitch campaigns.",
        duration: "1 Week",
        status: "locked",
        subtopics: [
          { title: "Portfolio Construction", desc: "Formatting writing samples in an accessible online profile." },
          { title: "Pitching proposals", desc: "Writing persuasive cold pitches and proposals for businesses." },
          { title: "Content Calendar Strategy", desc: "Formulating editorial plans to drive long-term business traffic." }
        ]
      }
    ]
  }
};

export function getRoadmapForTopic(topicId, topicTitle) {
  try {
    const activeSession = localStorage.getItem('learnloop_current_user');
    if (activeSession) {
      const storedRegistry = localStorage.getItem('learnloop_users');
      if (storedRegistry) {
        const registry = JSON.parse(storedRegistry);
        const userData = registry[activeSession];
        if (userData && userData.customRoadmaps && userData.customRoadmaps[topicId]) {
          return userData.customRoadmaps[topicId];
        }
      }
    }
  } catch (e) {
    console.error("Failed to read custom roadmaps from storage", e);
  }

  if (ROADMAPS[topicId]) {
    return ROADMAPS[topicId];
  }

  
  // Custom generated fallback roadmap for synthesizers
  return {
    topicId: topicId,
    stages: [
      {
        id: `${topicId}-s1`,
        title: `Foundations of ${topicTitle}`,
        description: `Learn the core principles, terminologies, and set up your initial practice environment for ${topicTitle}.`,
        duration: "1 Week",
        status: "in-progress",
        subtopics: [
          { title: "Introductory Concepts", desc: `Setting up compilers, sandboxes, or workspaces for ${topicTitle}.` },
          { title: "Core Definitions", desc: "Mastering fundamental keywords, concepts, and structures." },
          { title: "First Practice Walkthrough", desc: "Building your very first running demonstration." }
        ]
      },
      {
        id: `${topicId}-s2`,
        title: "Intermediate Workflows",
        description: "Apply foundational concepts to minor tasks and build smaller project components.",
        duration: "1.5 Weeks",
        status: "locked",
        subtopics: [
          { title: "Advanced Methods", desc: "Stepping beyond basic syntax into structural patterns." },
          { title: "Parsing Complex Data", desc: "Handling user inputs and formatting file exports." },
          { title: "Error Guardrails", desc: "Diagnosing problems and implementing safeguards." }
        ]
      },
      {
        id: `${topicId}-s3`,
        title: "Systems Integration",
        description: "Integrate modular components, automate workflows, and organize styles.",
        duration: "2 Weeks",
        status: "locked",
        subtopics: [
          { title: "Decoupled Architecture", desc: "Breaking monolithic tasks into smaller, manageable subcomponents." },
          { title: "API Connections", desc: "Interfacing with external services and parsing datasets." },
          { title: "Optimization Checks", desc: "Analyzing performance bottlenecks and optimizing speeds." }
        ]
      },
      {
        id: `${topicId}-s4`,
        title: "Portfolio Project Sprint",
        description: "Work on a practical, real-world portfolio project combining all learned skills.",
        duration: "2 Weeks",
        status: "locked",
        subtopics: [
          { title: "Specs & Layout Drafts", desc: "Defining project goals and wireframing layouts." },
          { title: "Core Modules Assembly", desc: "Assembling classes, scripts, or content sheets." },
          { title: "Polishing & Testing", desc: "Refactoring code, fixing layout details, and run checks." }
        ]
      },
      {
        id: `${topicId}-s5`,
        title: "Deployment & Optimization",
        description: "Optimize assets, set up delivery pipelines, and deploy the project live.",
        duration: "1 Week",
        status: "locked",
        subtopics: [
          { title: "Test assertions run", desc: "Running test suites to identify edge cases bugs." },
          { title: "Release Deployment", desc: "Hosting code on live web servers or app stores." },
          { title: "Feedback Analytics", desc: "Reviewing execution logs and iterating features." }
        ]
      }
    ]
  };
}
