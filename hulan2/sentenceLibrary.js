// Templates omit terminal punctuation; create.js supplies it.
// Topic templates use [prefix, suffix, optional category IDs].
// Keep topics inside prepositional phrases to support singular and plural input.
const title1 = [
    "The Truth About",
    "Research on",
    "The Fundamental Concepts of",
    "Facts and Fiction About",
    "A Closer Look at",
    "The Implications of",
    "Understanding",
    "The Importance of",
    "The Core Principles of",
    "New Perspectives on",
    "The Possibilities and Limits of",
    "Questions About",
    "The Hidden Complexity of",
    "The Past, Present, and Future of",
    "Rethinking",
    "The Everyday Significance of",
    "The Ethics of",
    "The Challenges of",
    "Connections and Contradictions in",
    "",
    "Patterns and Possibilities in",
    "A Practical Guide to Thinking About",
    "The Questions Behind",
    "Exploring the Boundaries of",
    "Evidence and Uncertainty in",
    "The Human Side of",
    "How Context Shapes Our Understanding of",
    "The Trade-offs Involved in",
    "From Theory to Practice:",
    "Looking Beyond First Impressions of",
    "Continuity and Change in",
    "The Wider Consequences of"
];

const transitionCategories = {
    "addition": [
        "In addition",
        "Furthermore",
        "Moreover",
        "Beyond that",
        "Along similar lines"
    ],
    "contrast": [
        "However",
        "By contrast",
        "On the other hand",
        "Even so",
        "Nevertheless"
    ],
    "explanation": [
        "In other words",
        "To put it more simply",
        "More specifically",
        "In practical terms",
        "To clarify"
    ],
    "consequence": [
        "Therefore",
        "For this reason",
        "As a result",
        "Consequently",
        "With that in mind"
    ],
    "emphasis": [
        "Notably",
        "Above all",
        "In particular",
        "More importantly",
        "At the heart of the matter"
    ],
    "perspective": [
        "From another perspective",
        "In a broader context",
        "At the same time",
        "On closer examination",
        "In everyday life"
    ]
};

const conj1 = Object.values(transitionCategories).flat();

const conj2 = [
    [
        "First",
        "Firstly",
        "In the first place",
        "To begin with",
        "First and foremost"
    ],
    [
        "Second",
        "Secondly",
        "In the second place"
    ],
    [
        "Third",
        "Thirdly",
        "In the third place"
    ],
    [
        "Moreover",
        "Furthermore",
        "In addition",
        "Next",
        "What is more"
    ],
    [
        "Last but not least",
        "Finally",
        "Lastly"
    ]
];

const conj3 = [
    "This suggests that",
    "It can be seen that",
    "One possible implication is that",
    "This supports the idea that",
    "There is reason to believe that",
    "Taken together, these points suggest that"
];

const conj4 = [
    "Overall",
    "To conclude",
    "To sum up",
    "In summary",
    "Given these points",
    "Taking everything into account",
    "Ultimately",
    "In light of these considerations",
    "On balance",
    "Looking ahead"
];

const conj5 = [
    "Another key point to remember is that",
    "I believe that",
    "It seems possible that",
    "It could be argued that",
    "One interpretation is that",
    "A useful starting assumption is that"
];

const conj6 = [
    "To begin with",
    "To start with",
    "As a starting point",
    "At the outset",
    "First and foremost",
    "In the first place",
    "Before considering the details",
    "To frame the discussion",
    ""
];

