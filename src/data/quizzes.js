export const QUIZZES = {
  "dsa-s1": [
    {
      question: "What is the average-case time complexity for looking up an element in a well-balanced Hash Map?",
      options: ["O(1)", "O(log N)", "O(N)", "O(N log N)"],
      correctIndex: 0,
      explanation: "A balanced Hash Map maps keys to specific bucket array indices using a hash function, leading to constant O(1) time lookups on average."
    },
    {
      question: "Which pattern uses two indexes moving from opposite ends toward each other to solve array search tasks?",
      options: ["Sliding Window", "Binary Partitioning", "Two-Pointer Technique", "Depth-First Search"],
      correctIndex: 2,
      explanation: "The Two-Pointer technique uses two pointers starting from boundaries (e.g. left and right) and moving inwards, reducing O(N^2) loops to O(N)."
    },
    {
      question: "If a static array runs out of capacity in memory, how does a dynamic array accommodate new insertions?",
      options: [
        "It allocates a new larger array, copies existing elements, and updates the pointer.",
        "It appends a secondary linked pointer to the original array block.",
        "The OS automatically expands the original array in-place.",
        "It throws a stack overflow exception immediately."
      ],
      correctIndex: 0,
      explanation: "Static arrays are stored in contiguous memory slots. Dynamic arrays allocate a new larger block (usually double the size), copy items, and clean up the old array."
    },
    {
      question: "In sliding window problems, what differentiates a 'dynamic' window from a 'fixed' window?",
      options: [
        "Dynamic windows require multi-threading.",
        "Dynamic windows expand or shrink in width based on runtime validation criteria.",
        "Dynamic windows only process numerical data.",
        "Fixed windows run in O(N) while dynamic windows run in O(N log N)."
      ],
      correctIndex: 1,
      explanation: "Fixed windows maintain a constant width. Dynamic windows adjust their boundaries (incrementing right, contracting left) to find optimal matching intervals."
    },
    {
      question: "In a Hash Map, what is the worst-case time complexity of lookup operations if every item collides in the same bucket?",
      options: ["O(1)", "O(log N)", "O(N)", "O(N^2)"],
      correctIndex: 2,
      explanation: "If all elements hash to the same bucket index (collision), they are chained in a list. Finding an item requires a linear scan of the chain, taking O(N) time."
    }
  ],
  "webdev-s1": [
    {
      question: "Which of the following HTML5 elements is semantic and helps search engines understand the primary topic of a page?",
      options: ["<div>", "<span>", "<main>", "<section-style>"],
      correctIndex: 2,
      explanation: "The <main> tag is semantic, representing the dominant content of the body. It helps assistive technologies and SEO indexing engines identify key data."
    },
    {
      question: "What is the primary difference between CSS Grid and Flexbox layouts?",
      options: [
        "Grid is for desktop, Flexbox is for mobile platforms.",
        "Grid is two-dimensional (columns and rows), while Flexbox is one-dimensional (row or column).",
        "Flexbox requires JavaScript compilation, whereas Grid does not.",
        "Grid does not support flex wrapping."
      ],
      correctIndex: 1,
      explanation: "Grid is designed for 2D layouts (handling rows and columns simultaneously), whereas Flexbox is designed for linear 1D layout tracks (handling either rows OR columns)."
    },
    {
      question: "What does the CSS layout rule 'align-items: center' accomplish inside a flex container?",
      options: [
        "It centers flex items along the main axis.",
        "It aligns text values to the center of each item.",
        "It aligns flex items along the cross axis.",
        "It margins items by auto increments."
      ],
      correctIndex: 2,
      explanation: "While 'justify-content' aligns items along the primary main axis, 'align-items' handles distribution along the perpendicular cross axis."
    },
    {
      question: "In mobile-first responsive design, what is the recommended approach for writing media queries?",
      options: [
        "Write styles for desktop, then contract using max-width queries.",
        "Write base styles for mobile screens, then expand using min-width queries.",
        "Write completely separate HTML templates for each device width.",
        "Avoid CSS media queries and use JavaScript window resizing instead."
      ],
      correctIndex: 1,
      explanation: "Mobile-first design involves writing clean, default CSS for mobile displays, then adding media queries with 'min-width' parameters to scale up layouts for tablets and desktops."
    },
    {
      question: "Which CSS unit is relative to the font-size of the root html element?",
      options: ["em", "rem", "px", "vh"],
      correctIndex: 1,
      explanation: "The 'rem' (root em) unit is calculated relative to the font size of the root document <html>. 'em' is relative to the parent element's font size."
    }
  ],
  "ds-s1": [
    {
      question: "Which Python data structure maintains sequence order, is mutable, and is defined with square brackets?",
      options: ["Dictionary", "Tuple", "List", "Set"],
      correctIndex: 2,
      explanation: "Lists are ordered, mutable sequences initialized with square brackets []. Tuples are immutable, sets are unordered/unique, and dictionaries are key-value maps."
    },
    {
      question: "What is the primary benefit of using a list comprehension in Python?",
      options: [
        "It speeds up execution via automatic multi-threading.",
        "It allows writing loops and filters inside a single, clean line of syntax.",
        "It bypasses scope variables definitions.",
        "It compiles lists directly into C++ arrays."
      ],
      correctIndex: 1,
      explanation: "List comprehensions offer a shorter, expressive syntax to construct new lists from existing sequences, often improving readability."
    },
    {
      question: "In Python, which list method appends an element to the end in-place?",
      options: ["list.push()", "list.add()", "list.insert_last()", "list.append()"],
      correctIndex: 3,
      explanation: "The '.append(item)' method inserts a value at the end of the list. JavaScript uses '.push()', while sets and Java lists use '.add()'."
    },
    {
      question: "What occurs if you attempt to mutate an item inside a Python Tuple?",
      options: [
        "It mutates silently without error.",
        "It throws a TypeError because tuples are immutable.",
        "It converts the tuple into a list automatically.",
        "It throws an IndexError."
      ],
      correctIndex: 1,
      explanation: "Tuples are immutable. Once created, their items cannot be reassigned or modified. Attempting to do so triggers a TypeError."
    },
    {
      question: "In Jupyter Notebooks, what distinguishes code cells from markdown cells?",
      options: [
        "Markdown cells run Python, code cells compile raw HTML text.",
        "Code cells contain executable Python scripts, while markdown cells render formatted explanation text.",
        "Markdown cells cannot be edited once saved.",
        "Code cells must contain main entry functions."
      ],
      correctIndex: 1,
      explanation: "Code cells run programming statements on the notebook kernel. Markdown cells render descriptions, links, formulas, and headings."
    }
  ],
  "ml-s1": [
    {
      question: "What does the dot product of two normalized vectors measure geometrically?",
      options: ["The distance between them", "The angle of displacement", "The cosine of the angle between them", "The determinant of their product"],
      correctIndex: 2,
      explanation: "For normalized vectors, the dot product is equal to the cosine of the angle between them. If it is 1, they are identical; if 0, they are orthogonal."
    },
    {
      question: "In training models, what does the 'learning rate' parameter govern?",
      options: [
        "The compilation speed of the model.",
        "The step size taken towards the minimum of the loss function during gradient updates.",
        "The total count of hidden neural layers.",
        "The ratio of training vs testing data split."
      ],
      correctIndex: 1,
      explanation: "The learning rate is a scaling factor multiplied by the loss gradient, determining the step size taken towards the global minimum of the loss function."
    },
    {
      question: "Which python library is standard for creating and manipulating multidimensional arrays in machine learning?",
      options: ["Pandas", "Matplotlib", "NumPy", "TensorFlow"],
      correctIndex: 2,
      explanation: "NumPy is the core scientific stack module for fast, vectorized mathematical operations on multidimensional arrays (ndarrays)."
    },
    {
      question: "What is the primary risk of using an excessively high learning rate during gradient descent?",
      options: [
        "The model training will take too long to start.",
        "The gradient updates may overshoot the minimum and fail to converge.",
        "It forces the model to fit non-numeric data.",
        "It automatically triggers a memory overflow."
      ],
      correctIndex: 1,
      explanation: "If the learning rate is too high, the updates can bounce back and forth across the loss valley, overshooting the minimum and causing divergence."
    },
    {
      question: "What mathematical operator computes the slope of a multi-variable function along a specific axis?",
      options: ["Determinant", "Eigenvalue", "Partial Derivative", "Dot Product"],
      correctIndex: 2,
      explanation: "Partial derivatives compute the rate of change of a function with respect to one variable while holding all other variables constant."
    }
  ],
  "aws-s1": [
    {
      question: "What is an AWS Availability Zone (AZ)?",
      options: [
        "A geographical region containing multiple datacenters.",
        "One or more discrete datacenters with redundant power, networking, and connectivity in a Region.",
        "A global caching edge location for CloudFront.",
        "A virtual private subnet inside an EC2 instance."
      ],
      correctIndex: 1,
      explanation: "Availability Zones are isolated physical datacenter structures within an AWS Region, connected via high-speed low-latency fibers."
    },
    {
      question: "Under the AWS Shared Responsibility Model, which of the following is the sole responsibility of the customer?",
      options: [
        "Physical security of datacenters structures.",
        "Virtualization software maintenance on EC2 hosts.",
        "Configuring security groups and firewall rules on EC2 instances.",
        "Disposing of retired hardware drives."
      ],
      correctIndex: 2,
      explanation: "AWS is responsible for 'security of the cloud' (hardware, virtualization, global infrastructure). The customer is responsible for 'security in the cloud' (data, IAM, firewalls)."
    },
    {
      question: "Which AWS global network nodes cache content closer to users to reduce latency?",
      options: ["Availability Zones", "Edge Locations", "VPC Subnets", "Virtual Private Gateways"],
      correctIndex: 1,
      explanation: "AWS Edge Locations are global points of presence utilized by Amazon CloudFront (CDN) to cache assets and content closer to target end-users."
    },
    {
      question: "What represents a primary benefit of using cloud virtualization over traditional hardware server setups?",
      options: [
        "It guarantees 100% server uptime.",
        "Bypasses database port security needs.",
        "On-demand provisioning and elastic scaling to pay only for resources consumed.",
        "Bypasses the need for write privileges."
      ],
      correctIndex: 2,
      explanation: "Cloud computing allows spinning up resources on-demand and scaling them dynamically, replacing upfront capital expense with variable operating cost."
    },
    {
      question: "Which AWS service is used to govern api credentials, users, and permissions policies?",
      options: ["EC2", "VPC", "IAM", "CloudWatch"],
      correctIndex: 2,
      explanation: "IAM (Identity and Access Management) manages credentials, users, security groups, roles, and resource access policies."
    }
  ],
  "uiux-s1": [
    {
      question: "What is the primary objective of the 'Empathize' stage in the Design Thinking process?",
      options: [
        "To wireframe layouts in Figma.",
        "To research and understand user needs, struggles, and behaviors via interviews.",
        "To compile acceptance criteria for developers.",
        "To pick color palettes and typography scales."
      ],
      correctIndex: 1,
      explanation: "Empathizing focuses on user discovery, observing behaviors, and conducting user interviews to align the design with real user needs."
    },
    {
      question: "In UX design, what does a 'User Persona' represent?",
      options: [
        "A detailed outline of a competitor's marketing target.",
        "A semi-fictional archetype representing a key user segment based on research data.",
        "An interactive wireframe node.",
        "A profile sheet tracking developer account settings."
      ],
      correctIndex: 1,
      explanation: "User Personas are archetypes based on qualitative and quantitative research, summarizing target user goals, frustrations, and traits."
    },
    {
      question: "What is the purpose of mapping a 'User Journey'?",
      options: [
        "To configure database routing paths.",
        "To visualize the step-by-step process a user goes through to achieve a goal inside an app.",
        "To draw sitemap grids.",
        "To outline Figma frame coordinates."
      ],
      correctIndex: 1,
      explanation: "Journey maps document user actions, emotional states, and bottlenecks across a chronological timeline, highlighting opportunities."
    },
    {
      question: "What does 'Cognitive Load' refer to in product design?",
      options: [
        "The server bandwidth required to load layouts.",
        "The amount of mental effort needed for a user to understand and navigate an interface.",
        "The size of image assets in memory.",
        "The speed of button micro-animations."
      ],
      correctIndex: 1,
      explanation: "Cognitive Load is the mental processing capacity required to use a system. Good UI minimizes this load by using clean patterns."
    },
    {
      question: "Which guideline suggests that the time to acquire a target is a function of the distance to and size of the target?",
      options: ["Hick's Law", "Fitts's Law", "Jakob's Law", "Miller's Law"],
      correctIndex: 1,
      explanation: "Fitts's Law states that larger and closer targets are easier and faster to click, directing button placements in UX layouts."
    }
  ],
  "marketing-s1": [
    {
      question: "What is the primary focus of search engine optimization (SEO)?",
      options: [
        "Paying search engines to display ads.",
        "Improving a website's organic visibility and ranking on search results pages.",
        "Hosting database services on local ports.",
        "Creating social media calendars."
      ],
      correctIndex: 1,
      explanation: "SEO involves technical and editorial optimizations to rank pages higher in organic search results, driving free traffic."
    },
    {
      question: "In keyword analysis, what does a high 'search volume' with a low 'competition score' suggest?",
      options: [
        "A low-value target keyword.",
        "A high-value opportunity to rank quickly for a popular search term.",
        "An invalid target search phrase.",
        "It indicates a search engine bug."
      ],
      correctIndex: 1,
      explanation: "Keywords with high volumes and low competition score represent excellent opportunities to capture search traffic quickly."
    },
    {
      question: "Which tag is considered most critical for on-page SEO header structure?",
      options: ["<title>", "<h1>", "<h2>", "<strong>"],
      correctIndex: 1,
      explanation: "The <h1> tag defines the main heading of a page. Search engines use it to understand the core topic of the document."
    },
    {
      question: "What does 'Search Intent' mean in modern SEO content strategy?",
      options: [
        "The speed of loading search page logs.",
        "The underlying goal or reason why a user types a query into a search engine.",
        "The frequency of paid ad bids.",
        "The directory path of search pages."
      ],
      correctIndex: 1,
      explanation: "Search Intent categorizes why a user searches (e.g. informational, transactional), directing how content should be written."
    },
    {
      question: "What is the purpose of an XML Sitemap file on a website?",
      options: [
        "To style web layout margins.",
        "To help search engine bots crawl and index all active pages on the site.",
        "To encrypt user session database tokens.",
        "To compile client-side React routes."
      ],
      correctIndex: 1,
      explanation: "XML sitemaps list all key page URLs of a site, helping search engine spiders discover and crawl pages efficiently."
    }
  ],
  "pm-s1": [
    {
      question: "What does the 'North Star Metric' represent in product management?",
      options: [
        "The total lines of code written by the engineering team.",
        "The single key metric that best captures the core value a product delivers to its customers.",
        "The initial budget allocated to feature sprints.",
        "The average loading speed of layout components."
      ],
      correctIndex: 1,
      explanation: "The North Star Metric measures the product's primary customer value delivery, aligning the team towards long-term growth."
    },
    {
      question: "What is the primary focus of 'Product Discovery'?",
      options: [
        "Fixing database bugs in production.",
        "Identifying what features to build by validating customer problems and market needs.",
        "Writing CSS variables styling overrides.",
        "Scheduling agile sprint retro calls."
      ],
      correctIndex: 1,
      explanation: "Product Discovery focuses on validating user problems and solutions before writing code, reducing development risks."
    },
    {
      question: "Which of the following defines a Product Requirement Document (PRD)?",
      options: [
        "A compiled database table schema.",
        "A spec document detailing a feature's purpose, scope, user stories, and success criteria.",
        "A deployment file for hosting clusters.",
        "A list of designer account profiles."
      ],
      correctIndex: 1,
      explanation: "A PRD aligns engineering, design, and product teams on the details of what is being built and why."
    },
    {
      question: "What is the RICE framework used for in backlog grooming?",
      options: [
        "Measuring server bandwidth speeds.",
        "Prioritizing tasks based on Reach, Impact, Confidence, and Effort scores.",
        "Formatting user interview feedback.",
        "Compiling release signatures keys."
      ],
      correctIndex: 1,
      explanation: "RICE is a scoring system that quantifies feature priority, balancing value metrics against development effort."
    },
    {
      question: "What is the main goal of defining a Minimum Viable Product (MVP)?",
      options: [
        "To build a fully polished, final release of the software.",
        "To release a product with the minimum set of features required to test hypotheses with real users.",
        "To maximize development expenses.",
        "To bypass security checks."
      ],
      correctIndex: 1,
      explanation: "An MVP validates core product value claims with minimal effort, gathering feedback to direct iterations."
    }
  ],
  "cyber-s1": [
    {
      question: "What are the three pillars of the CIA Triad in security systems?",
      options: [
        "Control, Identity, Audit",
        "Confidentiality, Integrity, Availability",
        "Cryptography, Intrusion, Access",
        "Cloud, IP-address, Authority"
      ],
      correctIndex: 1,
      explanation: "The CIA Triad stands for Confidentiality (restricting access), Integrity (data accuracy), and Availability (system access)."
    },
    {
      question: "Which default network port is standard for establishing secure SSH shell connections?",
      options: ["Port 20", "Port 21", "Port 22", "Port 80"],
      correctIndex: 2,
      explanation: "Port 22 is reserved for SSH (Secure Shell) remote connections. FTP uses port 21, and HTTP uses port 80."
    },
    {
      question: "In Linux, which terminal command changes read/write permissions on a file?",
      options: ["chown", "chmod", "ps aux", "ls -la"],
      correctIndex: 1,
      explanation: "The 'chmod' (change mode) command updates read, write, and execute permissions for users, groups, and others."
    },
    {
      question: "What does 'Social Engineering' refer to in cybersecurity?",
      options: [
        "Writing Python scripts to scan database tables.",
        "Manipulating people into performing actions or leaking confidential credentials.",
        "Configuring firewall subnet routes.",
        "Encrypting private key archives."
      ],
      correctIndex: 1,
      explanation: "Social Engineering exploits human psychology (e.g. phishing, baiting) to bypass technical security barriers."
    },
    {
      question: "What is the main danger of a 'Man-in-the-Middle' (MitM) attack on public Wi-Fi?",
      options: [
        "It physically damages the router hardware.",
        "An attacker can intercept, view, or modify network packets containing passwords and data.",
        "It locks the user's hard drive.",
        "It forces an immediate OS crash."
      ],
      correctIndex: 1,
      explanation: "MitM attacks occur when network packets are intercepted on unencrypted networks, allowing attackers to sniff sensitive parameters."
    }
  ],
  "mobile-s1": [
    {
      question: "Which framework compiles native code for both iOS and Android from a single JavaScript codebase?",
      options: ["SwiftUI", "Jetpack Compose", "React Native", "UIKit"],
      correctIndex: 2,
      explanation: "React Native compiles React components into native iOS and Android modules using JavaScript bridges."
    },
    {
      question: "In mobile development, what characterizes the 'Suspended' state of an app's lifecycle?",
      options: [
        "The app is running and executing network requests.",
        "The app remains in memory but is frozen, executing no code, to preserve device battery.",
        "The app has been completely cleared from memory.",
        "The app is waiting for installation."
      ],
      correctIndex: 1,
      explanation: "Suspended apps remain in memory for quick resume times, but the OS freezes code execution to save CPU and battery life."
    },
    {
      question: "What is the primary purpose of Xcode on macOS?",
      options: [
        "To host backend MySQL databases.",
        "The official integrated development environment (IDE) for compiling iOS and macOS software.",
        "To manage virtual docker containers.",
        "To write CSS stylesheets."
      ],
      correctIndex: 1,
      explanation: "Xcode is Apple's IDE, containing compilation tools, simulators, interface builders, and packaging assets."
    },
    {
      question: "What does 'Lazy Loading' resolve inside mobile list views?",
      options: [
        "It delays compilation of button events.",
        "It renders list rows only as they become visible on screen, saving device memory.",
        "It encrypts variables stored in memory.",
        "It slows down scroll rates to prevent errors."
      ],
      correctIndex: 1,
      explanation: "Lazy components (e.g. LazyColumn or FlatList) recycle cells and load image textures on-the-fly during scrolling to prevent memory crashes."
    },
    {
      question: "What distinguishes native development from cross-platform development?",
      options: [
        "Native only runs offline, cross-platform requires internet access.",
        "Native uses platform-specific tools (Swift/Kotlin), while cross-platform uses shared codebases (React Native/Flutter).",
        "Cross-platform compiles directly to machine assembly, native does not.",
        "Native does not support layout animations."
      ],
      correctIndex: 1,
      explanation: "Native development targets specific operating systems directly. Cross-platform abstracts these calls through a unified codebase."
    }
  ],
  "analytics-s1": [
    {
      question: "What is a 'Primary Key' in a database table?",
      options: [
        "A key that decrypts encrypted table data.",
        "A column that uniquely identifies each row in a database table.",
        "A shortcut command to SELECT rows.",
        "A system parameter mapping ports."
      ],
      correctIndex: 1,
      explanation: "Primary Keys are unique, non-null identifiers for rows in relational tables, enforcing entity integrity."
    },
    {
      question: "Which SQL clause is used to filter records before any GROUP BY aggregation occurs?",
      options: ["HAVING", "WHERE", "ORDER BY", "SELECT"],
      correctIndex: 1,
      explanation: "The 'WHERE' clause filters individual rows before aggregation. The 'HAVING' clause filters grouped rows after aggregation."
    },
    {
      question: "What does a SQL LEFT JOIN accomplish?",
      options: [
        "It returns only matching rows from both tables.",
        "It returns all rows from the left table, and matching rows from the right table, filling nulls if no match exists.",
        "It aggregates columns into group averages.",
        "It deletes left side tables records."
      ],
      correctIndex: 1,
      explanation: "LEFT JOIN preserves all rows from the left table, appending matching fields from the right table where key matches exist."
    },
    {
      question: "Which aggregate function calculates the total count of matching rows in SQL?",
      options: ["SUM()", "COUNT()", "AVG()", "TOTAL()"],
      correctIndex: 1,
      explanation: "The 'COUNT(column)' function counts matching rows. 'SUM()' aggregates numerical values, and 'AVG()' computes averages."
    },
    {
      question: "What does the GROUP BY clause do in SQL?",
      options: [
        "Sorts the final results in ascending order.",
        "Combines rows with identical values in specified columns into summary rows.",
        "Groups databases on network ports.",
        "Filters rows based on text searches."
      ],
      correctIndex: 1,
      explanation: "GROUP BY partitions data into logical groups, allowing aggregate functions (COUNT, SUM, MAX) to calculate values for each partition."
    }
  ],
  "devops-s1": [
    {
      question: "Which Git command consolidates multiple commits from a feature branch into a clean linear history before merging?",
      options: ["git push", "git rebase", "git checkout -b", "git commit -m"],
      correctIndex: 1,
      explanation: "Rebasing reapplies commits from a branch on top of a target base branch, streamlining git histories by eliminating merge commits."
    },
    {
      question: "In Linux, how do you search for files containing a specific text pattern inside a directory recursively?",
      options: ["ls -la", "grep -r 'pattern' /path", "cd ..", "ps aux"],
      correctIndex: 1,
      explanation: "Ripgrep or standard 'grep' with the '-r' (recursive) flag searches files recursively for matching strings."
    },
    {
      question: "What is a 'Cron Job' in system operations?",
      options: [
        "A script that runs compilation checks.",
        "A background task scheduled to run automatically at specific intervals or times.",
        "A version control branch merge request.",
        "A container routing protocol."
      ],
      correctIndex: 1,
      explanation: "Cron is a system scheduler in Unix-like systems, running scripts and tasks at configured dates or minute patterns."
    },
    {
      question: "What does the command 'git merge' accomplish?",
      options: [
        "It deletes the branch repository.",
        "It joins two or more development histories together, creating a merge commit.",
        "It downloads packages dependencies.",
        "It updates local environment paths."
      ],
      correctIndex: 1,
      explanation: "Git merge integrates commits from a source branch into the target active branch, generating a merge commit to preserve history."
    },
    {
      question: "What does the file permissions code '755' mean in Linux chmod syntax?",
      options: [
        "No permissions for anyone.",
        "Full read, write, and execute for owner, and read/execute permissions for group and others.",
        "Full permissions for group, none for owner.",
        "It is a database port identifier."
      ],
      correctIndex: 1,
      explanation: "755 gives the owner full permissions (7 = rwx), while groups and others get read and execute permissions (5 = r-x)."
    }
  ],
  "blockchain-s1": [
    {
      question: "What does 'Proof of Stake' (PoS) use to secure blockchain networks and validate transactions?",
      options: [
        "High GPU mining computing loops.",
        "Validators who lock up network tokens as collateral to be selected to sign blocks.",
        "Physical key signatures exchanges.",
        "Central database permissions lists."
      ],
      correctIndex: 1,
      explanation: "PoS replaces energy-intensive math mining with staking, where validators lock tokens as stake to secure blocks."
    },
    {
      question: "Which hash algorithm is standard for generating unique blocks hashes in the Bitcoin protocol?",
      options: ["MD5", "SHA-256", "bcrypt", "AES-128"],
      correctIndex: 1,
      explanation: "Bitcoin uses double SHA-256 hashes to secure block headers, verify transaction lists, and solve proof-of-work limits."
    },
    {
      question: "What is a 'Smart Contract'?",
      options: [
        "A legally signed digital document.",
        "Self-executing code deployed to a blockchain that automatically runs actions when conditions are met.",
        "An encrypted browser wallet key.",
        "A database backup table."
      ],
      correctIndex: 1,
      explanation: "Smart contracts are programs stored on blockchains, running deterministically to govern token transfers and contract states."
    },
    {
      question: "What does 'Decentralization' prevent on public block networks?",
      options: [
        "Token transactions speeds upgrades.",
        "Single points of failure, censorship, and control by single entities.",
        "Creating smart contracts.",
        "Using public keys."
      ],
      correctIndex: 1,
      explanation: "By distributing data and validations across global independent nodes, blockchains prevent censorship and central data loss."
    },
    {
      question: "Which cryptographic standard provides transaction signatures in Ethereum?",
      options: ["RSA-2048", "Elliptic Curve Cryptography (ECC)", "MD5 hashes", "Symmetric AES"],
      correctIndex: 1,
      explanation: "Blockchains use ECC (specifically secp256k1) to verify transaction signatures, matching public-private key actions securely."
    }
  ],
  "spanish-s1": [
    {
      question: "In Spanish, which article matches a feminine, plural noun like 'manzanas' (apples)?",
      options: ["el", "la", "los", "las"],
      correctIndex: 3,
      explanation: "Nouns ending in '-as' are feminine plural. They agree with the feminine plural article 'las'."
    },
    {
      question: "How do you say 'Good morning, how are you?' formally in Spanish?",
      options: [
        "Hola, ¿qué tal?",
        "Buenos días, ¿cómo está usted?",
        "Adiós, buenas noches.",
        "Mucho gusto, ¿y tú?"
      ],
      correctIndex: 1,
      explanation: "'Buenos días' means good morning, and '¿cómo está usted?' is the formal singular query for 'how are you?'."
    },
    {
      question: "Which vowel sound in Spanish is pronounced similarly to the 'ee' in the English word 'see'?",
      options: ["a", "e", "i", "o"],
      correctIndex: 2,
      explanation: "In Spanish, the vowel 'i' is pronounced like 'ee' in 'see'. The vowel 'e' is pronounced like 'eh'."
    },
    {
      question: "How is the double-L ('ll') typically pronounced in standard Latin American Spanish?",
      options: ["Like the 'l' in light", "Like the 'y' in yes", "Like the 'sh' in shoe", "It remains silent"],
      correctIndex: 1,
      explanation: "The double-L ('ll') is pronounced like a 'y' (as in 'yes') or a soft 'j' in most Latin American dialects."
    },
    {
      question: "What is the correct translation of 'the white table' in Spanish, noting noun-adjective agreement?",
      options: ["el mesa blanco", "la mesa blanca", "la blanco mesa", "las mesas blancas"],
      correctIndex: 1,
      explanation: "'Mesa' is a feminine singular noun. The article ('la') and the adjective ('blanca') must agree in gender and number."
    }
  ],
  "writing-s1": [
    {
      question: "What does the AIDA copywriting framework stand for?",
      options: [
        "Action, Interest, Definition, Alignment",
        "Attention, Interest, Desire, Action",
        "Authority, Insight, Draft, Approval",
        "Acquisition, Influence, Demand, Agreement"
      ],
      correctIndex: 1,
      explanation: "AIDA represents the stages of guiding a reader: grab Attention, spark Interest, build Desire, and trigger Action."
    },
    {
      question: "What is the primary target of writing a 'magnetic' headline?",
      options: [
        "To summarize the entire document in one sentence.",
        "To capture attention and entice readers to click and read the next line.",
        "To satisfy search engine sitemap rules.",
        "To display author profile details."
      ],
      correctIndex: 1,
      explanation: "A headline's job is not to sell, but to grab attention and persuade the reader to click and read the first paragraph."
    },
    {
      question: "Why is knowing your target audience's 'pain points' critical in copywriting?",
      options: [
        "It lets you write longer articles.",
        "It allows you to write copy that speaks directly to their struggles, offering your product as the solution.",
        "It helps bypass copyright filters.",
        "It simplifies grammar verification checks."
      ],
      correctIndex: 1,
      explanation: "Good copy connects to user emotions. By describing their exact problems, you establish trust and value."
    },
    {
      question: "In copywriting, what characterizes a 'Call to Action' (CTA)?",
      options: [
        "A formal opening email greeting.",
        "A clear instruction directing the reader on what action to take next (e.g. 'Sign up free').",
        "An outline of competitor features.",
        "A list of resources links."
      ],
      correctIndex: 1,
      explanation: "A CTA tells readers exactly what step to take next, removing friction and converting readers into leads."
    },
    {
      question: "What represents the difference between features and benefits in sales copy?",
      options: [
        "Features are technical details of a product; benefits explain what the customer gains from them.",
        "Benefits are price levels; features are support channels.",
        "Features are written in active voice; benefits are in passive voice.",
        "There is no difference."
      ],
      correctIndex: 0,
      explanation: "Features state what the product has (e.g. '10GB storage'). Benefits state how it helps the user (e.g. 'Never delete a photo again')."
    }
  ]
};

