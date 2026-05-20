import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Home, Folder, Wrench, Briefcase, PencilLine, Mail, 
  Linkedin, Github, Twitter, Instagram, X, 
  ChevronDown, ArrowUpRight, ArrowRight, Phone, ExternalLink,
  ChevronLeft, Award, Globe, GraduationCap,
  ArrowLeft
} from "lucide-react";


// --- NAVIGATION CONFIG ---
const NAV_ITEMS = [
  { id: "home", icon: <Home size={20} /> },
  { id: "experience", icon: <Briefcase size={20} /> },
  { id: "projects", icon: <Folder size={20} /> },
  { id: "skills", icon: <Wrench size={20} /> },
  { id: "education", icon: <GraduationCap size={20} /> },
  { id: "contact", icon: <Mail size={20} /> },
];

// --- DATA: EDUCATION ---
const EDUCATION = [
  {
    degree: "Bachelor of Engineering in Information Technology",
    institution: "Datta Meghe College of Engineering, Airoli",
    period: "Expected 2026",
    score: "CGPA: 8.92",
    icon: <GraduationCap className="text-purple-500" size={24} />
  },
  {
    degree: "Diploma in Information Technology",
    institution: "Government Polytechnic Mumbai",
    period: "2023",
    score: "Percentage: 88.33%",
    icon: <Award className="text-purple-500" size={24} />
  },
  {
    degree: "SSC",
    institution: "Dyanprasarini School, Kalwa",
    period: "Completed",
    score: "Percentage: 93.60%",
    icon: <Globe className="text-purple-500" size={24} />
  }
];

// --- DATA: ACHIEVEMENTS ---
const ACHIEVEMENTS = [
  {
    org: "Deloitte Australia",
    logo: "src/assets/certifications/foorage.jpg",
    title: "Data Analytics Job Simulation",
    platform: "Forage",
    description: "Completed a virtual job simulation focused on real-world data analysis, data quality assessment, and insight generation in a consulting-style business context.",
    link: "https://forage-uploads-prod.s3.amazonaws.com/completion-certificates/9PBTqmSxAf6zZTseP/io9DzWKe3PTsiS6GG_9PBTqmSxAf6zZTseP_PBQRAcaGzDBShBMqC_1752413942803_completion_certificate.pdf"
  },
  {
    org: "EduSkills Foundation®",
    logo: "src/assets/certifications/eduskill.jpg", 
    title: "Python Full Stack Developer Virtual Internship",
    platform: "EduSkills Foundation®",
    description: "Completed a virtual internship focused on full-stack development using Python, covering backend logic, database integration, and web application workflows.",
    link: "https://drive.google.com/file/d/1x6ex1QcUzwrloz2lbcuNzjP4iHXimR8g/view?usp=sharing"
  },
  {
    org: "IBM",
    logo: "src/assets/certifications/ibm.jpg",
    title: "Python for Data Science, AI & Development",
    platform: "Coursera",
    description: "Completed a hands-on course covering Python fundamentals for data science, including data manipulation, basic analytics, and development concepts.",
    link: "https://www.coursera.org/account/accomplishments/records/LRTVC1JRMA32"
  },
  {
    org: "Quantum Learnings",
    logo: "src/assets/certifications/quantum.jpg", 
    title: "Interview Improvement Scenario",
    platform: "Quantum Learnings",
    description: "Completed a professional program focused on interview readiness, structured responses, and scenario-based communication improvement.",
    link: "https://drive.google.com/file/d/1uJ1ovNMy6e9uMrFdciW9WBnS3FFQKKcf/view?usp=sharing"
  },
  {
    org: "Infosys",
    logo: "src/assets/certifications/infosys.jpg",
    title: "Fundamentals of Information Security",
    platform: "Infosys Springboard",
    description: "Completed a foundational course covering information security principles, data protection, and basic cybersecurity practices in IT environments.",
    link: "https://drive.google.com/file/d/1CmSJEuQLCcMlO14cgIhKJKP-LAOL_azP/view?usp=sharing"
  },
  {
    org: "Cisco",
    logo: "src/assets/certifications/cisco.jpg",
    title: "Introduction to Cybersecurity",
    platform: "Cisco Networking Academy",
    description: "Completed an introductory cybersecurity program covering threat awareness, security fundamentals, and safe digital practices.",
    link: "https://www.credly.com/badges/9aa60be5-959c-491d-a244-56dd6fa23b2a/linked_in_profile"
  }
];

// --- CATEGORIZED SKILLS DATA ---
const SKILLS_MATRIX = [
  {
    category: "Data Analytics & Visualization",
    items: ["Python (Pandas, NumPy, Matplotlib, Seaborn)", "Power BI", "Excel", "EDA", "MySQL", "SQL"]
  },
  {
    category: "Web Development",
    items: ["HTML", "CSS", "JavaScript ES6", "React (MERN Stack)", "REST APIs", "JWT"]
  },
  {
    category: "Tools & Platforms",
    items: ["Git (Version Control)", "Selenium (Automation)", "Firebase", "MongoDB"]
  },
  {
    category: "Soft Skills",
    items: ["Problem Solving", "Analytical Thinking", "Teamwork", "Adaptability"]
  }
];