const quote1 = [
    ["The greatest glory in living lies not in never falling, but in rising every time we fall",
    "The way to get started is to quit talking and begin doing",
    "Your time is limited, so don't waste it living someone else's life. Don't be trapped by dogma – which is living with the results of other people's thinking",
    "If life were predictable it would cease to be life, and be without flavor",
    "If you look at what you have in life, you'll always have more. If you look at what you don't have in life, you'll never have enough",
    "If you set your goals ridiculously high and it's a failure, you will fail above everyone else's success",
    "Life is what happens when you're busy making other plans",
    "Spread love everywhere you go. Let no one ever come to you without leaving happier",
    "When you reach the end of your rope, tie a knot in it and hang on",
    "Always remember that you are absolutely unique. Just like everyone else",
    "Don't judge each day by the harvest you reap but by the seeds that you plant",
    "The future belongs to those who believe in the beauty of their dreams",
    "Tell me and I forget. Teach me and I remember. Involve me and I learn",
    "The best and most beautiful things in the world cannot be seen or even touched; they must be felt with the heart",
    "It is during our darkest moments that we must focus to see the light",
    "Whoever is happy will make others happy too",
    "Do not go where the path may lead, go instead where there is no path and leave a trail",
    "You will face many defeats in life, but never let yourself be defeated",
    "The greatest glory in living lies not in never falling, but in rising every time we fall",
    "In the end, it's not the years in your life that count. It's the life in your years",
    "Never let the fear of striking out keep you from playing the game",
    "Life is either a daring adventure or nothing at all",
    "Many of life's failures are people who did not realize how close they were to success when they gave up",
    "You have brains in your head. You have feet in your shoes. You can steer yourself any direction you choose",
    "Success covers a multitude of blunders",
    "All that glitters is not gold",
    "A rose by any other name would smell as sweet",
    "All that glitters is not gold",
    "A nation's culture resides in the hearts and in the soul of its people",
    "Live as if you were to die tomorrow. Learn as if you were to live forever",
    "Old habits die hard",
    "You cannot shake hands with a clenched fist",
    "There is nothing permanent except change",
    "The most difficult thing is the decision to act, the rest is merely tenacity. The fears are paper tigers. You can do anything you decide to do. You can act to change and control your life; and the procedure, the process is its own reward"
    ],
    ["Nelson Mandela",
    "Walt Disney",
    "Steve Jobs",
    "Eleanor Roosevelt",
    "Oprah Winfrey",
    "James Cameron",
    "John Lennon",
    "Mother Teresa",
    "Franklin D. Roosevelt",
    "Margaret Mead",
    "Robert Louis Stevenson",
    "Eleanor Roosevelt",
    "Benjamin Franklin",
    "Helen Keller",
    "Aristotle",
    "Anne Frank",
    "Ralph Waldo Emerson",
    "Maya Angelou",
    "Nelson Mandela",
    "Abraham Lincoln",
    "Babe Ruth",
    "Helen Keller",
    "Thomas A. Edison",
    "Dr. Seuss",
    "George Bernard Shaw",
    "William Shakespeare",
    "William Shakespeare",
    "Maxwell",
    "Joziah Farren",
    "Jason Wu",
    "Traditional proverb",
    "Indira Gandhi",
    "Heraclitus",
    "Amelia Earhart"
    ]
];

