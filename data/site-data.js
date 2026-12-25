/**
 * Centralized portfolio data store for Rishikesh Battarusetty.
 *
 * Adding a new project, experience role, or certification later only requires
 * appending an object to the relevant array below.
 *
 * Privacy rules enforced:
 * - No phone number or home address.
 * - Pace Mayo work described at a high level only.
 */

window.SITE_DATA = {
  profile: {
    name: 'Rishikesh Battarusetty',
    initials: 'RB',
    headline: 'Computer Science student at UIC (AI & Software Engineering) | AI/ML research | Full-stack developer',
    location: 'Chicago area, IL',
    email: 'battarusettyrishikesh@gmail.com',
    linkedin: 'https://www.linkedin.com/in/rishikesh-battarusetty-60574a294',
    github: 'https://github.com/Rishikesh-14-2008',
    aboutParagraphs: [
      'First-year Computer Science student at the University of Illinois Chicago concentrating in Artificial Intelligence and Software Engineering. I build full-stack web applications and work on AI/ML research, including a computer vision project that helps make live events more accessible for people who are Deaf or hard of hearing.',
      'I enjoy turning a real problem into working software and learning from the people around me. I have also taught coding and robotics to K-14 students, which taught me to explain technical ideas clearly.'
    ],
    currentFocus: [
      'SignBridge',
      'UIC AI/ML research',
      'Backend work at Pace Mayo',
      'Building skills in cloud (AWS) and databases (SQL)'
    ]
  },

  education: [
    {
      school: 'University of Illinois Chicago (UIC)',
      location: 'Chicago, IL',
      degree: 'B.S. Computer Science',
      concentrations: 'Concentrations in Artificial Intelligence and Software Engineering',
      timeline: 'Expected May 2029 (accelerated)',
      details: [
        'Relevant coursework: CS 141 Program Design II (C++), CS 151 Mathematical Foundations of Computing, Calculus (in progress).'
      ]
    },
    {
      school: 'Adlai E. Stevenson High School',
      location: 'Lincolnshire, IL',
      degree: 'High School Diploma, Gold Honor Roll',
      concentrations: '',
      timeline: 'May 2026',
      details: [
        'Completed a C++ course for college credit at a community college (Summer 2024).'
      ]
    }
  ],

  skills: [
    {
      category: 'Languages',
      items: ['Python', 'Java', 'JavaScript', 'TypeScript', 'C++', 'C', 'SQL (PostgreSQL)', 'HTML/CSS']
    },
    {
      category: 'Web & APIs',
      items: ['React', 'Next.js', 'Express', 'REST APIs']
    },
    {
      category: 'AI / ML',
      items: ['OpenCV', 'Computer vision & deep learning pipelines', 'NLP', 'Generative AI tools (Claude, Gemini)']
    },
    {
      category: 'Cloud & DevOps',
      items: ['AWS', 'Oracle Cloud Infrastructure (OCI)', 'Supabase', 'CI/CD pipelines', 'Git', 'GitHub', 'VS Code']
    }
  ],

  experience: [
    {
      id: 'pace-mayo',
      role: 'Web Development Intern',
      organization: 'Pace Mayo LLC (Remote)',
      dates: 'December 2026 – Present',
      current: true,
      category: 'engineering',
      categoryLabel: 'Engineering',
      bullets: [
        'Contribute to the backend of a production internal project-management dashboard built with React, TypeScript, Express, and Supabase (PostgreSQL).',
        'Work with Supabase Auth, SQL migrations, and the API layer, using logs and schema comparisons.',
        'Collaborate with a distributed team on GitHub and review API authentication and data-privacy constraints for a planned document and transcription integration.'
      ],
      note: 'Described at a high level to respect company confidentiality.'
    },
    {
      id: 'uic-research',
      role: 'AI/ML Research',
      organization: 'University of Illinois Chicago (UIC)',
      dates: '2026 – Present',
      current: true,
      category: 'research',
      categoryLabel: 'Research',
      bullets: [
        'Conducting AI and machine learning research with Prof. Jack Bandy on SignBridge, a computer vision pipeline that translates video into real-time American Sign Language gestures.',
        'Applying research findings to improve the pipeline, built in Python and OpenCV.'
      ]
    },
    {
      id: 'hedgehog-help',
      role: 'AI Project Contributor (Freelance)',
      organization: 'Hedgehog Help',
      dates: 'October 2026 – Present',
      current: true,
      category: 'engineering',
      categoryLabel: 'Engineering',
      bullets: [
        'Complete AI projects assigned by the company.'
      ]
    },
    {
      id: 'tcs-lcia',
      role: 'Product Development Intern',
      organization: 'LCIA, Tata Consultancy Services (TCS)',
      dates: 'June 2025 – August 2025',
      current: false,
      category: 'engineering',
      categoryLabel: 'Engineering',
      bullets: [
        'Co-led a cross-functional team through an 8-week product lifecycle to design and build a full-stack fitness application.',
        'Delivered a live technical demo to stakeholders, presenting design decisions and engineering trade-offs.'
      ]
    },
    {
      id: 'iit-research',
      role: 'Research Intern',
      organization: 'Illinois Institute of Technology (IIT)',
      dates: 'July 2025 – August 2025',
      current: false,
      category: 'research',
      categoryLabel: 'Research',
      bullets: [
        'Collaborated with faculty and graduate researchers on cybersecurity research involving LLM capabilities and vulnerabilities.',
        'Contributed to literature evaluations, data analysis, and technical design frameworks for active lab research.'
      ]
    },
    {
      id: 'coding-instructor',
      role: 'Coding & Robotics Instructor',
      organization: 'RoboThink, CodeAdvantage, Code Ninjas',
      dates: 'April 2024 – February 2026',
      current: false,
      category: 'teaching',
      categoryLabel: 'Teaching',
      bullets: [
        'Designed and led workshops in robotics, web programming, and object-oriented fundamentals for K-14 students across three organizations.',
        'Facilitated live problem-solving sessions, adjusting pacing in real time to keep every learner engaged.'
      ]
    }
  ],

  flagshipProject: {
    id: 'signbridge',
    title: 'SignBridge',
    subtitle: 'AI Computer Vision Sign Language Translation',
    badge: 'Flagship Project',
    dates: 'June 2026 – Present',
    summary: 'A computer vision pipeline that translates video into real-time American Sign Language gestures for the Deaf and hard of hearing community.',
    whyIBuiltIt: "I started with a real need, not a technology. Many people who have trouble hearing can't get the full experience at live events like comedy shows. SignBridge is meant to bring that experience closer to what everyone else gets.",
    stack: ['Python', 'OpenCV', 'TypeScript', 'Next.js'],
    highlights: [
      'Built in Python and OpenCV, with TypeScript and Next.js in the stack.',
      'Researched with Prof. Jack Bandy at UIC, using test results to improve the pipeline.',
      'I use generative AI tools while building and treat their output as a draft: I run and test it before I trust it.'
    ],
    pipelineStages: [
      {
        step: '01',
        name: 'Video Input',
        tech: 'Live event video stream',
        detail: 'Starts with incoming video content from live settings, designed with accessibility for Deaf and hard of hearing audiences in mind.'
      },
      {
        step: '02',
        name: 'Computer Vision Processing',
        tech: 'Python · OpenCV',
        detail: 'Core pipeline built in Python and OpenCV to process video frames and support real-time gesture translation.'
      },
      {
        step: '03',
        name: 'Research-Driven Iteration',
        tech: 'UIC AI/ML Research',
        detail: 'Conducted with Prof. Jack Bandy at UIC, using test results and research findings to evaluate and refine the pipeline.'
      },
      {
        step: '04',
        name: 'ASL Gesture Output',
        tech: 'TypeScript · Next.js',
        detail: 'Translates video into real-time American Sign Language gestures with TypeScript and Next.js in the application stack.'
      }
    ],
    roadmap: [
      { step: '01', title: 'Submit for research', note: 'Planned milestone' },
      { step: '02', title: 'App Store release', note: 'Planned milestone' },
      { step: '03', title: 'Chrome extension', note: 'Planned milestone' },
      { step: '04', title: 'Pitch to companies', note: 'Planned milestone' }
    ]
  },

  /**
   * Additional projects list.
   * To add a new project later, append an object with:
   * { id, title, subtitle, dates, summary, stack: [], highlights: [], link: '' }
   */
  projects: [
    {
      id: 'money-mentor',
      title: 'Money Mentor',
      subtitle: 'HS Hacks 2025',
      dates: '2025',
      summary: 'Gamified stock and investing education web app.',
      stack: ['Web App', 'Hackathon Project'],
      highlights: [
        'Built for HS Hacks 2025 to make learning about stocks and investing interactive and approachable.'
      ]
    }
  ],

  certifications: [
    {
      title: 'Oracle Cloud Infrastructure 2024 Generative AI Certified Professional',
      issuer: 'Oracle Cloud Infrastructure (OCI)',
      category: 'ai-cloud',
      categoryLabel: 'AI & Cloud'
    },
    {
      title: 'GenCyber Cybersecurity',
      issuer: 'Illinois Institute of Technology (IIT)',
      category: 'security',
      categoryLabel: 'Security'
    },
    {
      title: 'Anthropic Claude 101 and AI Fluency',
      issuer: 'Anthropic',
      category: 'ai-cloud',
      categoryLabel: 'AI & GenAI'
    },
    {
      title: 'IBM Foundations and Ethical Considerations for Generative AI',
      issuer: 'IBM',
      category: 'ai-cloud',
      categoryLabel: 'AI & Ethics'
    },
    {
      title: 'Google/Coursera Python',
      issuer: 'Google / Coursera',
      category: 'programming',
      categoryLabel: 'Programming'
    }
  ],

  learningAndHonors: [
    {
      title: '2nd Place County Award — SARC High School Research Competition',
      meta: 'Award · 2024',
      description: 'Recognized at the county level for student research.'
    },
    {
      title: 'Cohere Labs ML Summer School 2026',
      meta: 'Learning · 2026',
      description: 'Attended the Cohere Labs ML Summer School 2026.'
    },
    {
      title: 'ChicagoNext Summit',
      meta: 'Community & Learning',
      description: 'Attended the ChicagoNext Summit.'
    },
    {
      title: 'Regular Hackathon Participant',
      meta: 'HS Hacks 2025 · SHS Hackathon 2024',
      description: 'Participated in HS Hacks 2025 and SHS Hackathon 2024.'
    }
  ],

  languages: [
    { name: 'English', level: 'Native' },
    { name: 'Telugu', level: 'Fluent' },
    { name: 'Spanish', level: 'Conversational' }
  ]
};