// --- SKILLS DATA ---
const SKILLS = [
  { 
    name: "Power BI", 
    logo: "src/assets/microsoft-power-bi.png", 
    overview: "Power BI is a business intelligence and data visualization tool used to analyze structured data and present insights through interactive dashboards and reports. It enables users to connect multiple data sources, model data relationships, and define key performance indicators. Power BI is widely used by organizations for executive reporting and operational monitoring. It supports real-time data analysis and self-service analytics. The tool helps convert complex datasets into visual stories that support data-driven decisions. It is commonly used across domains such as sales, operations, HR, and finance.", 
    usage: "I used Power BI to build interactive dashboards for sales, behavioral, and performance datasets. I connected datasets from CSV and database sources and performed data cleaning and transformation using Power Query. I designed data models by establishing relationships between multiple tables. I defined KPIs and performance metrics aligned with business objectives. I used slicers and filters to enable dynamic exploration of data by users. I created time-based analysis to track trends and performance over periods. I focused on dashboard layout and visual hierarchy for clarity. I optimized visuals for executive-level consumption. I validated insights with underlying data to ensure accuracy. I documented dashboards to explain business context and insights. I applied Power BI in projects like MindMetrics and RevenueX. The dashboards were designed to support decision-making rather than just visualization." 
  },
  { 
    name: "Microsoft Excel", 
    logo: "src/assets/Microsoft_Office_Excel_Logo_32px.png", 
    overview: "Microsoft Excel is a spreadsheet-based data analysis and reporting tool widely used across industries. It supports data organization, cleaning, calculation, and visualization. Excel is often used for quick analysis, ad-hoc reporting, and validation of datasets. It provides functions for aggregation, lookup, and statistical analysis. Excel is commonly used as a first step in data exploration before advanced tools. It remains a critical tool for analysts due to its flexibility and accessibility.", 
    usage: "I used Excel extensively for initial data exploration and validation. I cleaned raw datasets by handling missing values, duplicates, and inconsistent formatting. I used sorting and filtering to analyze subsets of data. I created pivot tables to summarize large datasets and identify patterns. I used formulas and functions for aggregations and calculations. I validated SQL query outputs using Excel summaries. I prepared executive-style reports with structured tables. I used Excel to compare performance across regions and categories. I performed quick trend analysis before building dashboards. I used Excel as a supporting tool alongside Power BI. I ensured data accuracy before moving datasets into visualization tools. Excel helped me perform fast iterations during analysis." 
  },
  { 
    name: "SQL Workbench", 
    logo: "src/assets/sql-workbench.png", 
    overview: "SQL Workbench is a client tool used to interact with relational databases using SQL queries. It allows users to retrieve, manipulate, and analyze structured data. SQL is a core skill for data analysts working with large datasets. It supports data aggregation, filtering, and joining across multiple tables. SQL enables efficient data extraction directly from databases. It is widely used in analytics, reporting, and validation tasks.", 
    usage: "I used SQL Workbench to write analytical queries on structured datasets. I created queries using joins to combine multiple tables. I used aggregate functions to calculate metrics and KPIs. I applied subqueries and CTEs for complex analysis. I performed time-based and group-wise analysis. I used SQL to validate data used in dashboards. I checked data consistency and accuracy using query results. I used SQL during my testing internship for backend data validation. I extracted datasets for further analysis in Python and Power BI. I optimized queries for clarity and correctness. I followed structured query logic to answer business questions. SQL was a core part of most of my analytics projects." 
  },
  { name: "Git", logo: "src/assets/git-icon.png", overview: "Git is a distributed version control system used to track changes in source code. It allows developers to manage versions of a project efficiently. Git helps maintain code history and supports collaboration. It is essential for professional software development workflows. Git enables safe experimentation through branching. It is widely adopted in industry environments.", usage: "I used Git to manage version control for my projects. I tracked changes in code and maintained a clear commit history. I used Git to manage both analytics and web development projects. I committed changes regularly with meaningful messages. I used branches for experimenting with features when required. I resolved basic merge conflicts during collaboration. I used Git to ensure project stability while making updates. I followed standard Git workflows for development. Git helped me manage project evolution over time. I used it consistently across my portfolio projects." },
  { name: "GitHub", logo: "src/assets/github-octocat.png", overview: "GitHub is a cloud-based platform for hosting Git repositories. It supports collaboration, code review, and project documentation. GitHub is widely used by developers to showcase projects. It allows version-controlled project management. GitHub also serves as a portfolio platform for technical roles. It is essential for modern software development.", usage: "I used GitHub to host my analytics and development projects. I maintained public repositories for portfolio visibility. I documented projects using README files. I organized repositories with clear structure. I used GitHub to demonstrate version control practices. I pushed regular updates during development. I linked GitHub repositories to my portfolio website. I ensured code readability and structure. GitHub helped me showcase practical skills to recruiters. I used it as a professional project archive." },
  { name: "MongoDB", logo: "src/assets/mongodb-icon.png", overview: "MongoDB is a NoSQL database designed to store unstructured and semi-structured data. It uses a document-based data model. MongoDB is commonly used in modern web applications. It provides flexibility in schema design. It integrates well with JavaScript-based backend frameworks. It is widely used in MERN stack applications.", usage: "I used MongoDB as the backend database in MERN stack projects. I designed collections based on application requirements. I performed CRUD operations using backend APIs. I managed relationships between data using references. I integrated MongoDB with Node.js and Express. I stored user and application data securely. I tested database operations for correctness. I handled data retrieval for frontend display. MongoDB supported scalable data storage for my projects. I used it in projects like JanSeva and NewsBridge." },
  { name: "Firebase", logo: "src/assets/firebase-icon.png", overview: "Firebase is a backend platform that provides authentication and cloud services. It supports secure user authentication methods. Firebase simplifies backend management for web applications. It offers real-time services and scalability. Firebase is commonly used in modern web development. It helps reduce backend complexity.", usage: "I used Firebase to implement user authentication in web applications. I configured email and password-based login systems. I managed user access and authentication flow. I integrated Firebase with frontend components. I ensured secure login and logout functionality. I handled authentication state across the application. Firebase simplified backend setup for authentication. I used it to manage user sessions reliably. It improved application security and usability." },
  { name: "Selenium", logo: "src/assets/selenium.png", overview: "Selenium is an automation testing framework used for testing web applications. It allows automated execution of test cases. Selenium supports multiple browsers. It is widely used in quality assurance processes. Selenium helps reduce manual testing effort. It improves test reliability and repeatability.", usage: "I used Selenium to automate basic web application test cases. I wrote scripts to validate UI workflows. I automated repetitive testing tasks. I verified form submissions and navigation flows. I used Selenium during my testing internship. I supported regression testing activities. I identified UI issues through automated tests. Selenium helped improve testing efficiency. I combined manual and automated testing approaches. I gained practical exposure to QA workflows." }
];