const topicCategories = {
    "physics": {
        "label": "Physics and astronomy",
        "keywords": [
            "physics",
            "electromagnetism",
            "motion",
            "energy",
            "aerodynamics",
            "quantum physics",
            "thermodynamics",
            "waves",
            "particles",
            "outer space",
            "universe",
            "atoms",
            "force",
            "gravity",
            "astronomy",
            "relativity",
            "black holes"
        ]
    },
    "chemistry": {
        "label": "Chemistry and materials",
        "keywords": [
            "chemistry",
            "molecules",
            "atoms",
            "chemical reaction",
            "gibbs",
            "acid",
            "catalyst",
            "polymer",
            "materials",
            "battery",
            "batteries"
        ]
    },
    "mathematics": {
        "label": "Mathematics and statistics",
        "keywords": [
            "math",
            "mathematics",
            "equation",
            "vector",
            "geometry",
            "algebra",
            "sequence",
            "sum",
            "product",
            "division",
            "subtraction",
            "multiplication",
            "angle",
            "circle",
            "probability",
            "statistics",
            "calculus"
        ]
    },
    "biology": {
        "label": "Biology and ecosystems",
        "keywords": [
            "biology",
            "animal",
            "animals",
            "plant",
            "plants",
            "microbes",
            "microscope",
            "bacteria",
            "fungus",
            "dna",
            "cell",
            "cells",
            "cat",
            "dog",
            "elephant",
            "insect",
            "organism",
            "leaf",
            "tree",
            "flower",
            "evolution",
            "genetics",
            "biodiversity"
        ]
    },
    "health": {
        "label": "Health and medicine",
        "keywords": [
            "health",
            "medicine",
            "medication",
            "brain",
            "lung",
            "liver",
            "kidney",
            "skin",
            "bone",
            "anatomy",
            "disease",
            "coronavirus",
            "vaccine",
            "treatment",
            "nutrition",
            "sleep",
            "exercise",
            "mental health"
        ]
    },
    "computing": {
        "label": "Computing and artificial intelligence",
        "keywords": [
            "computing",
            "computer",
            "computers",
            "software",
            "programming",
            "algorithm",
            "algorithms",
            "artificial intelligence",
            "ai",
            "machine learning",
            "neural network",
            "data",
            "cybersecurity",
            "internet",
            "robotics"
        ]
    },
    "environment": {
        "label": "Environment and sustainability",
        "keywords": [
            "environment",
            "climate",
            "climate change",
            "sustainability",
            "pollution",
            "conservation",
            "recycling",
            "renewable energy",
            "carbon",
            "ocean",
            "forest",
            "ecology"
        ]
    },
    "economics": {
        "label": "Economics and business",
        "keywords": [
            "economics",
            "economy",
            "business",
            "finance",
            "money",
            "inflation",
            "investment",
            "trade",
            "market",
            "markets",
            "employment",
            "entrepreneurship",
            "supply chain"
        ]
    },
    "society": {
        "label": "Society and public policy",
        "keywords": [
            "society",
            "politics",
            "policy",
            "government",
            "democracy",
            "law",
            "justice",
            "equality",
            "community",
            "migration",
            "human rights",
            "institutions"
        ]
    },
    "psychology": {
        "label": "Psychology and relationships",
        "keywords": [
            "psychology",
            "emotion",
            "emotions",
            "memory",
            "motivation",
            "happiness",
            "behavior",
            "behaviour",
            "friendship",
            "relationships",
            "identity",
            "personality",
            "stress"
        ]
    },
    "education": {
        "label": "Education and learning",
        "keywords": [
            "education",
            "learning",
            "teaching",
            "school",
            "university",
            "student",
            "students",
            "literacy",
            "knowledge",
            "curriculum",
            "classroom",
            "study"
        ]
    },
    "arts": {
        "label": "Arts and culture",
        "keywords": [
            "art",
            "arts",
            "music",
            "literature",
            "poetry",
            "painting",
            "design",
            "film",
            "cinema",
            "photography",
            "culture",
            "creativity",
            "architecture"
        ]
    },
    "history": {
        "label": "History and philosophy",
        "keywords": [
            "history",
            "philosophy",
            "ethics",
            "morality",
            "ancient",
            "civilization",
            "tradition",
            "logic",
            "truth",
            "freedom",
            "meaning"
        ]
    },
    "everyday": {
        "label": "Everyday life and recreation",
        "keywords": [
            "travel",
            "food",
            "cooking",
            "sport",
            "sports",
            "games",
            "gaming",
            "hobby",
            "hobbies",
            "gardening",
            "transport",
            "transportation",
            "home",
            "leisure"
        ]
    },
    "engineering": {
        "label": "Engineering and infrastructure",
        "keywords": [
            "engineering",
            "infrastructure",
            "bridge",
            "bridges",
            "construction",
            "manufacturing",
            "mechanical engineering",
            "civil engineering",
            "electrical engineering",
            "automation"
        ]
    },
    "communication": {
        "label": "Language and communication",
        "keywords": [
            "language",
            "languages",
            "communication",
            "linguistics",
            "translation",
            "journalism",
            "media",
            "social media",
            "storytelling",
            "writing"
        ]
    },
    "agriculture": {
        "label": "Agriculture and food systems",
        "keywords": [
            "agriculture",
            "farming",
            "crops",
            "soil",
            "irrigation",
            "food security",
            "livestock",
            "harvest",
            "fertilizer",
            "agroforestry"
        ]
    },
    "geography": {
        "label": "Geography and urban life",
        "keywords": [
            "geography",
            "city",
            "cities",
            "urban planning",
            "housing",
            "public transit",
            "neighborhood",
            "neighbourhood",
            "rural",
            "population",
            "maps"
        ]
    },
    "organization": {
        "label": "Organizations and collaboration",
        "keywords": [
            "leadership",
            "teamwork",
            "management",
            "organization",
            "organisation",
            "workplace",
            "collaboration",
            "negotiation",
            "project management",
            "team"
        ]
    },
    "ethics": {
        "label": "Ethics and responsibility",
        "keywords": [
            "ethics",
            "ethical",
            "morality",
            "fairness",
            "responsibility",
            "consent",
            "accountability",
            "privacy",
            "dignity",
            "bias"
        ]
    }
};

// Compatibility aliases for the original broad subject groups.
const PHYSICS = ['physics'];
const CHEMISTRY = ['chemistry'];
const MATH = ['mathematics'];
const BIOLOGY = ['biology'];
const HUMAN = ['health'];
const SCIENCE = ['physics', 'chemistry', 'mathematics', 'biology', 'computing'];
const MEDICATION = ['biology', 'health'];

