export const CVLink = "https://drive.google.com/drive/folders/1QpeGCmvBK6isaRbg_bXYnJk6-grW39bU?usp=sharing"

export interface EducationItem {
    name: string;
    period: string;
    location: string;
    specifics: string[];
}

export interface ExperienceItem {
    position: string;
    company: string;
    link?: string;
    period: string;
    location: string;
    specifics: string[];
}

export interface HonorItem {
    name: string;
    period: string;
    what: string;
}

export const educationList: EducationItem[] = [
    {
        name: "Ulsan National Institute of Science and Technology (UNIST)",
        period: "Sep 2019 - Feb 2024",
        location: "Ulsan, South Korea",
        specifics: [
            "Bachelor of Science in Computer Science",
            "Relevant coursework: Computer Networks, Software Engineering, Compiler Design, Data Structures & Algorithms, Computer Security, Deep Learning",
            "Leave of Absence: Sep 2020 - Feb 2021"
        ]
    },
    {
        name: "Bilim Innovation high school",
        period: "Sep 2014 - Jun 2019",
        location: "Astana, Kazakhstan",
        specifics: [
            "High School Diploma",
            "Valedictorian",
            "Focused on Biology and Chemistry",
        ]
    },
]

export const honorsList: HonorItem[] = [
    {
        name: "UNIST Dream Scholarship",
        period: "2019-2024",
        what: "Full tuition scholarship with a monthly stipend"
    },
    {
        name: "Silver Medal",
        period: "2019",
        what: "International Mendel Olympiad in Biology"
    },
    {
        name: "Bronze Medal",
        period: "2019",
        what: "National Biology Olympiad"
    },
    {
        name: "El Maqtanyshy (Pride of the Nation)",
        period: "2019",
        what: "Ministry of Education and Science of Kazakhstan"
    },
    {
        name: "Gold Medal",
        period: "2018",
        what: "International Mendel Olympiad in Biology"
    },
    {
        name: "National Olympiad Team Member",
        period: "2018",
        what: "Ranked 7th in Kazakhstan"
    },
    {
        name: "Gold Medal",
        period: "2018",
        what: "National Biology Olympiad"
    },
    {
        name: "National Olympiad Team Member",
        period: "2017",
        what: "Ranked 10th in Kazakhstan"
    },
    {
        name: "Gold Medal",
        period: "2017",
        what: "National Biology Olympiad"
    },
    {
        name: "Silver Medal",
        period: "2016",
        what: "Katev Science Olympiad in Biology"
    },
    {
        name: "Bronze Medal",
        period: "2016",
        what: "Regional Olympiad in Biology"
    }
]

export const experienceList: ExperienceItem[] = [
    {
        position: "Software Engineer",
        company: "OnSquare",
        link: "https://o-n2.com/",
        period: "Feb 2024 - Present",
        location: "Seoul, South Korea",
        specifics: [
            "Performance Optimization: Optimized audio visualization with a C++/WebAssembly SIMD compute kernel, improving render speed by 50% and eliminating UI stalls when processing large files.",
            "Type System & Scalable Architecture: Designed and implemented a core type system for user-defined, composable data models, integrating AWS DynamoDB and S3 for persistent storage and Redis caching for high-read workloads.",
            "Scalability: Reduced API overhead by 80% for a 30M+ user application through in-memory caching of high-read data.",
            "Atomic Operations: Consolidated multi-step workflows into transactional batch operations, using scoped in-memory caching to maintain consistent state and prevent partial failures.",
            "Real-Time Collaboration: Built WebSocket-based collaboration features that batch frequent user actions to reduce server load, with heartbeat-based session management and locking to prevent conflicting edits.",
            "AI Integration: Integrated LLMs and generative AI tools into product workflows, providing a unified interface for both cloud-based and on-device inference.",
            "Technologies: Scala, Java, TypeScript, C++, Node.js, AWS, ZIO, Socket.IO"
        ]
    },
    {
        position: "Research & Development Intern",
        company: "Center for Algorithmic and Robotized Synthesis, IBS",
        link: "https://www.ibs.re.kr/eng/sub02_06_01.do",
        period: "Sep 2023 - Jan 2024",
        location: "Ulsan, South Korea",
        specifics: [
            "Parallel Computing: Parallelized molecular-dynamics data pipelines using process-level concurrency and IPC, reducing computation time by 60% across 5,000+ simulation and crystal-structure datasets.",
            "Data Analysis: Automated the processing and analysis of 5,000+ data points from molecular-dynamics simulations and experimental crystal structures using SciPy, evaluating the performance of Elastic Network Models (ENM).",
            "Algorithm Development: Co-designed an algorithm for predicting protein movement properties, improving the accuracy and efficiency of molecular simulations.",
            "Technical Communication: Hosted weekly seminars on protein dynamics and graph theory.",
            "Technologies: Python, Pandas, Linux, multiprocessing."
        ]
    },
    {
        position: "Software Engineer Intern",
        company: "OnSquare",
        link: "https://o-n2.com/",
        period: "Jun 2023 - Aug 2023",
        location: "Seoul, South Korea",
        specifics: [
            "AI Chatbot Integration: Integrated an AI chatbot into the existing chat system, enhancing user interactions and engagement.",
            "Cross-Browser UI: Developed a responsive user interface using TypeScript and RE:DOM, ensuring consistent functionality across major browsers and screen sizes.",
            "Virtual File System: Developed a browser-based virtual file system that simulates an organized data structure within the web environment.",
            "Technologies: TypeScript, RE:DOM, Node.js, HTML, CSS."
        ]
    },
    {
        position: "Teaching Assistant",
        company: "Ulsan National Institute of Science and Technology",
        period: "Feb 2023 - Jun 2023",
        location: "Ulsan, South Korea",
        specifics: [
            "Assisted in the development of course materials for the Artificial Intelligence Programming (AIP1) course.",
            "Conducted weekly lab sessions, providing guidance on Python programming.",
            "Graded assignments and provided feedback to students on their projects.",
            "Hosted office hours to assist students with their questions and concerns."
        ]
    },
    {
        position: "Research Intern",
        company: "Lab of Software (LOFT)",
        link: "https://cse.unist.ac.kr/eng/laboratory/",
        period: "Feb 2023 - May 2023",
        location: "Ulsan, South Korea",
        specifics: [
            "Learned about the hot patching technique and its applications in software engineering.",
            "Participated in the development of a hot patching system for Python applications."
        ]
    },
    {
        position: "Research Intern",
        company: "Applied Cryptography Lab",
        link: "https://cse.unist.ac.kr/eng/laboratory/",
        period: "Mar 2021 - Aug 2021",
        location: "Ulsan, South Korea",
        specifics: [
            "Optimized key formation efficiency and developed design documents for ring-based cryptographic systems.",
            "Maintained weekly seminars on Homomorphic Encryption and cryptography.",
        ]
    }
]