// --- PROJECTS DATA ---
const PROJECTS = [
  { id: "01", title: "JANSEVA RATION PORTAL", category: "MERN • DATA ANALYTICS • ML-Model", image: "src/assets/ration.jpg", description: "Web-based platform for improving Public Distribution System (PDS) in Maharashtra.", fullDescription: "The JanSEVA Ration system is a web-based platform developed to improve the Public Distribution System (PDS) in Maharashtra, ensuring transparency, security, and efficiency in ration supply. The system addresses existing issues such as overcrowding, corruption, delays, and poor accessibility, especially for the elderly and differently-abled beneficiaries. Through features like Aadhaar-based authentication, secure account management, online slot booking, e-KYC verification, and home delivery, the platform simplifies the ration distribution process and minimizes human errors. It connects all stakeholders — Beneficiaries, Fair Price Shops (FPS), Delivery agents, and Administrators — through a centralized dashboard that enables real-time data synchronization and automated monitoring. The platform also promotes data-driven decision-making, efficient grievance handling, and smooth coordination among departments, making it a scalable and sustainable model for digital governance and transparent public service delivery. By combining modern digital technology with a citizen-friendly approach, JanSEVA Ration ensures fair access to resources and builds trust between citizens and the government.", images: ["src/assets/janseva/s1.png", "src/assets/janseva/s2.png", "src/assets/janseva/s3.png", "src/assets/janseva/s4.jpg", "src/assets/janseva/s5.jpg", "src/assets/janseva/s6.png", "src/assets/janseva/s7.png"] },
  { id: "02", title: "RAKTDARPAN", category: "MERN • ML • PYTHON", image: "src/assets/raktdarpan.jpg", description: "Smart Blood Network platform connecting donors, recipients, hospitals, and organizations.", fullDescription: "RAKTDARPAN – Smart Blood Network is a modern web-based platform designed to simplify and streamline the process of blood donation and transfusion support. Blood donation plays a vital role in saving lives, but the existing systems often lack quick response mechanisms and intelligent matching between donors and recipients. This project addresses those challenges by building a smart solution that connects donors, recipients, hospitals, and organisations in a seamless digital ecosystem. The platform is developed using the MERN stack — MongoDB, Express.js, React.js, and Node.js — which offers a powerful, scalable, and real-time responsive framework for full-stack web development. This stack ensures smooth communication between frontend and backend components, efficient data storage, and a clean user experience across different user types. RAKTDARPAN provides a variety of features, including: •	A smart search mechanism to find registered blood donors and nearby hospitals. •	An eligibility checker to ensure that only medically fit individuals can register as donors. •	Real-time updates on ongoing and upcoming blood donation camps hosted by verified organisations. •	A K-Nearest Neighbours (KNN) based algorithm that intelligently matches recipients with the nearest compatible donors and helps donors find nearby blood camps. •	Email notification system to allow urgent requests to be sent directly to potential donors. The platform not only supports critical operations like emergency blood needs but also helps in promoting awareness, providing information about donation processes, and encouraging community participation. With a focus on efficiency, responsiveness, and user trust, RAKTDARPAN aspires to be a reliable and life-saving tool in times of medical emergencies.", images: ["src/assets/raktdarpan/r1.png", "src/assets/raktdarpan/r2.png", "src/assets/raktdarpan/r3.png", "src/assets/raktdarpan/r4.png", "src/assets/raktdarpan/r5.png", "src/assets/raktdarpan/r6.png"] },
  { id: "03", title: "REVENUEX - SALES ANALYSIS", category: "SALES PERFORMANCE", image: "src/assets/revenue.png", description: "Sales Performance dashboard.", fullDescription: "Analyzed quarterly sales data to identify growth opportunities using Power BI.", images: ["https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1000"] },
  { id: "04", title: "ATTRISENSE - WORKFORCE INTEL", category: "HR ANALYTICS", image: "src/assets/hr.png", description: "Employee Attrition Risk.", fullDescription: "Developed system to predict turnover using HR metrics and behavioral data.", images: ["https://images.unsplash.com/photo-1521791136064-7986c295944c?q=80&w=1000"] },
  { id: "05", title: "MINDMETRICS - POWERBI", category: "POWERBI • WEB", image: "src/assets/mindmetrics.png", description: "Integrated web analytics.",fullDescription: "<strong>Map Your Score</strong> : <a href='https://mindmetrics-pca3.onrender.com/' target='_blank' rel='noopener noreferrer' hover: blue><strong> https://mindmetrics-pca3.onrender.com/</strong></a> <br><br> is an end-to-end, data-driven analytics project designed to analyze and visualize factors affecting student mental well-being. The solution integrates an interactive survey-based frontend with a Power BI analytics dashboard to transform raw psychological and academic inputs into clear, actionable insights. The project demonstrates how data collection, visualization, and user-focused design can be combined to support informed decision-making in an academic and wellness context. The Power BI dashboard visualizes stress indicators such as anxiety, depression, and burnout using heatmaps and comparative charts, with interactive filters for granular analysis. The interactive survey website features a responsive, user-friendly interface built with HTML, CSS, and JavaScript, designed with engaging input mechanisms to improve response quality. This project demonstrates end-to-end analytics workflow, practical application of data visualization for real-world social impact, and the ability to align technical execution with business and institutional needs.", images: ["src/assets/minmetrics/dashboard.jpg","src/assets/minmetrics/web.jpg"] },  
  { id: "06", title: "NEWSBRIDGE - NEWS PORTAL", category: "LIVE DATA WEB", image: "src/assets/newsbridgeimg.png", description: "Centralized news platform with recommendation system.", fullDescription: "In the modern digital age, news consumption has drastically changed due to the rapid growth of online media. Millions of articles, updates, and reports are published daily across multiple platforms, making it challenging for users to identify reliable sources and relevant content efficiently. People often spend considerable time browsing different websites or applications to stay updated, which can lead to information overload and difficulty in finding trustworthy news. NEWSBRIDGE is designed to address this problem by providing a centralized platform that curates the latest news and updates from trusted sources. The system not only focuses on traditional news but also delivers content in other categories such as lifestyle, entertainment, and daily trending topics by integrating multiple APIs, including News API, Daily Dishes API, and Movies Live API. The platform incorporates a recommendation system that analyzes user engagement and highlights the top 3 most-watched sections, enabling a personalized experience. This ensures that users can quickly access content that is popular and relevant to their interests. Built using ReactJS and Tailwind CSS, NEWSBRIDGE provides a modern, responsive, and interactive interface, while MongoDB serves as a robust backend for storing user data, news articles, and preference history. The project demonstrates the practical application of modern web technologies, API integration, and recommendation algorithms to create a reliable, user-friendly, and scalable news aggregation system.", images: ["src/assets/newsbridge12/n1.png", "src/assets/newsbridge12/n2.png", "src/assets/newsbridge12/n3.png", "src/assets/newsbridge12/n4.png", "src/assets/newsbridge12/n5.png", "src/assets/newsbridge12/n6.png"] },
  { id: "07", title: "HATE SPEECH DETECTION", category: "BERT • SENTIMENT ANALYSIS", image: "src/assets/hate.jpg", description: "AI-powered classification system for detecting online hate speech.", fullDescription: "This project addresses the critical issue of online hate speech and offensive content detection through the development of a state-of-the-art, AI-powered classification system. The primary goal was to create a robust model capable of accurately distinguishing text into two categories: 'Neither' (non-offensive) and 'Hate/Offensive'. The solution is anchored in the deep learning paradigm, leveraging the Transformer architecture by fine-tuning the pre-trained BERT-base-uncased language model for a downstream binary sequence classification task. The entire pipeline, from data preparation to model training and evaluation, was implemented using the PyTorch deep learning framework and the Hugging Face Transformers library, utilizing a GPU (CUDA) environment for accelerated training. The fine-tuned model demonstrated exceptional performance, achieving an overall accuracy of 97% on the validation dataset. Crucially, it attained a precision and recall of 0.98 for the sensitive 'Hate/Offensive' class, significantly minimizing the risk of False Negatives and ensuring the vast majority of harmful content is correctly flagged. The resulting system is packaged with a user-friendly interface that enables practical application across multiple formats: Single Text Analysis, Batch Analysis, and Text File Analysis. This combination of high accuracy and flexible deployment makes the project a valuable foundation for real-time content moderation systems.", images: ["src/assets/hatespeech/h1.png", "src/assets/hatespeech/h2.png", "src/assets/hatespeech/h3.png", "src/assets/hatespeech/h4.png"] },
  { id: "08", title: "PORTFOLIO WEBSITE", category: "REACT • TAILWIND • Framer Motion", image: "src/assets/portfolio.png", description: "Personal portfolio website.", fullDescription: "This portfolio project represents a comprehensive showcase of my technical expertise and design philosophy, developed to demonstrate proficiency in modern web technologies and user experience principles. The platform serves as both a professional presentation tool and a technical demonstration of advanced frontend development capabilities. Built using React for component-based architecture, Tailwind CSS for utility-first styling, and Framer Motion for sophisticated animations, the portfolio emphasizes responsive design, performance optimization, and aesthetic appeal. The implementation showcases my ability to integrate multiple technologies seamlessly while maintaining clean, efficient code. The project reflects my understanding of modern UI/UX principles, accessibility standards, and performance optimization techniques. Through this portfolio, I demonstrate not only my technical skills but also my commitment to creating visually engaging, functionally robust web applications that prioritize user experience and performance.", images: ["src/assets/portfolio/p1.jpg", "src/assets/portfolio/p2.jpg", "src/assets/portfolio/p3.jpg", "src/assets/portfolio/p4.jpg"] }
];