const sen1 = [
    [
        "A deeper understanding of",
        "begins with asking better questions"
    ],
    [
        "When we think about",
        ", familiar assumptions deserve a second look"
    ],
    [
        "There is more to",
        "than a simple definition can capture"
    ],
    [
        "The discussion of",
        "connects everyday experience with broader questions"
    ],
    [
        "To understand",
        ", we need to examine both the details and the wider context"
    ],
    [
        "Our understanding of",
        "can change as new evidence becomes available"
    ],
    [
        "One useful way to approach",
        "is to compare several competing explanations"
    ],
    [
        "The significance of",
        "depends partly on the circumstances in which we encounter it"
    ],
    [
        "A thoughtful discussion of",
        "should leave room for uncertainty"
    ],
    [
        "The questions surrounding",
        "rarely have a single, universal answer"
    ],
    [
        "Looking closely at",
        "can reveal connections that are easy to overlook"
    ],
    [
        "The study of",
        "invites us to reconsider what we take for granted"
    ],
    [
        "Public conversations about",
        "often reflect different priorities and experiences"
    ],
    [
        "The practical value of",
        "becomes clearer when we consider specific examples"
    ],
    [
        "Before drawing conclusions about",
        ", we should distinguish evidence from assumption"
    ],
    [
        "The history of",
        "can help explain how current ideas developed"
    ],
    [
        "A balanced view of",
        "requires attention to both opportunities and limitations"
    ],
    [
        "The debate about",
        "is shaped by the questions we choose to ask"
    ],
    [
        "Different perspectives on",
        "can complement one another without being identical"
    ],
    [
        "Even a familiar topic such as",
        "can reward careful examination"
    ],
    [
        "Building a model of",
        "requires clear assumptions and measurable predictions",
        [
            "physics"
        ]
    ],
    [
        "When investigating",
        ", the scale of observation can change which effects matter",
        [
            "physics"
        ]
    ],
    [
        "Experiments involving",
        "help connect mathematical descriptions with physical observations",
        [
            "physics"
        ]
    ],
    [
        "The chemistry behind",
        "depends on interactions at the molecular level",
        [
            "chemistry"
        ]
    ],
    [
        "A chemical investigation of",
        "may consider composition, structure, and reaction conditions",
        [
            "chemistry"
        ]
    ],
    [
        "When studying",
        ", small changes in temperature or concentration may influence the outcome",
        [
            "chemistry"
        ]
    ],
    [
        "A mathematical approach to",
        "starts with precise definitions",
        [
            "mathematics"
        ]
    ],
    [
        "When reasoning about",
        ", examples can suggest a pattern, but a proof must establish it",
        [
            "mathematics"
        ]
    ],
    [
        "The analysis of",
        "can benefit from visual representations and explicit assumptions",
        [
            "mathematics"
        ]
    ],
    [
        "Biological research on",
        "often connects individual processes with larger systems",
        [
            "biology"
        ]
    ],
    [
        "When studying",
        ", environmental conditions and inherited traits may both matter",
        [
            "biology"
        ]
    ],
    [
        "An evolutionary perspective on",
        "encourages us to consider change across generations",
        [
            "biology"
        ]
    ],
    [
        "A responsible discussion of",
        "should distinguish preliminary findings from established evidence",
        [
            "health"
        ]
    ],
    [
        "When evaluating claims about",
        ", the quality of the evidence matters as much as the headline",
        [
            "health"
        ]
    ],
    [
        "Research on",
        "must account for differences between individuals and populations",
        [
            "health"
        ]
    ],
    [
        "The design of systems involving",
        "requires attention to reliability, usability, and maintenance",
        [
            "computing"
        ]
    ],
    [
        "When evaluating",
        ", a useful benchmark should reflect real tasks",
        [
            "computing"
        ]
    ],
    [
        "The development of",
        "raises questions about privacy, accessibility, and human oversight",
        [
            "computing"
        ]
    ],
    [
        "An environmental assessment of",
        "should consider effects over different timescales",
        [
            "environment"
        ]
    ],
    [
        "Planning around",
        "requires attention to ecosystems as well as human needs",
        [
            "environment"
        ]
    ],
    [
        "The long-term consequences of",
        "may extend beyond the places where decisions are made",
        [
            "environment"
        ]
    ],
    [
        "An economic analysis of",
        "should consider incentives, costs, and trade-offs",
        [
            "economics"
        ]
    ],
    [
        "When making decisions about",
        ", short-term gains may differ from long-term outcomes",
        [
            "economics"
        ]
    ],
    [
        "The distribution of costs and benefits associated with",
        "deserves close examination",
        [
            "economics"
        ]
    ],
    [
        "Public decisions about",
        "should consider whose voices are represented",
        [
            "society"
        ]
    ],
    [
        "A discussion of",
        "can reveal tensions between individual choices and collective responsibilities",
        [
            "society"
        ]
    ],
    [
        "The institutions surrounding",
        "help shape what people can do in practice",
        [
            "society"
        ]
    ],
    [
        "Our perceptions of",
        "can be influenced by expectations and past experiences",
        [
            "psychology"
        ]
    ],
    [
        "When reflecting on",
        ", personal experience can offer insight without representing everyone",
        [
            "psychology"
        ]
    ],
    [
        "A psychological perspective on",
        "invites us to examine both habits and circumstances",
        [
            "psychology"
        ]
    ],
    [
        "Effective learning about",
        "requires opportunities to practise and receive feedback",
        [
            "education"
        ]
    ],
    [
        "Teaching about",
        "can connect abstract ideas with concrete examples",
        [
            "education"
        ]
    ],
    [
        "An educational approach to",
        "should make room for different backgrounds and learning needs",
        [
            "education"
        ]
    ],
    [
        "An interpretation of",
        "can change with cultural and historical context",
        [
            "arts"
        ]
    ],
    [
        "Creative work involving",
        "often grows through experimentation and revision",
        [
            "arts"
        ]
    ],
    [
        "The experience of",
        "may depend on both artistic choices and audience expectations",
        [
            "arts"
        ]
    ],
    [
        "A historical perspective on",
        "requires attention to the context of the available sources",
        [
            "history"
        ]
    ],
    [
        "A philosophical inquiry into",
        "begins by clarifying the concepts involved",
        [
            "history"
        ]
    ],
    [
        "Debates about",
        "often depend on deeper assumptions about evidence and values",
        [
            "history"
        ]
    ],
    [
        "Our everyday experience of",
        "is shaped by habits, preferences, and available resources",
        [
            "everyday"
        ]
    ],
    [
        "Making time for",
        "can reveal what we value in daily life",
        [
            "everyday"
        ]
    ],
    [
        "Practical choices about",
        "often involve balancing convenience, cost, and enjoyment",
        [
            "everyday"
        ]
    ],
    [
        "A physical explanation of",
        "should specify the conditions under which it applies",
        [
            "physics"
        ]
    ],
    [
        "Measurements related to",
        "become more informative when their uncertainty is reported",
        [
            "physics"
        ]
    ],
    [
        "Theoretical work on",
        "gains value when its predictions can be compared with observations",
        [
            "physics"
        ]
    ],
    [
        "The materials involved in",
        "may behave differently under laboratory and everyday conditions",
        [
            "chemistry"
        ]
    ],
    [
        "A molecular perspective on",
        "can connect observable properties with underlying structure",
        [
            "chemistry"
        ]
    ],
    [
        "An investigation of",
        "should account for both desired reactions and unwanted by-products",
        [
            "chemistry"
        ]
    ],
    [
        "The notation used to describe",
        "should make the underlying relationships easier to inspect",
        [
            "mathematics"
        ]
    ],
    [
        "Solving a problem involving",
        "may require choosing a representation that reveals its structure",
        [
            "mathematics"
        ]
    ],
    [
        "A numerical estimate of",
        "is more useful when its assumptions and error bounds are clear",
        [
            "mathematics"
        ]
    ],
    [
        "The study of interactions involving",
        "can reveal how local changes affect an entire ecosystem",
        [
            "biology"
        ]
    ],
    [
        "Observations of",
        "should account for variation rather than relying on a single specimen",
        [
            "biology"
        ]
    ],
    [
        "A biological explanation of",
        "may need to connect molecular processes with environmental pressures",
        [
            "biology"
        ]
    ],
    [
        "Public information about",
        "is more useful when it communicates uncertainty clearly",
        [
            "health"
        ]
    ],
    [
        "An assessment of",
        "should distinguish population-level patterns from individual outcomes",
        [
            "health"
        ]
    ],
    [
        "Discussions of",
        "benefit from considering access, affordability, and quality of care",
        [
            "health"
        ]
    ],
    [
        "The usefulness of",
        "depends partly on how well it handles unexpected inputs",
        [
            "computing"
        ]
    ],
    [
        "Evaluating systems built around",
        "requires attention to failure cases as well as successful demonstrations",
        [
            "computing"
        ]
    ],
    [
        "Decisions about",
        "can create maintenance costs that outlast the initial implementation",
        [
            "computing"
        ]
    ],
    [
        "The environmental costs associated with",
        "may arise at several stages of a product or activity",
        [
            "environment"
        ]
    ],
    [
        "Responses to",
        "can involve trade-offs between immediate needs and future resilience",
        [
            "environment"
        ]
    ],
    [
        "A local approach to",
        "should account for effects that cross regional boundaries",
        [
            "environment"
        ]
    ],
    [
        "Forecasts concerning",
        "should make their assumptions about future conditions explicit",
        [
            "economics"
        ]
    ],
    [
        "The incentives surrounding",
        "can produce outcomes that differ from the intentions of individual participants",
        [
            "economics"
        ]
    ],
    [
        "A financial perspective on",
        "is incomplete without considering risk and uncertainty",
        [
            "economics"
        ]
    ],
    [
        "Rules governing",
        "can affect groups differently even when their wording appears neutral",
        [
            "society"
        ]
    ],
    [
        "Public trust in decisions about",
        "depends partly on transparency and opportunities for participation",
        [
            "society"
        ]
    ],
    [
        "A policy response to",
        "should include a way to evaluate its effects after implementation",
        [
            "society"
        ]
    ],
    [
        "Our judgments about",
        "may change depending on how the question is framed",
        [
            "psychology"
        ]
    ],
    [
        "The emotional significance of",
        "can differ between individuals and across stages of life",
        [
            "psychology"
        ]
    ],
    [
        "Research into",
        "should distinguish reported intentions from observed behavior",
        [
            "psychology"
        ]
    ],
    [
        "Assessment of learning about",
        "should reflect understanding as well as recall",
        [
            "education"
        ]
    ],
    [
        "A curriculum that includes",
        "can benefit from opportunities for discussion and independent exploration",
        [
            "education"
        ]
    ],
    [
        "Developing confidence with",
        "often involves mistakes, feedback, and repeated practice",
        [
            "education"
        ]
    ],
    [
        "The forms used to express",
        "can shape meaning as strongly as the subject itself",
        [
            "arts"
        ]
    ],
    [
        "A critical reading of",
        "can consider technique, intention, and audience response",
        [
            "arts"
        ]
    ],
    [
        "Conversations about",
        "can become richer when different interpretations are supported with examples",
        [
            "arts"
        ]
    ],
    [
        "The sources used to understand",
        "may preserve some perspectives while leaving others unheard",
        [
            "history"
        ]
    ],
    [
        "An account of",
        "should distinguish contemporary evidence from later interpretation",
        [
            "history"
        ]
    ],
    [
        "The meaning attached to",
        "can shift as societies revisit their inherited assumptions",
        [
            "history"
        ]
    ],
    [
        "Building a routine around",
        "requires an approach that fits actual circumstances",
        [
            "everyday"
        ]
    ],
    [
        "The enjoyment of",
        "may come from the process as much as the result",
        [
            "everyday"
        ]
    ],
    [
        "Choices involving",
        "can become easier when personal priorities are made explicit",
        [
            "everyday"
        ]
    ],
    [
        "An engineering approach to",
        "begins with requirements, constraints, and measurable goals",
        [
            "engineering"
        ]
    ],
    [
        "The reliability of systems involving",
        "depends on how components behave together",
        [
            "engineering"
        ]
    ],
    [
        "Design decisions about",
        "should account for inspection, repair, and eventual replacement",
        [
            "engineering"
        ]
    ],
    [
        "Testing ideas related to",
        "can reveal differences between ideal models and operating conditions",
        [
            "engineering"
        ]
    ],
    [
        "A practical design for",
        "should consider how people will use it under everyday conditions",
        [
            "engineering"
        ]
    ],
    [
        "Planning for",
        "requires attention to safety margins and possible points of failure",
        [
            "engineering"
        ]
    ],
    [
        "Effective communication about",
        "starts with understanding the audience",
        [
            "communication"
        ]
    ],
    [
        "The language used to describe",
        "can influence which aspects receive attention",
        [
            "communication"
        ]
    ],
    [
        "A conversation about",
        "becomes clearer when unfamiliar terms are explained",
        [
            "communication"
        ]
    ],
    [
        "Translating ideas about",
        "requires attention to context as well as vocabulary",
        [
            "communication"
        ]
    ],
    [
        "Public narratives about",
        "can shape expectations before people encounter direct evidence",
        [
            "communication"
        ]
    ],
    [
        "A careful account of",
        "should distinguish description, interpretation, and persuasion",
        [
            "communication"
        ]
    ],
    [
        "Agricultural decisions involving",
        "must account for seasonal and local conditions",
        [
            "agriculture"
        ]
    ],
    [
        "The long-term viability of",
        "may depend on soil health and access to water",
        [
            "agriculture"
        ]
    ],
    [
        "Planning around",
        "can involve balancing productivity with ecological resilience",
        [
            "agriculture"
        ]
    ],
    [
        "An assessment of",
        "should consider the journey from production to consumption",
        [
            "agriculture"
        ]
    ],
    [
        "The systems supporting",
        "can be affected by weather, transport, and market conditions",
        [
            "agriculture"
        ]
    ],
    [
        "Local knowledge about",
        "can complement findings from controlled experiments",
        [
            "agriculture"
        ]
    ],
    [
        "The geography of",
        "can influence access to resources and opportunities",
        [
            "geography"
        ]
    ],
    [
        "Urban discussions about",
        "should consider how different groups use shared spaces",
        [
            "geography"
        ]
    ],
    [
        "Planning decisions involving",
        "may shape everyday journeys for years to come",
        [
            "geography"
        ]
    ],
    [
        "A map of",
        "can reveal patterns while concealing details outside its chosen scale",
        [
            "geography"
        ]
    ],
    [
        "The distribution of",
        "may reflect both physical conditions and earlier policy choices",
        [
            "geography"
        ]
    ],
    [
        "Regional differences in",
        "can help explain why a single approach does not suit every place",
        [
            "geography"
        ]
    ],
    [
        "Successful collaboration around",
        "requires shared expectations and clear responsibilities",
        [
            "organization"
        ]
    ],
    [
        "Decisions about",
        "benefit from a process that makes disagreement visible",
        [
            "organization"
        ]
    ],
    [
        "The management of",
        "should account for informal practices as well as official procedures",
        [
            "organization"
        ]
    ],
    [
        "A team working on",
        "needs opportunities to exchange feedback and revise its plans",
        [
            "organization"
        ]
    ],
    [
        "Leadership in matters involving",
        "can include recognizing when others have more relevant expertise",
        [
            "organization"
        ]
    ],
    [
        "The coordination required for",
        "often depends on reliable communication between groups",
        [
            "organization"
        ]
    ],
    [
        "An ethical discussion of",
        "should consider who benefits and who bears the risks",
        [
            "ethics"
        ]
    ],
    [
        "Questions about",
        "can involve tensions between legitimate but competing values",
        [
            "ethics"
        ]
    ],
    [
        "Responsible decisions about",
        "require attention to consent and accountability",
        [
            "ethics"
        ]
    ],
    [
        "The fairness of arrangements involving",
        "depends partly on whether affected people can challenge them",
        [
            "ethics"
        ]
    ],
    [
        "The debate over",
        "should make its moral assumptions explicit",
        [
            "ethics"
        ]
    ],
    [
        "An ethical assessment of",
        "must consider how decisions affect people with less power",
        [
            "ethics"
        ]
    ],
    [
        "An important distinction in discussions of",
        "is the difference between describing a situation and explaining it"
    ],
    [
        "The way we define",
        "can determine which questions we consider relevant"
    ],
    [
        "The evidence surrounding",
        "may be stronger in some contexts than in others"
    ],
    [
        "A useful introduction to",
        "should explain why the topic matters without hiding its complexity"
    ],
    [
        "Our expectations about",
        "can influence what we notice and what we overlook"
    ],
    [
        "The boundaries of",
        "are not always as clear as the labels we use"
    ],
    [
        "A comparison of different approaches to",
        "can clarify the trade-offs involved"
    ],
    [
        "The costs of misunderstanding",
        "may only become apparent after a decision has been made"
    ],
    [
        "A productive disagreement about",
        "starts with identifying the point at which interpretations diverge"
    ],
    [
        "The practical challenges of",
        "can reveal weaknesses in an otherwise appealing theory"
    ],
    [
        "The future of",
        "will depend partly on choices whose consequences are difficult to predict"
    ],
    [
        "A careful explanation of",
        "should remain understandable without becoming misleading"
    ]
];