export function getQuizForStage(stageId, stageTitle) {
  try {
    const activeSession = localStorage.getItem('learnloop_current_user');
    if (activeSession) {
      const storedRegistry = localStorage.getItem('learnloop_users');
      if (storedRegistry) {
        const registry = JSON.parse(storedRegistry);
        const userData = registry[activeSession];
        if (userData && userData.customQuizzes && userData.customQuizzes[stageId]) {
          return userData.customQuizzes[stageId];
        }
      }
    }
  } catch (e) {
    console.error("Failed to read custom quizzes from storage", e);
  }

  if (QUIZZES[stageId]) {
    return QUIZZES[stageId];
  }


  // Enriched, topic-specific fallback quiz generator based on stage ID prefix
  const topicPrefix = stageId.split('-')[0];
  let customQuestions = [];

  if (topicPrefix === 'webdev') {
    customQuestions = [
      {
        question: `In Web Development, what is a key concept within "${stageTitle}"?`,
        options: [
          "Organizing stylesheets, templates, and backend configurations to maintain clean separation.",
          "Writing code without checking console errors.",
          "Using local desktop databases without server endpoints.",
          "Preventing files upload to servers."
        ],
        correctIndex: 0,
        explanation: `Developing web applications requires organizing page layouts, components logic, and server structures to build responsive software.`
      },
      {
        question: `Which tool or protocol is essential to configure for "${stageTitle}" validations?`,
        options: [
          "Listening to network protocols and checking console logs for client errors.",
          "Rebooting physical servers until compile errors fade.",
          "Adding color boundaries to styling variables without checking layouts.",
          "Bypassing package dependencies checks."
        ],
        correctIndex: 0,
        explanation: "Validating web apps involves testing element clicks, checking console errors, and auditing network logs."
      }
    ];
  } else if (topicPrefix === 'dsa') {
    customQuestions = [
      {
        question: `When analyzing algorithm performance for "${stageTitle}", what does Big-O notation compute?`,
        options: [
          "The speed of compiling lines of code.",
          "The upper bound scaling threshold of execution time or memory as input size grows.",
          "The number of processor threads used.",
          "The volume of databases table entries."
        ],
        correctIndex: 1,
        explanation: "Big-O notation describes the limiting behavior of an algorithm's runtime or memory complexity as the input size scales towards infinity."
      },
      {
        question: "What is the time complexity of searching an element in a binary search tree in the worst case?",
        options: ["O(1)", "O(log N)", "O(N)", "O(N^2)"],
        correctIndex: 2,
        explanation: "In unbalanced BSTs, elements can align in a straight chain. In the worst case, searching degrades to a linear scan of O(N)."
      }
    ];
  } else {
    customQuestions = [
      {
        question: `What is the primary objective of studying "${stageTitle}"?`,
        options: [
          "To copy code blocks without understanding workflows.",
          "To construct modular, efficient, and robust solutions within this milestone.",
          "To disable standard firewall port settings.",
          "To compile all layouts into single-page templates."
        ],
        correctIndex: 1,
        explanation: `Mastering ${stageTitle} requires understanding core concepts, writing tests, and optimizing structures.`
      },
      {
        question: `In the context of ${stageTitle}, what represents a typical 'edge case'?`,
        options: [
          "Standard input sets running under ordinary parameters.",
          "Boundary parameters like empty inputs, negative numbers, or extreme sizes that check system stability.",
          "Bypassing CSS variables styling rules.",
          "Using identical layouts on different screens."
        ],
        correctIndex: 1,
        explanation: "Edge cases test inputs that occur on boundaries where code is prone to check failures or crashes."
      }
    ];
  }

  // Pad the rest of questions up to 5
  const baseQuestions = [
    ...customQuestions,
    {
      question: "What is the benefit of breaking down a large software task into small modules?",
      options: [
        "It increases the time required to build components.",
        "It makes code easier to test, debug, reuse, and understand.",
        "It decreases database query performance.",
        "It deletes variables bindings."
      ],
      correctIndex: 1,
      explanation: "Decoupled modular design lets you test and isolate bugs quickly, preventing cascade breaks when updating software."
    },
    {
      question: "Which validation method ensures that new code updates do not break existing features?",
      options: ["Static compiling", "Regression testing", "Manual code deletion", "Changing CSS fonts"],
      correctIndex: 1,
      explanation: "Regression tests check existing app behaviors after modifications are introduced, ensuring stability."
    },
    {
      question: "How should you approach resolving compiler or syntax warnings during code iterations?",
      options: [
        "Ignore the warning logs if the code runs.",
        "Read the error trace, locate the source file and line, diagnose the syntax problem, and fix it.",
        "Delete the compiler checks configs.",
        "Rewrite the entire application from scratch."
      ],
      correctIndex: 1,
      explanation: "Warning logs highlight syntax errors, memory leaks, or deprecated calls. Resolving them guarantees code quality."
    }
  ].slice(0, 5);

  return baseQuestions;
}