const EXPERIENCE = [
  { company: "Imarticus Learning", role: "Data Science & Analytics Intern", period: "Jun 2025 – Jul 2025", summary: "A passionate Data Analyst dedicated to transforming complex datasets into actionable insights through advanced SQL, Python automation, and intuitive visual storytelling.", details: ["Executed SQL queries and EDA using Python (Pandas, NumPy,Seaborn) , reducing data processing time.", "Engineered interactive Power BI and Tableau dashboards for KPI tracking, enhancing stakeholder visibility.", "Automated recurring analytical reports with Python scripting, cutting manual effort.", "Collaborated with cross-functional teams to define KPIs, elevating project tracking efficiency.", "Assisted in developing predictive models and machine-learning pipelines that boosted forecasting accuracy."] },
  { company: "ANPR Solutions LLP", role: "Software Testing Intern", period: "Jan 2023 – Sep 2023", summary: "Quality Assurance Specialist passionate about bridging the gap between complex software logic and a seamless end-user experience", details: ["Conducted SQL-based and manual testing of SaaS applications, identifying 50+ critical defects and improving stability by 20%.", "Mechanized regression testing using Python and Selenium, reducing test cycles by 25%.", "Designed and carried out structured test cases under Agile sprints to ensure timely, reliable product releases.", "Partnered with developers to resolve issues swiftly, enhancing release quality and client satisfaction."] }
];