const sen2 = [
    "This observation invites a closer look at the assumptions behind the discussion",
    "The thought is memorable because it connects an abstract idea with lived experience",
    "This perspective encourages us to examine the issue from a different angle",
    "The quotation offers a starting point for reflection, even if it does not settle the question",
    "These words remind us that understanding often grows through patience and practice",
    "The idea becomes more useful when we consider how it applies in everyday situations",
    "This observation raises questions that deserve more than an immediate answer",
    "The sentiment is compelling, although its relevance depends on the circumstances",
    "The quotation draws attention to the relationship between our choices and their consequences",
    "Thinking about these words can help us clarify our own priorities",
    "The statement encourages reflection on both personal experience and broader patterns",
    "The underlying idea is worth examining rather than accepting without question",
    "These words offer encouragement while leaving room for different interpretations",
    "The observation suggests that progress can begin with a change in perspective",
    "A memorable phrase can open a discussion, but careful reasoning must carry it forward",
    "The value of this thought lies partly in the questions it prompts us to ask",
    "The observation becomes more interesting when we consider where its usefulness ends",
    "These words suggest a principle that can be explored through concrete examples",
    "The phrase compresses a complicated experience into a few memorable words",
    "The idea invites us to connect personal judgment with a wider understanding of the situation",
    "The statement offers a perspective rather than a substitute for evidence",
    "Its appeal may lie in its ability to describe an experience that is difficult to express",
    "The quotation leaves us with the task of deciding how its message applies here",
    "These words can guide reflection while still allowing for exceptions",
    "The observation reminds us to consider the relationship between intention and action",
    "The thought gains depth when it is examined alongside a different point of view",
    "This perspective is useful because it makes an underlying assumption easier to notice",
    "The statement opens a question about what meaningful progress would look like"
];

