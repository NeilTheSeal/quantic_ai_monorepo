const requiredCourses = [
  "AI Agents",
  "AI Engineering Techniques and Architectures",
  "AI Leadership and Management",
  "AI Model Fine-Tuning",
  "AI and Augmented Productivity",
  "AI and Business Transformation",
  "AI and Organizational Transformation",
  "AI-Assisted Software Development",
  "Adopting AI in Your Organization",
  "Back Ends",
  "CI/CD and Software Maintenance",
  "Cloud Foundations",
  "Cloud Services and Architectures",
  "Clustering with Unsupervised Learning",
  "Cultural Intelligence",
  "Data Preprocessing",
  "Decision Trees and Random Forests",
  "Design and UML",
  "Enterprise Architectures",
  "Entrepreneurship I: Customer Discovery",
  "Getting Oriented to the Quantic MSAIE",
  "Interactive Web Pages",
  "Introduction to Deep Learning",
  "Introduction to Git and GitHub",
  "Introduction to Machine Learning",
  "LLM-Based Apps",
  "Linear Algebra for Machine Learning",
  "Logistic Regression",
  "Machine Learning to AI Model Fine-Tuning",
  "Machine Learning to AI Model Fine-Tuning",
  "Managing AI Application Development I",
  "Managing AI Application Development II",
  "Microservices Architectures",
  "Microservices I: Designing and Building",
  "Microservices II: Deploying and Testing",
  "Microservices III: Scaling and Kubernetes",
  "Paradigms and Patterns",
  "Performance Monitoring",
  "Professionalism and Ethics",
  "Prompt Engineering",
  "Relational Databases",
  "Software Design and Architecture",
  "Software Testing",
  "Software Testing and CI/CD",
  "User-Centered Design",
  "Web Application Foundations",
];

const specializationCourses = [
  "AI Innovation Leadership",
  "AI Technology Solutions",
  "AWS Academy Cloud Foundations",
  "Advanced Differentiation",
  "Blockchains in Practice",
  "Business Ethics and Social Responsibility",
  "Corporate Governance",
  "Cultural Intelligence",
  "Cybersecurity and Risk Management",
  "Data Visualization",
  "Decentralized Applications",
  "Decentralized Finance",
  "Developing a Corporate Philosophy",
  "Effective Business Writing",
  "Introduction to Blockchain",
  "Migrating an Existing Web Application I",
  "Migrating an Existing Web Application II",
  "Modern Theories of Leadership",
  "Optimization Models",
  "Organizational Behavior: Working in Groups and Teams",
  "Organizational Structure and Culture",
  "Probability Distributions",
  "Probability Fundamentals",
  "Serverless Application Development I",
  "Serverless Application Development II",
  "Storytelling with Data",
  "Strategy and AI",
  "Talent Management",
  "The Art of Presentation",
];

const allCourses = [
  "AI Agents",
  "AI Innovation Leadership",
  "AI Leadership and Management",
  "AI Model Fine-Tuning",
  "AI Technology Solutions",
  "AI and Augmented Productivity",
  "AI and Business Transformation",
  "AI-Assisted Software Development",
  "AWS Academy Cloud Foundations",
  "Adopting AI in Your Organization",
  "Advanced Differentiation",
  "Back Ends",
  "Blockchains in Practice",
  "Blue Ocean Strategy",
  "Business Ethics and Social Responsibility",
  "CI/CD and Software Maintenance",
  "Change Leadership",
  "Cloud Foundations",
  "Cloud Services and Architectures",
  "Clustering with Unsupervised Learning",
  "Corporate Governance",
  "Cultural Intelligence",
  "Cybersecurity and Risk Management",
  "Data Preprocessing",
  "Data Visualization",
  "Decentralized Applications",
  "Decentralized Finance",
  "Decentralized Finance",
  "Decision Trees and Random Forests",
  "Design and UML",
  "Developing a Corporate Philosophy",
  "Developing and Reaching Your Goals",
  "Effective Business Writing",
  "Enterprise Architectures",
  "Entrepreneurship I: Customer Discovery",
  "Getting Oriented to the Quantic MSAIE",
  "HTML and CSS Basics",
  "HTML and CSS Layouts",
  "Interactive Web Pages",
  "Introduction to Blockchain",
  "Introduction to Deep Learning",
  "Introduction to Git and GitHub",
  "Introduction to Machine Learning",
  "LLM-Based Apps",
  "Linear Algebra for Machine Learning",
  "Logistic Regression",
  "Manager Mindset",
  "Managing AI Application Development I",
  "Managing AI Application Development II",
  "Microservices I: Designing and Building",
  "Microservices II: Deploying and Testing",
  "Microservices III: Scaling and Kubernetes",
  "Migrating an Existing Web Application I",
  "Migrating an Existing Web Application II",
  "Modern Theories of Leadership",
  "Network Fundamentals",
  "Network Protocols",
  "Optimization Models",
  "Organizational Behavior: Working in Groups and Teams",
  "Organizational Structure and Culture",
  "Paradigms and Patterns",
  "Performance Monitoring",
  "Probability Distributions",
  "Probability Fundamentals",
  "Professionalism and Ethics",
  "Prompt Engineering",
  "Python I: Fundamentals",
  "Python II: User Input and Loops",
  "Python III: If Statements and Flow Control",
  "Python IV: Advanced Data Types",
  "Python V: Advanced Looping",
  "Python VI: Advanced Flow Control",
  "Python VII: Functions",
  "Python VIII: Comprehensions and Generators",
  "Python IX: Objects and Classes",
  "Python X: Modules and the Standard Library",
  "Relational Databases",
  "Serverless Application Development I",
  "Serverless Application Development II",
  "Software Testing and Agentic Software Development",
  "Storytelling with Data",
  "Strategy and AI",
  "Talent Management",
  "The Art of Presentation",
  "User-Centered Design",
  "Web Application Foundations",
];

const coursesForCredit = requiredCourses.concat(specializationCourses);

allCourses.forEach((course) => {
  if (!coursesForCredit.includes(course)) {
    console.log(course);
  }
});

/*
  These courses are completely optional, don't count towards anything:

  Blue Ocean Strategy
  Change Leadership
  Developing and Reaching Your Goals
  HTML and CSS Basics
  HTML and CSS Layouts
  Manager Mindset
  Network Fundamentals
  Network Protocols
  Python I: Fundamentals
  Python II: User Input and Loops
  Python III: If Statements and Flow Control
  Python IV: Advanced Data Types
  Python V: Advanced Looping
  Python VI: Advanced Flow Control
  Python VII: Functions
  Python VIII: Comprehensions and Generators
  Python IX: Objects and Classes
  Python X: Modules and the Standard Library
  Software Testing and Agentic Software Development
*/