export default function App() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [selectedSkill, setSelectedSkill] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [openExp, setOpenExp] = useState(null);
  const [certIndex, setCertIndex] = useState(0);

  useEffect(() => {
    document.body.style.overflow = (selectedProject || selectedSkill) ? "hidden" : "unset";
    setIsModalOpen(!!(selectedProject || selectedSkill));
  }, [selectedProject, selectedSkill, setIsModalOpen]);

  const nextCert = () => setCertIndex((prev) => (prev + 1) % ACHIEVEMENTS.length);
  const prevCert = () => setCertIndex((prev) => (prev - 1 + ACHIEVEMENTS.length) % ACHIEVEMENTS.length);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="relative min-h-screen bg-[#0a0a0a] text-[#e5e5e5] font-sans">
      
      <motion.div initial={{ y: -100, x: "-50%", opacity: 0 }} animate={{ y: 0, x: "-50%", opacity: 1 }} className="absolute top-8 left-1/2 z-50">
        <nav className="flex items-center gap-4 bg-[#1a1a1a]/90 backdrop-blur-xl border border-white/10 px-6 py-3 rounded-2xl shadow-2xl">
          {NAV_ITEMS.map((item) => (
            <button 
              key={item.id} 
              onClick={() => scrollToSection(item.id)}
              className={`p-2 transition-all cursor-pointer hover:bg-white/5 rounded-lg ${item.id === 'home' ? 'text-purple-500' : 'text-white/30 hover:text-white'}`}
            >
              {item.icon}
            </button>
          ))}
        </nav>
      </motion.div>

      <div id="home" className="max-w-[1350px] mx-auto px-8 pt-40 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
        {/* PROFILE SIDEBAR - PHOTO HOVER EFFECT */}
          <aside className="lg:col-span-4 h-full relative">
            <div className="lg:sticky lg:top-[50px] w-full max-w-[380px] mx-auto">
              {/* Added 'group' class here to trigger child hover effects */}
              <div className="bg-[#272829] border border-white/5 rounded-[40px] p-8 text-center shadow-2xl 
                              flex flex-col justify-between group
                              lg:h-[calc(100vh-100px)] transition-all duration-300">
                
                <div>
                  {/* Image Container */}
                  <div className="relative w-full aspect-[4/4.5] rounded-[30px] overflow-hidden mb-6 bg-[#222]">
                    <img 
                      src="src/assets/shruti.jpg" 
                      alt="Shruti Shinde"
                      /* 1. Added 'grayscale' as default
                        2. Added 'group-hover:grayscale-0' to bring back color
                        3. Added 'transition-all duration-500' for a smooth fade */
                      className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 ease-in-out" 
                    />
                  </div>

                  {/* Identity Details */}
                  <h2 className="text-2xl font-bold uppercase mb-2 text-white">Shruti Shinde</h2>
                  <p className="text-[11px] opacity-60 uppercase mb-6 tracking-widest text-white">
                    Data Analyst & Web Developer
                  </p>

                  {/* Social Icons */}
                  <div className="flex justify-center gap-6 opacity-50 text-white">
                    <a href="https://www.linkedin.com/in/shruti-shinde-718117221/" target="_blank" rel="noopener noreferrer">
                      <Linkedin size={20} className="cursor-pointer hover:opacity-100 transition-opacity" />
                    </a>
                    <a href="https://github.com/Shruti19032005" target="_blank" rel="noopener noreferrer">
                      <Github size={20} className="cursor-pointer hover:opacity-100 transition-opacity" />
                    </a>

                  </div>
                </div>

                {/* Button Section */}
                <div className="mt-auto pt-6 flex flex-col items-center"> 
                  <button 
                    onClick={() => scrollToSection('contact')}
                    className="flex justify-center px-6 py-4 bg-purple-600 hover:bg-purple-500 text-white font-bold rounded-2xl transition-all shadow-lg text-xs uppercase tracking-widest cursor-pointer"
                  >
                    Let's Talk
                  </button>
                </div>
                
              </div>
            </div>
          </aside>
          <div className="lg:col-span-8">
            <header className="mb-20">
              <h1 className="text-[5vw] lg:text-[5.5vw] leading-[1.05] font-medium tracking-tighter mb-4">Transforming Raw Data into <span className="text-purple-500 italic font-serif">Actionable Insights</span></h1>
              <p className="text-xl opacity-50 max-w-5xl font-light mb-8 leading-relaxed">A data-driven professional focused on analyzing, visualizing, and interpreting data to support informed decision-making. Proficient in Python, SQL, Power BI, and exploratory analysis, with experience transforming complex datasets into actionable insights and delivering them through dashboards and web-based analytical tools.</p>
              <div className="flex flex-wrap gap-12 border-y border-white/5 py-11">
                <div><p className="text-5xl font-bold mb-2">+5 </p><p className="text-[11px] uppercase opacity-40">Project Completed</p></div>
                <div><p className="text-5xl font-bold mb-2 text-purple-500">+6 Mon</p><p className="text-[11px] uppercase opacity-40">Internship Experience</p></div>
                <div><p className="text-5xl font-bold mb-2">+4 </p><p className="text-[11px] uppercase opacity-40">certifications</p></div>
              </div>
            </header>

            <section id="experience" className="mb-36 scroll-mt-24">
              <h2 className="text-6xl font-medium tracking-tighter mb-20">Industry <span className="text-purple-500 italic font-serif">Experience</span></h2>
              <div className="space-y-14">
                {EXPERIENCE.map((exp, i) => (
                  <div key={i} className={`bg-[#161616] border border-white/5 rounded-[32px] overflow-hidden transition-all ${openExp === i ? 'border-purple-500/40' : ''}`}>
                    <button onClick={() => setOpenExp(openExp === i ? null : i)} className="w-full p-8 flex items-center justify-between text-left group">
                      <div className="flex gap-10 items-center"><span className="text-xs font-mono opacity-30">0{i + 1}</span><div><h3 className="text-2xl font-medium group-hover:text-purple-500">{exp.company}</h3><p className="text-sm opacity-40 uppercase tracking-widest mt-1">{exp.role} • {exp.period}</p></div></div>
                      <ChevronDown size={20} className={`transition-transform duration-500 ${openExp === i ? 'rotate-180' : ''}`} />
                    </button>
                    <AnimatePresence>{openExp === i && (<motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="px-24 pb-12"><p className="text-xl text-white/70 mb-8 italic">"{exp.summary}"</p><ul className="space-y-4">{exp.details.map((d, di) => (<li key={di} className="flex gap-4 text-white/50 leading-relaxed"><span className="text-purple-500 mt-1.5">•</span>{d}</li>))}</ul></motion.div>)}</AnimatePresence>
                  </div>
                ))}
              </div>
            </section>

            <section id="projects" className="mb-20 scroll-mt-24">
              <h2 className="text-6xl font-medium tracking-tighter mb-16">Recent <span className="text-purple-500 italic font-serif">Projects</span></h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                {PROJECTS.map((p) => (
                  <div key={p.id} onClick={() => setSelectedProject(p)} className="group bg-[#161616] border border-white/5 rounded-[28px] overflow-hidden cursor-pointer hover:border-purple-500/30 transition-all shadow-lg max-w-sm">
                    <div className="aspect-[16/9] m-3 overflow-hidden rounded-[20px] relative">
                      <img src={p.image} className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700" loading="lazy" />
                      <div className="absolute top-3 right-3 p-1.5 bg-black/50 backdrop-blur-md rounded-full opacity-0 group-hover:opacity-100 transition-all">
                        <ArrowUpRight size={14} className="text-white" />
                      </div>
                    </div>
                    <div className="px-6 pb-6">
                      <h3 className="text-xl font-medium mb-1 truncate">{p.title}</h3>
                      <p className="text-[9px] opacity-40 uppercase font-mono tracking-[0.4em] group-hover:opacity-100 group-hover:text-purple-500 transition-all duration-300">{p.category}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section id="skills" className="mb-20 scroll-mt-24">
              <h2 className="text-6xl font-medium tracking-tighter mb-14">Skills <span className="text-purple-500 italic font-serif">Catalog</span></h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
                {SKILLS_MATRIX.map((group, idx) => (
                  <div key={idx} className="bg-[#161616] border border-white/5 p-8 rounded-[32px] hover:border-purple-500/20 transition-all">
                    <h3 className="text-purple-500 font-mono text-[15px] uppercase tracking-[0.3em] mb-6 border-b border-white/5 pb-4">{group.category}</h3>
                    <div className="flex flex-wrap gap-2">
                      {group.items.map((item, i) => (
                        <span key={i} className="px-3 py-1.5 bg-white/5 border border-white/5 rounded-lg text-xs font-light text-white/60 hover:text-white hover:bg-purple-600/20 transition-all">
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
              <h2 className="text-6xl font-medium tracking-tighter mb-12">Tech <span className="text-purple-500 italic font-serif">ToolBox</span></h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {SKILLS.map((skill, i) => (
                  <motion.div key={i} onClick={() => setSelectedSkill(skill)} whileHover={{ scale: 1.02 }} className="flex items-center justify-between p-6 bg-[#161616] border border-white/5 rounded-2xl cursor-pointer group hover:border-purple-500 transition-all">
                    <div className="flex items-center gap-6">
                      <div className="w-12 h-12 flex items-center justify-center bg-white/5 rounded-xl p-2"><img src={skill.logo} className="w-full h-full object-contain filter grayscale group-hover:grayscale-0 transition-all" loading="lazy" /></div>
                      <div><h3 className="text-lg font-medium">{skill.name}</h3><p className="text-xs opacity-30 uppercase font-mono">View Details</p></div>
                    </div>
                    <ArrowRight size={20} className="opacity-0 group-hover:opacity-100 group-hover:translate-x-2 transition-all text-purple-500" />
                  </motion.div>
                ))}
              </div>
            </section>

            <section id="education" className="mb-20 scroll-mt-24">
              <h2 className="text-6xl font-medium tracking-tighter mb-12">Academic <span className="text-purple-500 italic font-serif">Path</span></h2>
              <div className="space-y-8">
                {EDUCATION.map((edu, i) => (
                  <div key={i} className="bg-[#161616] border border-white/5 p-8 rounded-[32px] hover:border-purple-500/20 transition-all flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div className="flex items-center gap-6">
                      <div className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center">
                        {edu.icon}
                      </div>
                      <div>
                        <h3 className="text-xl font-medium text-white">{edu.degree}</h3>
                        <p className="text-sm opacity-50 mt-1">{edu.institution}</p>
                      </div>
                    </div>
                    <div className="text-left md:text-right flex flex-col gap-1">
                      <span className="text-purple-500 font-mono text-[11px] uppercase tracking-widest">{edu.period}</span>
                      <span className="text-lg font-bold text-white/80">{edu.score}</span>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section className="mb-20">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6">
                <div>
                  <h2 className="text-6xl font-medium tracking-tighter">Key <span className="text-purple-500 italic font-serif">Achievements</span></h2>
                  <p className="opacity-40 mt-4 uppercase text-xs tracking-[0.2em] font-mono">Certifications & Virtual Internships</p>
                </div>
                <div className="flex gap-4">
                  <button onClick={prevCert} className="p-4 rounded-full border border-white/10 hover:bg-white/5 hover:border-purple-500/50 transition-all group">
                    <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform text-white/45 hover:text-purple-500" />
                  </button>
                  <button onClick={nextCert} className="p-4 rounded-full border border-white/10 hover:bg-white/5 hover:border-purple-500/50 transition-all group">
                    <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform text-white/45 hover:text-purple-500" />
                  </button>
                </div>
              </div>
              <div className="relative h-[340px] md:h-[280px]">
                <AnimatePresence mode="wait">
                  <motion.div key={certIndex} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="absolute inset-0 bg-[#161616] border border-white/5 rounded-[40px] p-8 md:p-10 flex flex-col md:flex-row items-center gap-8 shadow-2xl">
                    <div className="w-24 h-24 md:w-32 md:h-32 flex-shrink-0 bg-white/5 rounded-3xl p-2 flex items-center ">
                      <img src={ACHIEVEMENTS[certIndex].logo} alt="Org" className="w-full h-full object-contain object-center filter brightness-125" loading="lazy" />
                    </div>
                    <div className="flex-1 text-center md:text-left">
                      <div className="flex items-center justify-center md:justify-start gap-3 mb-3">
                        <span className="text-purple-500 font-mono text-[12px] uppercase tracking-widest">{ACHIEVEMENTS[certIndex].platform}</span>
                        <div className="h-[1px] w-6 bg-white/10"></div>
                        <span className="opacity-40 text-[12px] uppercase tracking-widest">{ACHIEVEMENTS[certIndex].org}</span>
                      </div>
                      <h3 className="text-2xl font-medium mb-3">{ACHIEVEMENTS[certIndex].title}</h3>
                      <p className="text-white/40 leading-relaxed text-sm mb-6 max-w-xl">{ACHIEVEMENTS[certIndex].description}</p>
                      <a href={ACHIEVEMENTS[certIndex].link} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-purple-500 hover:text-purple-300 transition-colors">
                        View Credential <ArrowUpRight size={14} />
                      </a>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </section>
          </div>
        </div>
      </div>

      <footer id="contact" className="bg-[#0f0f0f] border-t border-white/5 scroll-mt-24">
        <div className="max-w-[1400px] mx-auto px-3 py-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
            <div>
              <h2 className="text-6xl font-medium tracking-tighter mb-8 italic">Let's <span className="text-purple-500">Connect</span></h2>
              <p className="text-md opacity-70 mb-8 leading-relaxed">I'm open to entry-level and early-career opportunities, including Data Analyst, Web Developer, and analytics-driven technology roles, where I can apply analytical thinking and hands-on development skills to solve practical business problems. I enjoy working on real-world challenges that require transforming data into insights and translating those insights into reliable, user-focused digital solutions. I am particularly interested in environments that value structured problem-solving, continuous learning, and meaningful impact. Let's connect to explore how I can contribute to your team or collaborate on projects that create measurable value.</p>
              <p className="text-lg opacity-70 mb-8 leading-relaxed">Location: Thane, Maharashtra</p>
            </div>
            <div className="grid grid-cols-1 gap-4 w-[500px]  ">
              <a href="mailto:shruti.shinde@example.com" className="p-6 bg-white/5 rounded-[28px] border border-white/5 hover:border-purple-500/50 transition-all group relative flex flex-col items-center justify-center text-center">
                <div className="absolute top-4 right-4 opacity-20 group-hover:opacity-100 group-hover:text-purple-500 transition-all"><ExternalLink size={12}/></div>
                <div className="text-purple-500 mb-4"><Mail size={20} /></div>
                <p className="text-[10px] opacity-30 uppercase font-bold mb-1 tracking-widest">Email</p>
                <p className="text-base font-medium">shruti.shinde@example.com</p>
              </a>
              <a href="https://www.linkedin.com/in/shruti-shinde-718117221/" target="_blank" rel="noreferrer" className="p-6 bg-white/5 rounded-[28px] border border-white/5 hover:border-purple-500/50 transition-all group relative flex flex-col items-center justify-center text-center">
                <div className="absolute top-4 right-4 opacity-20 group-hover:opacity-100 group-hover:text-purple-500 transition-all"><ExternalLink size={12}/></div>
                <div className="text-purple-500 mb-4"><Linkedin size={20} /></div>
                <p className="text-[10px] opacity-30 uppercase font-bold mb-1 tracking-widest">LinkedIn</p>
                <p className="text-base font-medium">shrutishinde</p>
              </a>
              <a href="https://github.com/Shruti19032005" target="_blank" rel="noreferrer" className="p-6 bg-white/5 rounded-[28px] border border-white/5 hover:border-purple-500/50 transition-all group relative flex flex-col items-center justify-center text-center">
                <div className="absolute top-4 right-4 opacity-20 group-hover:opacity-100 group-hover:text-purple-500 transition-all"><ExternalLink size={12}/></div>
                <div className="text-purple-500 mb-4"><Github size={20} /></div>
                <p className="text-[10px] opacity-30 uppercase font-bold mb-1 tracking-widest">GitHub</p>
                <p className="text-base font-medium">shrutishinde</p>
              </a>
            </div>
          </div>
        </div>
      </footer>

      <AnimatePresence>
        {selectedProject && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }} className="fixed inset-0 z-[100] flex items-center justify-center p-6 backdrop-blur-xl bg-black/80">
            <motion.div initial={{ scale: 0.9, y: 20 }} animate={{ scale: 1, y: 0 }} transition={{ type: "spring", damping: 25, stiffness: 300 }} className="bg-[#161616] border border-white/10 w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-[40px] p-12 relative shadow-2xl">
              <button onClick={() => setSelectedProject(null)} className="absolute top-8 right-8 p-3 hover:bg-white/5 rounded-full transition-all" aria-label="Close modal"><X /></button>
              <span className="text-purple-500 font-mono tracking-widest text-xs uppercase">{selectedProject.category}</span>
              <h2 className="text-4xl font-bold mt-4 mb-8">{selectedProject.title}</h2>

{/* Updated line below */}
<div 
  className="text-sm text-white/60 leading-relaxed mb-12" 
  dangerouslySetInnerHTML={{ __html: selectedProject.fullDescription }} 
/>

<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
  {selectedProject.images.map((img, i) => (
    <img key={i} src={img} className="rounded-3xl w-full aspect-[16/9] object-cover" alt="Project detail" loading="lazy" />
  ))}
</div>
            </motion.div>
          </motion.div>
        )}
        {selectedSkill && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }} className="fixed inset-0 z-[100] flex items-center justify-center p-6 backdrop-blur-xl bg-black/80">
            <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} transition={{ type: "spring", damping: 25, stiffness: 300 }} className="bg-[#161616] border border-white/10 w-full max-w-2xl rounded-[40px] p-12 relative">
              <button onClick={() => setSelectedSkill(null)} className="absolute top-8 right-8 p-3 hover:bg-white/5 rounded-full transition-all" aria-label="Close modal"><X /></button>
              <div className="flex items-center gap-6 mb-10">
                <div className="w-20 h-20 bg-white/5 rounded-3xl p-4 flex items-center justify-center"><img src={selectedSkill.logo} className="w-full h-full object-contain" alt="Skill logo" loading="lazy" /></div>
                <h2 className="text-4xl font-bold">{selectedSkill.name}</h2>
              </div>
              <div className="space-y-8">
                <div><h4 className="text-purple-500 text-xs uppercase tracking-widest mb-3 font-mono">Overview</h4><p className="text-white/60 leading-relaxed">{selectedSkill.overview}</p></div>
                <div><h4 className="text-purple-500 text-xs uppercase tracking-widest mb-3 font-mono">Application</h4><p className="text-white/60 leading-relaxed">{selectedSkill.usage}</p></div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function SocialBox({ icon, label, link, username }) {
  return (
    <a href={link} target="_blank" rel="noreferrer" className="p-8 bg-white/5 rounded-[32px] border border-white/5 hover:border-purple-500/50 transition-all group relative">
      <div className="absolute top-6 right-6 opacity-20 group-hover:opacity-100 group-hover:text-purple-500 transition-all"><ExternalLink size={14}/></div>
      <div className="text-purple-500 mb-6">{icon}</div>
      <p className="text-[10px] opacity-30 uppercase font-bold mb-1 tracking-widest">{label}</p>
      <p className="text-lg font-medium">{username}</p>
    </a>
  );
}