const reflectionCategories = {
    "evidence": [
        "A convincing explanation should account for the evidence rather than only the most convenient examples",
        "The strength of a conclusion depends on the quality of the reasoning behind it",
        "An unanswered question can reveal where further investigation would be useful",
        "Comparing several sources can expose gaps that a single account leaves hidden",
        "A plausible explanation still needs to be tested against alternatives",
        "It helps to distinguish what we know from what we merely expect"
    ],
    "complexity": [
        "A simple explanation can be useful without capturing every detail",
        "The same situation may look different when viewed at another scale",
        "Several small influences can combine to produce a substantial effect",
        "What appears to be an isolated problem may be part of a larger pattern",
        "Understanding the relationships between the parts can be as important as studying each part separately",
        "A change that helps in one setting may have different consequences elsewhere"
    ],
    "action": [
        "Breaking a difficult question into smaller parts can make it easier to address",
        "A practical first step is to identify which assumptions can be checked",
        "Progress often depends on revising an approach in response to feedback",
        "Clear goals make it easier to decide whether a proposed solution is useful",
        "A workable solution should account for the resources and constraints involved",
        "Careful observation can reveal options that were not obvious at first"
    ],
    "perspective": [
        "Different experiences can lead people to ask different questions",
        "Disagreement can be productive when the underlying assumptions are made explicit",
        "Listening carefully can reveal common ground between apparently opposing views",
        "A useful discussion makes room for both curiosity and criticism",
        "Recognizing uncertainty can make a judgment more thoughtful",
        "A broader perspective can help us reconsider an immediate reaction"
    ],
    "consequences": [
        "The immediate outcome is only one part of the overall picture",
        "Long-term effects deserve attention even when they are difficult to measure",
        "An apparent benefit may come with costs that are less visible",
        "The people affected by a decision may evaluate its success differently",
        "Responsible choices require attention to unintended consequences",
        "A balanced judgment should consider both possibilities and limitations"
    ],
    "method": [
        "A useful comparison requires a consistent basis for judging the alternatives",
        "The choice of a method can influence which patterns become visible",
        "An example illustrates a possibility, but it does not establish how common that possibility is",
        "A result is easier to assess when the steps leading to it are explained",
        "The absence of a measurement should not be confused with the absence of an effect",
        "A clear definition can prevent a disagreement about words from becoming a disagreement about facts",
        "Testing an idea under different conditions can reveal the limits of its usefulness",
        "An explanation becomes stronger when it addresses the cases that seem to contradict it"
    ],
    "change": [
        "A gradual shift can be easy to miss when each individual step seems small",
        "What works well today may need adjustment as conditions change",
        "The path taken to reach an outcome can affect which options remain available",
        "Early choices sometimes create commitments that are difficult to reverse",
        "Periods of stability can provide an opportunity to prepare for future disruption",
        "A new approach may coexist with older practices rather than replace them immediately",
        "The pace of change can matter as much as its direction",
        "Adaptation requires noticing when familiar expectations no longer fit the situation"
    ],
    "values": [
        "People may agree on the evidence while disagreeing about which outcomes matter most",
        "A decision can be efficient by one measure and unfair by another",
        "Making a priority explicit allows others to question it more constructively",
        "A benefit shared by many people may still impose a serious burden on a few",
        "The ability to participate in a decision can affect whether its outcome is accepted",
        "An informed choice requires access to understandable information",
        "Responsibility is easier to exercise when authority and accountability are aligned",
        "A principle becomes meaningful when we examine how it applies in difficult cases"
    ],
    "practice": [
        "The gap between a plan and its implementation often reveals overlooked constraints",
        "Small experiments can provide feedback before a larger commitment is made",
        "A procedure that depends on perfect conditions may be difficult to sustain",
        "Useful feedback identifies what can be improved and why it matters",
        "A successful first attempt does not remove the need for continued observation",
        "Time spent clarifying a problem can prevent effort from being directed at the wrong goal",
        "A solution should be understandable to the people expected to use it",
        "Experience becomes more informative when its lessons are recorded and revisited"
    ]
};

const sen3 = Object.values(reflectionCategories).flat();

const sen4 = [
    [
        "A deeper understanding of",
        "requires curiosity, evidence, and a willingness to revise our views"
    ],
    [
        "The discussion of",
        "remains open to new questions and perspectives"
    ],
    [
        "A balanced approach to",
        "connects careful reasoning with practical experience"
    ],
    [
        "The value of studying",
        "lies partly in the new questions it helps us ask"
    ],
    [
        "Our response to",
        "should reflect both what we know and what remains uncertain"
    ],
    [
        "Future thinking about",
        "can benefit from a clearer understanding of the choices available today"
    ],
    [
        "Meaningful progress in our understanding of",
        "depends on examining assumptions as well as conclusions"
    ],
    [
        "A thoughtful view of",
        "takes account of context, consequences, and competing priorities"
    ],
    [
        "The lessons we draw from",
        "become more useful when we put them into practice"
    ],
    [
        "There is still much to explore about",
        ", and careful inquiry is a good place to begin"
    ],
    [
        "The complexity of",
        "gives us a reason to keep learning"
    ],
    [
        "Any conclusion about",
        "should remain open to stronger evidence"
    ],
    [
        "A useful next step in exploring",
        "is to identify which questions can be answered with the evidence available"
    ],
    [
        "The debate about",
        "can move forward when competing assumptions are made explicit"
    ],
    [
        "Our judgments about",
        "should reflect the limits as well as the strengths of our knowledge"
    ],
    [
        "The significance of",
        "becomes clearer when abstract claims are connected with concrete examples"
    ],
    [
        "A lasting contribution to the discussion of",
        "may begin with a more precise question"
    ],
    [
        "The possibilities associated with",
        "deserve both imagination and careful evaluation"
    ],
    [
        "A responsible approach to",
        "should allow for learning after decisions have been made"
    ],
    [
        "The wider implications of",
        "remind us to consider effects beyond the immediate outcome"
    ],
    [
        "The challenge of understanding",
        "is an invitation to connect different kinds of knowledge"
    ],
    [
        "Further exploration of",
        "can help turn a broad concern into a set of practical questions"
    ],
    [
        "The most useful account of",
        "will explain its reasoning as clearly as its conclusions"
    ],
    [
        "Our engagement with",
        "can become more thoughtful when we remain open to revision"
    ]
];

