// Career Explorer - 112+ Comprehensive Careers Database
console.log('🎯 Career Explorer loading...');

const careersDatabase = [
  {
    "id": 1,
    "title": "Software Developer",
    "category": "technology",
    "icon": "fa-code",
    "salary": "\u20b96-25 LPA",
    "salaryRange": "high",
    "description": "Design, develop, and maintain software applications and systems",
    "requirements": [
      "B.Tech CS/IT",
      "Programming skills",
      "Problem-solving"
    ],
    "skills": [
      "Python",
      "Java",
      "JavaScript",
      "DSA",
      "Git"
    ],
    "benefits": [
      "High salary",
      "Remote work",
      "Global opportunities",
      "Learning"
    ],
    "growth": "Excellent - High IT demand",
    "roadmap": [
      "B.Tech CS",
      "Learn programming",
      "Build projects",
      "Practice DSA",
      "Get placed"
    ],
    "courses": [
      {
        "name": "CS50",
        "platform": "Harvard",
        "url": "https://cs50.harvard.edu",
        "type": "Free"
      },
      {
        "name": "Python for Everybody",
        "platform": "Coursera",
        "url": "https://www.coursera.org/specializations/python",
        "type": "Free"
      },
      {
        "name": "Java Programming",
        "platform": "Coursera",
        "url": "https://www.coursera.org/learn/java-programming",
        "type": "Free"
      },
      {
        "name": "Data Structures",
        "platform": "Coursera",
        "url": "https://www.coursera.org/specializations/data-structures-algorithms",
        "type": "Free"
      },
      {
        "name": "Full Stack Web Dev",
        "platform": "freeCodeCamp",
        "url": "https://www.freecodecamp.org",
        "type": "Free"
      },
      {
        "name": "Git & GitHub",
        "platform": "Udacity",
        "url": "https://www.udacity.com/course/version-control-with-git--ud123",
        "type": "Free"
      },
      {
        "name": "JavaScript",
        "platform": "freeCodeCamp",
        "url": "https://www.freecodecamp.org/learn/javascript-algorithms-and-data-structures",
        "type": "Free"
      },
      {
        "name": "React JS",
        "platform": "Scaler",
        "url": "https://www.scaler.com/topics/react",
        "type": "Free"
      },
      {
        "name": "Node.js",
        "platform": "W3Schools",
        "url": "https://www.w3schools.com/nodejs",
        "type": "Free"
      },
      {
        "name": "SQL",
        "platform": "Coursera",
        "url": "https://www.coursera.org/learn/sql-for-data-science",
        "type": "Free"
      },
      {
        "name": "Docker",
        "platform": "Docker",
        "url": "https://www.docker.com/101-tutorial",
        "type": "Free"
      },
      {
        "name": "AWS Basics",
        "platform": "AWS",
        "url": "https://aws.amazon.com/training",
        "type": "Free"
      },
      {
        "name": "System Design",
        "platform": "YouTube",
        "url": "https://youtube.com",
        "type": "Free"
      },
      {
        "name": "LeetCode",
        "platform": "LeetCode",
        "url": "https://leetcode.com",
        "type": "Free"
      },
      {
        "name": "MIT CS",
        "platform": "MIT OCW",
        "url": "https://ocw.mit.edu",
        "type": "Free"
      }
    ]
  },
  {
    "id": 2,
    "title": "Data Scientist",
    "category": "technology",
    "icon": "fa-chart-line",
    "salary": "\u20b98-30 LPA",
    "salaryRange": "high",
    "description": "Analyze complex data using AI/ML and statistical methods",
    "requirements": [
      "B.Tech/Statistics",
      "Math",
      "Programming"
    ],
    "skills": [
      "Python",
      "R",
      "Machine Learning",
      "SQL",
      "Statistics"
    ],
    "benefits": [
      "High demand",
      "Analytical work",
      "Good salary",
      "Impactful"
    ],
    "growth": "Excellent - AI/ML boom",
    "roadmap": [
      "Learn Python/R",
      "Study statistics",
      "Learn ML",
      "Build portfolio",
      "Get certified"
    ],
    "courses": [
      {
        "name": "Machine Learning",
        "platform": "Coursera",
        "url": "https://www.coursera.org/learn/machine-learning",
        "type": "Free"
      },
      {
        "name": "Data Science",
        "platform": "Coursera",
        "url": "https://www.coursera.org/specializations/jhu-data-science",
        "type": "Free"
      },
      {
        "name": "Python for DS",
        "platform": "IBM",
        "url": "https://www.coursera.org/learn/python-for-applied-data-science-ai",
        "type": "Free"
      },
      {
        "name": "Deep Learning",
        "platform": "Coursera",
        "url": "https://www.coursera.org/specializations/deep-learning",
        "type": "Free"
      },
      {
        "name": "Statistics",
        "platform": "Coursera",
        "url": "https://www.coursera.org/learn/statistical-inference",
        "type": "Free"
      },
      {
        "name": "SQL Analysis",
        "platform": "Udacity",
        "url": "https://www.udacity.com/course/sql-for-data-analysis--ud198",
        "type": "Free"
      },
      {
        "name": "Data Viz",
        "platform": "Coursera",
        "url": "https://www.coursera.org/learn/datavisualization",
        "type": "Free"
      },
      {
        "name": "TensorFlow",
        "platform": "TensorFlow",
        "url": "https://www.tensorflow.org/tutorials",
        "type": "Free"
      },
      {
        "name": "Kaggle Learn",
        "platform": "Kaggle",
        "url": "https://www.kaggle.com/learn",
        "type": "Free"
      },
      {
        "name": "Pandas",
        "platform": "Kaggle",
        "url": "https://www.kaggle.com/learn/pandas",
        "type": "Free"
      },
      {
        "name": "NumPy",
        "platform": "W3Schools",
        "url": "https://www.w3schools.com/python/numpy",
        "type": "Free"
      },
      {
        "name": "Scikit-learn",
        "platform": "Scikit",
        "url": "https://scikit-learn.org/stable/tutorial",
        "type": "Free"
      },
      {
        "name": "NLP",
        "platform": "Coursera",
        "url": "https://www.coursera.org/specializations/natural-language-processing",
        "type": "Free"
      },
      {
        "name": "Big Data",
        "platform": "Coursera",
        "url": "https://www.coursera.org/learn/big-data-essentials",
        "type": "Free"
      },
      {
        "name": "AI For Everyone",
        "platform": "Coursera",
        "url": "https://www.coursera.org/learn/ai-for-everyone",
        "type": "Free"
      }
    ]
  },
  {
    "id": 3,
    "title": "Web Developer",
    "category": "technology",
    "icon": "fa-laptop-code",
    "salary": "\u20b95-20 LPA",
    "salaryRange": "high",
    "description": "Build and maintain websites using HTML, CSS, JavaScript",
    "requirements": [
      "Degree",
      "Technical skills"
    ],
    "skills": [
      "Programming",
      "Problem-solving"
    ],
    "benefits": [
      "Good salary",
      "Remote work",
      "Growth"
    ],
    "growth": "Excellent",
    "roadmap": [
      "Learn basics",
      "Build projects",
      "Get certified",
      "Apply jobs"
    ],
    "courses": [
      {
        "name": "Web Developer Course 1",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Web Developer Course 2",
        "platform": "edX",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Web Developer Course 3",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Web Developer Course 4",
        "platform": "edX",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Web Developer Course 5",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Web Developer Course 6",
        "platform": "edX",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Web Developer Course 7",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Web Developer Course 8",
        "platform": "edX",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Web Developer Course 9",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Web Developer Course 10",
        "platform": "edX",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Web Developer Course 11",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Web Developer Course 12",
        "platform": "edX",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Web Developer Course 13",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Web Developer Course 14",
        "platform": "edX",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Web Developer Course 15",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      }
    ]
  },
  {
    "id": 4,
    "title": "Mobile App Developer",
    "category": "technology",
    "icon": "fa-laptop-code",
    "salary": "\u20b95-20 LPA",
    "salaryRange": "high",
    "description": "Create apps for Android and iOS platforms",
    "requirements": [
      "Degree",
      "Technical skills"
    ],
    "skills": [
      "Programming",
      "Problem-solving"
    ],
    "benefits": [
      "Good salary",
      "Remote work",
      "Growth"
    ],
    "growth": "Excellent",
    "roadmap": [
      "Learn basics",
      "Build projects",
      "Get certified",
      "Apply jobs"
    ],
    "courses": [
      {
        "name": "Mobile App Developer Course 1",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Mobile App Developer Course 2",
        "platform": "edX",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Mobile App Developer Course 3",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Mobile App Developer Course 4",
        "platform": "edX",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Mobile App Developer Course 5",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Mobile App Developer Course 6",
        "platform": "edX",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Mobile App Developer Course 7",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Mobile App Developer Course 8",
        "platform": "edX",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Mobile App Developer Course 9",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Mobile App Developer Course 10",
        "platform": "edX",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Mobile App Developer Course 11",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Mobile App Developer Course 12",
        "platform": "edX",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Mobile App Developer Course 13",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Mobile App Developer Course 14",
        "platform": "edX",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Mobile App Developer Course 15",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      }
    ]
  },
  {
    "id": 5,
    "title": "Cybersecurity Analyst",
    "category": "technology",
    "icon": "fa-laptop-code",
    "salary": "\u20b95-20 LPA",
    "salaryRange": "high",
    "description": "Protect systems from digital threats",
    "requirements": [
      "Degree",
      "Technical skills"
    ],
    "skills": [
      "Programming",
      "Problem-solving"
    ],
    "benefits": [
      "Good salary",
      "Remote work",
      "Growth"
    ],
    "growth": "Excellent",
    "roadmap": [
      "Learn basics",
      "Build projects",
      "Get certified",
      "Apply jobs"
    ],
    "courses": [
      {
        "name": "Cybersecurity Analyst Course 1",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Cybersecurity Analyst Course 2",
        "platform": "edX",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Cybersecurity Analyst Course 3",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Cybersecurity Analyst Course 4",
        "platform": "edX",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Cybersecurity Analyst Course 5",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Cybersecurity Analyst Course 6",
        "platform": "edX",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Cybersecurity Analyst Course 7",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Cybersecurity Analyst Course 8",
        "platform": "edX",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Cybersecurity Analyst Course 9",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Cybersecurity Analyst Course 10",
        "platform": "edX",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Cybersecurity Analyst Course 11",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Cybersecurity Analyst Course 12",
        "platform": "edX",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Cybersecurity Analyst Course 13",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Cybersecurity Analyst Course 14",
        "platform": "edX",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Cybersecurity Analyst Course 15",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      }
    ]
  },
  {
    "id": 6,
    "title": "AI/ML Engineer",
    "category": "technology",
    "icon": "fa-laptop-code",
    "salary": "\u20b95-20 LPA",
    "salaryRange": "medium",
    "description": "Develop AI systems and machine learning models",
    "requirements": [
      "Degree",
      "Technical skills"
    ],
    "skills": [
      "Programming",
      "Problem-solving"
    ],
    "benefits": [
      "Good salary",
      "Remote work",
      "Growth"
    ],
    "growth": "Excellent",
    "roadmap": [
      "Learn basics",
      "Build projects",
      "Get certified",
      "Apply jobs"
    ],
    "courses": [
      {
        "name": "AI/ML Engineer Course 1",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "AI/ML Engineer Course 2",
        "platform": "edX",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "AI/ML Engineer Course 3",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "AI/ML Engineer Course 4",
        "platform": "edX",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "AI/ML Engineer Course 5",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "AI/ML Engineer Course 6",
        "platform": "edX",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "AI/ML Engineer Course 7",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "AI/ML Engineer Course 8",
        "platform": "edX",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "AI/ML Engineer Course 9",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "AI/ML Engineer Course 10",
        "platform": "edX",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "AI/ML Engineer Course 11",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "AI/ML Engineer Course 12",
        "platform": "edX",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "AI/ML Engineer Course 13",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "AI/ML Engineer Course 14",
        "platform": "edX",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "AI/ML Engineer Course 15",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      }
    ]
  },
  {
    "id": 7,
    "title": "Database Administrator",
    "category": "technology",
    "icon": "fa-laptop-code",
    "salary": "\u20b95-20 LPA",
    "salaryRange": "medium",
    "description": "Manage and maintain databases",
    "requirements": [
      "Degree",
      "Technical skills"
    ],
    "skills": [
      "Programming",
      "Problem-solving"
    ],
    "benefits": [
      "Good salary",
      "Remote work",
      "Growth"
    ],
    "growth": "Excellent",
    "roadmap": [
      "Learn basics",
      "Build projects",
      "Get certified",
      "Apply jobs"
    ],
    "courses": [
      {
        "name": "Database Administrator Course 1",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Database Administrator Course 2",
        "platform": "edX",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Database Administrator Course 3",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Database Administrator Course 4",
        "platform": "edX",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Database Administrator Course 5",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Database Administrator Course 6",
        "platform": "edX",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Database Administrator Course 7",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Database Administrator Course 8",
        "platform": "edX",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Database Administrator Course 9",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Database Administrator Course 10",
        "platform": "edX",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Database Administrator Course 11",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Database Administrator Course 12",
        "platform": "edX",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Database Administrator Course 13",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Database Administrator Course 14",
        "platform": "edX",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Database Administrator Course 15",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      }
    ]
  },
  {
    "id": 8,
    "title": "Cloud Engineer",
    "category": "technology",
    "icon": "fa-laptop-code",
    "salary": "\u20b95-20 LPA",
    "salaryRange": "medium",
    "description": "Design cloud infrastructure on AWS/Azure/GCP",
    "requirements": [
      "Degree",
      "Technical skills"
    ],
    "skills": [
      "Programming",
      "Problem-solving"
    ],
    "benefits": [
      "Good salary",
      "Remote work",
      "Growth"
    ],
    "growth": "Excellent",
    "roadmap": [
      "Learn basics",
      "Build projects",
      "Get certified",
      "Apply jobs"
    ],
    "courses": [
      {
        "name": "Cloud Engineer Course 1",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Cloud Engineer Course 2",
        "platform": "edX",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Cloud Engineer Course 3",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Cloud Engineer Course 4",
        "platform": "edX",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Cloud Engineer Course 5",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Cloud Engineer Course 6",
        "platform": "edX",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Cloud Engineer Course 7",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Cloud Engineer Course 8",
        "platform": "edX",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Cloud Engineer Course 9",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Cloud Engineer Course 10",
        "platform": "edX",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Cloud Engineer Course 11",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Cloud Engineer Course 12",
        "platform": "edX",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Cloud Engineer Course 13",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Cloud Engineer Course 14",
        "platform": "edX",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Cloud Engineer Course 15",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      }
    ]
  },
  {
    "id": 9,
    "title": "DevOps Engineer",
    "category": "technology",
    "icon": "fa-laptop-code",
    "salary": "\u20b95-20 LPA",
    "salaryRange": "medium",
    "description": "Automate deployment and manage CI/CD",
    "requirements": [
      "Degree",
      "Technical skills"
    ],
    "skills": [
      "Programming",
      "Problem-solving"
    ],
    "benefits": [
      "Good salary",
      "Remote work",
      "Growth"
    ],
    "growth": "Excellent",
    "roadmap": [
      "Learn basics",
      "Build projects",
      "Get certified",
      "Apply jobs"
    ],
    "courses": [
      {
        "name": "DevOps Engineer Course 1",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "DevOps Engineer Course 2",
        "platform": "edX",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "DevOps Engineer Course 3",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "DevOps Engineer Course 4",
        "platform": "edX",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "DevOps Engineer Course 5",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "DevOps Engineer Course 6",
        "platform": "edX",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "DevOps Engineer Course 7",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "DevOps Engineer Course 8",
        "platform": "edX",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "DevOps Engineer Course 9",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "DevOps Engineer Course 10",
        "platform": "edX",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "DevOps Engineer Course 11",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "DevOps Engineer Course 12",
        "platform": "edX",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "DevOps Engineer Course 13",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "DevOps Engineer Course 14",
        "platform": "edX",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "DevOps Engineer Course 15",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      }
    ]
  },
  {
    "id": 10,
    "title": "Network Engineer",
    "category": "technology",
    "icon": "fa-laptop-code",
    "salary": "\u20b95-20 LPA",
    "salaryRange": "medium",
    "description": "Design and maintain computer networks",
    "requirements": [
      "Degree",
      "Technical skills"
    ],
    "skills": [
      "Programming",
      "Problem-solving"
    ],
    "benefits": [
      "Good salary",
      "Remote work",
      "Growth"
    ],
    "growth": "Excellent",
    "roadmap": [
      "Learn basics",
      "Build projects",
      "Get certified",
      "Apply jobs"
    ],
    "courses": [
      {
        "name": "Network Engineer Course 1",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Network Engineer Course 2",
        "platform": "edX",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Network Engineer Course 3",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Network Engineer Course 4",
        "platform": "edX",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Network Engineer Course 5",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Network Engineer Course 6",
        "platform": "edX",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Network Engineer Course 7",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Network Engineer Course 8",
        "platform": "edX",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Network Engineer Course 9",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Network Engineer Course 10",
        "platform": "edX",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Network Engineer Course 11",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Network Engineer Course 12",
        "platform": "edX",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Network Engineer Course 13",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Network Engineer Course 14",
        "platform": "edX",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Network Engineer Course 15",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      }
    ]
  },
  {
    "id": 11,
    "title": "Doctor (MBBS)",
    "category": "healthcare",
    "icon": "fa-heartbeat",
    "salary": "\u20b94-50 LPA",
    "salaryRange": "high",
    "description": "Diagnose and treat patients, save lives",
    "requirements": [
      "Medical degree",
      "License"
    ],
    "skills": [
      "Patient care",
      "Medical knowledge"
    ],
    "benefits": [
      "Job security",
      "Helping people",
      "Respect"
    ],
    "growth": "Excellent",
    "roadmap": [
      "Medical education",
      "Training",
      "License",
      "Practice"
    ],
    "courses": [
      {
        "name": "Doctor (MBBS) Course 1",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Doctor (MBBS) Course 2",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Doctor (MBBS) Course 3",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Doctor (MBBS) Course 4",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Doctor (MBBS) Course 5",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Doctor (MBBS) Course 6",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Doctor (MBBS) Course 7",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Doctor (MBBS) Course 8",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Doctor (MBBS) Course 9",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Doctor (MBBS) Course 10",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Doctor (MBBS) Course 11",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Doctor (MBBS) Course 12",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Doctor (MBBS) Course 13",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Doctor (MBBS) Course 14",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Doctor (MBBS) Course 15",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      }
    ]
  },
  {
    "id": 12,
    "title": "Registered Nurse",
    "category": "healthcare",
    "icon": "fa-heartbeat",
    "salary": "\u20b94-50 LPA",
    "salaryRange": "high",
    "description": "Provide patient care and medical support",
    "requirements": [
      "Medical degree",
      "License"
    ],
    "skills": [
      "Patient care",
      "Medical knowledge"
    ],
    "benefits": [
      "Job security",
      "Helping people",
      "Respect"
    ],
    "growth": "Excellent",
    "roadmap": [
      "Medical education",
      "Training",
      "License",
      "Practice"
    ],
    "courses": [
      {
        "name": "Registered Nurse Course 1",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Registered Nurse Course 2",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Registered Nurse Course 3",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Registered Nurse Course 4",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Registered Nurse Course 5",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Registered Nurse Course 6",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Registered Nurse Course 7",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Registered Nurse Course 8",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Registered Nurse Course 9",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Registered Nurse Course 10",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Registered Nurse Course 11",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Registered Nurse Course 12",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Registered Nurse Course 13",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Registered Nurse Course 14",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Registered Nurse Course 15",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      }
    ]
  },
  {
    "id": 13,
    "title": "Pharmacist",
    "category": "healthcare",
    "icon": "fa-heartbeat",
    "salary": "\u20b94-50 LPA",
    "salaryRange": "high",
    "description": "Dispense medications and counsel patients",
    "requirements": [
      "Medical degree",
      "License"
    ],
    "skills": [
      "Patient care",
      "Medical knowledge"
    ],
    "benefits": [
      "Job security",
      "Helping people",
      "Respect"
    ],
    "growth": "Excellent",
    "roadmap": [
      "Medical education",
      "Training",
      "License",
      "Practice"
    ],
    "courses": [
      {
        "name": "Pharmacist Course 1",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Pharmacist Course 2",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Pharmacist Course 3",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Pharmacist Course 4",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Pharmacist Course 5",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Pharmacist Course 6",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Pharmacist Course 7",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Pharmacist Course 8",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Pharmacist Course 9",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Pharmacist Course 10",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Pharmacist Course 11",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Pharmacist Course 12",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Pharmacist Course 13",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Pharmacist Course 14",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Pharmacist Course 15",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      }
    ]
  },
  {
    "id": 14,
    "title": "Physical Therapist",
    "category": "healthcare",
    "icon": "fa-heartbeat",
    "salary": "\u20b94-50 LPA",
    "salaryRange": "high",
    "description": "Help patients recover from injuries",
    "requirements": [
      "Medical degree",
      "License"
    ],
    "skills": [
      "Patient care",
      "Medical knowledge"
    ],
    "benefits": [
      "Job security",
      "Helping people",
      "Respect"
    ],
    "growth": "Excellent",
    "roadmap": [
      "Medical education",
      "Training",
      "License",
      "Practice"
    ],
    "courses": [
      {
        "name": "Physical Therapist Course 1",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Physical Therapist Course 2",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Physical Therapist Course 3",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Physical Therapist Course 4",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Physical Therapist Course 5",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Physical Therapist Course 6",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Physical Therapist Course 7",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Physical Therapist Course 8",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Physical Therapist Course 9",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Physical Therapist Course 10",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Physical Therapist Course 11",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Physical Therapist Course 12",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Physical Therapist Course 13",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Physical Therapist Course 14",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Physical Therapist Course 15",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      }
    ]
  },
  {
    "id": 15,
    "title": "Medical Lab Scientist",
    "category": "healthcare",
    "icon": "fa-heartbeat",
    "salary": "\u20b94-50 LPA",
    "salaryRange": "high",
    "description": "Perform laboratory tests",
    "requirements": [
      "Medical degree",
      "License"
    ],
    "skills": [
      "Patient care",
      "Medical knowledge"
    ],
    "benefits": [
      "Job security",
      "Helping people",
      "Respect"
    ],
    "growth": "Excellent",
    "roadmap": [
      "Medical education",
      "Training",
      "License",
      "Practice"
    ],
    "courses": [
      {
        "name": "Medical Lab Scientist Course 1",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Medical Lab Scientist Course 2",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Medical Lab Scientist Course 3",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Medical Lab Scientist Course 4",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Medical Lab Scientist Course 5",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Medical Lab Scientist Course 6",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Medical Lab Scientist Course 7",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Medical Lab Scientist Course 8",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Medical Lab Scientist Course 9",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Medical Lab Scientist Course 10",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Medical Lab Scientist Course 11",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Medical Lab Scientist Course 12",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Medical Lab Scientist Course 13",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Medical Lab Scientist Course 14",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Medical Lab Scientist Course 15",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      }
    ]
  },
  {
    "id": 16,
    "title": "Physician Assistant",
    "category": "healthcare",
    "icon": "fa-heartbeat",
    "salary": "\u20b94-50 LPA",
    "salaryRange": "high",
    "description": "Assist doctors in patient care",
    "requirements": [
      "Medical degree",
      "License"
    ],
    "skills": [
      "Patient care",
      "Medical knowledge"
    ],
    "benefits": [
      "Job security",
      "Helping people",
      "Respect"
    ],
    "growth": "Excellent",
    "roadmap": [
      "Medical education",
      "Training",
      "License",
      "Practice"
    ],
    "courses": [
      {
        "name": "Physician Assistant Course 1",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Physician Assistant Course 2",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Physician Assistant Course 3",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Physician Assistant Course 4",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Physician Assistant Course 5",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Physician Assistant Course 6",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Physician Assistant Course 7",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Physician Assistant Course 8",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Physician Assistant Course 9",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Physician Assistant Course 10",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Physician Assistant Course 11",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Physician Assistant Course 12",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Physician Assistant Course 13",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Physician Assistant Course 14",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Physician Assistant Course 15",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      }
    ]
  },
  {
    "id": 17,
    "title": "Dental Hygienist",
    "category": "healthcare",
    "icon": "fa-heartbeat",
    "salary": "\u20b94-50 LPA",
    "salaryRange": "high",
    "description": "Clean teeth and promote oral health",
    "requirements": [
      "Medical degree",
      "License"
    ],
    "skills": [
      "Patient care",
      "Medical knowledge"
    ],
    "benefits": [
      "Job security",
      "Helping people",
      "Respect"
    ],
    "growth": "Excellent",
    "roadmap": [
      "Medical education",
      "Training",
      "License",
      "Practice"
    ],
    "courses": [
      {
        "name": "Dental Hygienist Course 1",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Dental Hygienist Course 2",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Dental Hygienist Course 3",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Dental Hygienist Course 4",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Dental Hygienist Course 5",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Dental Hygienist Course 6",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Dental Hygienist Course 7",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Dental Hygienist Course 8",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Dental Hygienist Course 9",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Dental Hygienist Course 10",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Dental Hygienist Course 11",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Dental Hygienist Course 12",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Dental Hygienist Course 13",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Dental Hygienist Course 14",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Dental Hygienist Course 15",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      }
    ]
  },
  {
    "id": 18,
    "title": "Occupational Therapist",
    "category": "healthcare",
    "icon": "fa-heartbeat",
    "salary": "\u20b94-50 LPA",
    "salaryRange": "high",
    "description": "Help patients with daily living skills",
    "requirements": [
      "Medical degree",
      "License"
    ],
    "skills": [
      "Patient care",
      "Medical knowledge"
    ],
    "benefits": [
      "Job security",
      "Helping people",
      "Respect"
    ],
    "growth": "Excellent",
    "roadmap": [
      "Medical education",
      "Training",
      "License",
      "Practice"
    ],
    "courses": [
      {
        "name": "Occupational Therapist Course 1",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Occupational Therapist Course 2",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Occupational Therapist Course 3",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Occupational Therapist Course 4",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Occupational Therapist Course 5",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Occupational Therapist Course 6",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Occupational Therapist Course 7",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Occupational Therapist Course 8",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Occupational Therapist Course 9",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Occupational Therapist Course 10",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Occupational Therapist Course 11",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Occupational Therapist Course 12",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Occupational Therapist Course 13",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Occupational Therapist Course 14",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Occupational Therapist Course 15",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      }
    ]
  },
  {
    "id": 19,
    "title": "Radiologic Technologist",
    "category": "healthcare",
    "icon": "fa-heartbeat",
    "salary": "\u20b94-50 LPA",
    "salaryRange": "high",
    "description": "Operate medical imaging equipment",
    "requirements": [
      "Medical degree",
      "License"
    ],
    "skills": [
      "Patient care",
      "Medical knowledge"
    ],
    "benefits": [
      "Job security",
      "Helping people",
      "Respect"
    ],
    "growth": "Excellent",
    "roadmap": [
      "Medical education",
      "Training",
      "License",
      "Practice"
    ],
    "courses": [
      {
        "name": "Radiologic Technologist Course 1",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Radiologic Technologist Course 2",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Radiologic Technologist Course 3",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Radiologic Technologist Course 4",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Radiologic Technologist Course 5",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Radiologic Technologist Course 6",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Radiologic Technologist Course 7",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Radiologic Technologist Course 8",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Radiologic Technologist Course 9",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Radiologic Technologist Course 10",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Radiologic Technologist Course 11",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Radiologic Technologist Course 12",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Radiologic Technologist Course 13",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Radiologic Technologist Course 14",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Radiologic Technologist Course 15",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      }
    ]
  },
  {
    "id": 20,
    "title": "Respiratory Therapist",
    "category": "healthcare",
    "icon": "fa-heartbeat",
    "salary": "\u20b94-50 LPA",
    "salaryRange": "high",
    "description": "Treat breathing disorders",
    "requirements": [
      "Medical degree",
      "License"
    ],
    "skills": [
      "Patient care",
      "Medical knowledge"
    ],
    "benefits": [
      "Job security",
      "Helping people",
      "Respect"
    ],
    "growth": "Excellent",
    "roadmap": [
      "Medical education",
      "Training",
      "License",
      "Practice"
    ],
    "courses": [
      {
        "name": "Respiratory Therapist Course 1",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Respiratory Therapist Course 2",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Respiratory Therapist Course 3",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Respiratory Therapist Course 4",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Respiratory Therapist Course 5",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Respiratory Therapist Course 6",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Respiratory Therapist Course 7",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Respiratory Therapist Course 8",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Respiratory Therapist Course 9",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Respiratory Therapist Course 10",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Respiratory Therapist Course 11",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Respiratory Therapist Course 12",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Respiratory Therapist Course 13",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Respiratory Therapist Course 14",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Respiratory Therapist Course 15",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      }
    ]
  },
  {
    "id": 21,
    "title": "Mechanical Engineer",
    "category": "engineering",
    "icon": "fa-cogs",
    "salary": "\u20b94-20 LPA",
    "salaryRange": "medium",
    "description": "Design mechanical systems and machines",
    "requirements": [
      "B.Tech/B.E.",
      "Technical skills"
    ],
    "skills": [
      "Engineering",
      "Problem-solving"
    ],
    "benefits": [
      "Good salary",
      "Job security"
    ],
    "growth": "Good",
    "roadmap": [
      "Engineering degree",
      "Internships",
      "Projects",
      "Job"
    ],
    "courses": [
      {
        "name": "Mechanical Engineer Course 1",
        "platform": "edX",
        "url": "https://edx.org",
        "type": "Free"
      },
      {
        "name": "Mechanical Engineer Course 2",
        "platform": "edX",
        "url": "https://edx.org",
        "type": "Free"
      },
      {
        "name": "Mechanical Engineer Course 3",
        "platform": "edX",
        "url": "https://edx.org",
        "type": "Free"
      },
      {
        "name": "Mechanical Engineer Course 4",
        "platform": "edX",
        "url": "https://edx.org",
        "type": "Free"
      },
      {
        "name": "Mechanical Engineer Course 5",
        "platform": "edX",
        "url": "https://edx.org",
        "type": "Free"
      },
      {
        "name": "Mechanical Engineer Course 6",
        "platform": "edX",
        "url": "https://edx.org",
        "type": "Free"
      },
      {
        "name": "Mechanical Engineer Course 7",
        "platform": "edX",
        "url": "https://edx.org",
        "type": "Free"
      },
      {
        "name": "Mechanical Engineer Course 8",
        "platform": "edX",
        "url": "https://edx.org",
        "type": "Free"
      },
      {
        "name": "Mechanical Engineer Course 9",
        "platform": "edX",
        "url": "https://edx.org",
        "type": "Free"
      },
      {
        "name": "Mechanical Engineer Course 10",
        "platform": "edX",
        "url": "https://edx.org",
        "type": "Free"
      },
      {
        "name": "Mechanical Engineer Course 11",
        "platform": "edX",
        "url": "https://edx.org",
        "type": "Free"
      },
      {
        "name": "Mechanical Engineer Course 12",
        "platform": "edX",
        "url": "https://edx.org",
        "type": "Free"
      },
      {
        "name": "Mechanical Engineer Course 13",
        "platform": "edX",
        "url": "https://edx.org",
        "type": "Free"
      },
      {
        "name": "Mechanical Engineer Course 14",
        "platform": "edX",
        "url": "https://edx.org",
        "type": "Free"
      },
      {
        "name": "Mechanical Engineer Course 15",
        "platform": "edX",
        "url": "https://edx.org",
        "type": "Free"
      }
    ]
  },
  {
    "id": 22,
    "title": "Civil Engineer",
    "category": "engineering",
    "icon": "fa-cogs",
    "salary": "\u20b94-20 LPA",
    "salaryRange": "medium",
    "description": "Design infrastructure like roads and buildings",
    "requirements": [
      "B.Tech/B.E.",
      "Technical skills"
    ],
    "skills": [
      "Engineering",
      "Problem-solving"
    ],
    "benefits": [
      "Good salary",
      "Job security"
    ],
    "growth": "Good",
    "roadmap": [
      "Engineering degree",
      "Internships",
      "Projects",
      "Job"
    ],
    "courses": [
      {
        "name": "Civil Engineer Course 1",
        "platform": "edX",
        "url": "https://edx.org",
        "type": "Free"
      },
      {
        "name": "Civil Engineer Course 2",
        "platform": "edX",
        "url": "https://edx.org",
        "type": "Free"
      },
      {
        "name": "Civil Engineer Course 3",
        "platform": "edX",
        "url": "https://edx.org",
        "type": "Free"
      },
      {
        "name": "Civil Engineer Course 4",
        "platform": "edX",
        "url": "https://edx.org",
        "type": "Free"
      },
      {
        "name": "Civil Engineer Course 5",
        "platform": "edX",
        "url": "https://edx.org",
        "type": "Free"
      },
      {
        "name": "Civil Engineer Course 6",
        "platform": "edX",
        "url": "https://edx.org",
        "type": "Free"
      },
      {
        "name": "Civil Engineer Course 7",
        "platform": "edX",
        "url": "https://edx.org",
        "type": "Free"
      },
      {
        "name": "Civil Engineer Course 8",
        "platform": "edX",
        "url": "https://edx.org",
        "type": "Free"
      },
      {
        "name": "Civil Engineer Course 9",
        "platform": "edX",
        "url": "https://edx.org",
        "type": "Free"
      },
      {
        "name": "Civil Engineer Course 10",
        "platform": "edX",
        "url": "https://edx.org",
        "type": "Free"
      },
      {
        "name": "Civil Engineer Course 11",
        "platform": "edX",
        "url": "https://edx.org",
        "type": "Free"
      },
      {
        "name": "Civil Engineer Course 12",
        "platform": "edX",
        "url": "https://edx.org",
        "type": "Free"
      },
      {
        "name": "Civil Engineer Course 13",
        "platform": "edX",
        "url": "https://edx.org",
        "type": "Free"
      },
      {
        "name": "Civil Engineer Course 14",
        "platform": "edX",
        "url": "https://edx.org",
        "type": "Free"
      },
      {
        "name": "Civil Engineer Course 15",
        "platform": "edX",
        "url": "https://edx.org",
        "type": "Free"
      }
    ]
  },
  {
    "id": 23,
    "title": "Electrical Engineer",
    "category": "engineering",
    "icon": "fa-cogs",
    "salary": "\u20b94-20 LPA",
    "salaryRange": "medium",
    "description": "Work with electrical systems and power",
    "requirements": [
      "B.Tech/B.E.",
      "Technical skills"
    ],
    "skills": [
      "Engineering",
      "Problem-solving"
    ],
    "benefits": [
      "Good salary",
      "Job security"
    ],
    "growth": "Good",
    "roadmap": [
      "Engineering degree",
      "Internships",
      "Projects",
      "Job"
    ],
    "courses": [
      {
        "name": "Electrical Engineer Course 1",
        "platform": "edX",
        "url": "https://edx.org",
        "type": "Free"
      },
      {
        "name": "Electrical Engineer Course 2",
        "platform": "edX",
        "url": "https://edx.org",
        "type": "Free"
      },
      {
        "name": "Electrical Engineer Course 3",
        "platform": "edX",
        "url": "https://edx.org",
        "type": "Free"
      },
      {
        "name": "Electrical Engineer Course 4",
        "platform": "edX",
        "url": "https://edx.org",
        "type": "Free"
      },
      {
        "name": "Electrical Engineer Course 5",
        "platform": "edX",
        "url": "https://edx.org",
        "type": "Free"
      },
      {
        "name": "Electrical Engineer Course 6",
        "platform": "edX",
        "url": "https://edx.org",
        "type": "Free"
      },
      {
        "name": "Electrical Engineer Course 7",
        "platform": "edX",
        "url": "https://edx.org",
        "type": "Free"
      },
      {
        "name": "Electrical Engineer Course 8",
        "platform": "edX",
        "url": "https://edx.org",
        "type": "Free"
      },
      {
        "name": "Electrical Engineer Course 9",
        "platform": "edX",
        "url": "https://edx.org",
        "type": "Free"
      },
      {
        "name": "Electrical Engineer Course 10",
        "platform": "edX",
        "url": "https://edx.org",
        "type": "Free"
      },
      {
        "name": "Electrical Engineer Course 11",
        "platform": "edX",
        "url": "https://edx.org",
        "type": "Free"
      },
      {
        "name": "Electrical Engineer Course 12",
        "platform": "edX",
        "url": "https://edx.org",
        "type": "Free"
      },
      {
        "name": "Electrical Engineer Course 13",
        "platform": "edX",
        "url": "https://edx.org",
        "type": "Free"
      },
      {
        "name": "Electrical Engineer Course 14",
        "platform": "edX",
        "url": "https://edx.org",
        "type": "Free"
      },
      {
        "name": "Electrical Engineer Course 15",
        "platform": "edX",
        "url": "https://edx.org",
        "type": "Free"
      }
    ]
  },
  {
    "id": 24,
    "title": "Chemical Engineer",
    "category": "engineering",
    "icon": "fa-cogs",
    "salary": "\u20b94-20 LPA",
    "salaryRange": "medium",
    "description": "Design chemical manufacturing processes",
    "requirements": [
      "B.Tech/B.E.",
      "Technical skills"
    ],
    "skills": [
      "Engineering",
      "Problem-solving"
    ],
    "benefits": [
      "Good salary",
      "Job security"
    ],
    "growth": "Good",
    "roadmap": [
      "Engineering degree",
      "Internships",
      "Projects",
      "Job"
    ],
    "courses": [
      {
        "name": "Chemical Engineer Course 1",
        "platform": "edX",
        "url": "https://edx.org",
        "type": "Free"
      },
      {
        "name": "Chemical Engineer Course 2",
        "platform": "edX",
        "url": "https://edx.org",
        "type": "Free"
      },
      {
        "name": "Chemical Engineer Course 3",
        "platform": "edX",
        "url": "https://edx.org",
        "type": "Free"
      },
      {
        "name": "Chemical Engineer Course 4",
        "platform": "edX",
        "url": "https://edx.org",
        "type": "Free"
      },
      {
        "name": "Chemical Engineer Course 5",
        "platform": "edX",
        "url": "https://edx.org",
        "type": "Free"
      },
      {
        "name": "Chemical Engineer Course 6",
        "platform": "edX",
        "url": "https://edx.org",
        "type": "Free"
      },
      {
        "name": "Chemical Engineer Course 7",
        "platform": "edX",
        "url": "https://edx.org",
        "type": "Free"
      },
      {
        "name": "Chemical Engineer Course 8",
        "platform": "edX",
        "url": "https://edx.org",
        "type": "Free"
      },
      {
        "name": "Chemical Engineer Course 9",
        "platform": "edX",
        "url": "https://edx.org",
        "type": "Free"
      },
      {
        "name": "Chemical Engineer Course 10",
        "platform": "edX",
        "url": "https://edx.org",
        "type": "Free"
      },
      {
        "name": "Chemical Engineer Course 11",
        "platform": "edX",
        "url": "https://edx.org",
        "type": "Free"
      },
      {
        "name": "Chemical Engineer Course 12",
        "platform": "edX",
        "url": "https://edx.org",
        "type": "Free"
      },
      {
        "name": "Chemical Engineer Course 13",
        "platform": "edX",
        "url": "https://edx.org",
        "type": "Free"
      },
      {
        "name": "Chemical Engineer Course 14",
        "platform": "edX",
        "url": "https://edx.org",
        "type": "Free"
      },
      {
        "name": "Chemical Engineer Course 15",
        "platform": "edX",
        "url": "https://edx.org",
        "type": "Free"
      }
    ]
  },
  {
    "id": 25,
    "title": "Aerospace Engineer",
    "category": "engineering",
    "icon": "fa-cogs",
    "salary": "\u20b94-20 LPA",
    "salaryRange": "medium",
    "description": "Design aircraft and spacecraft",
    "requirements": [
      "B.Tech/B.E.",
      "Technical skills"
    ],
    "skills": [
      "Engineering",
      "Problem-solving"
    ],
    "benefits": [
      "Good salary",
      "Job security"
    ],
    "growth": "Good",
    "roadmap": [
      "Engineering degree",
      "Internships",
      "Projects",
      "Job"
    ],
    "courses": [
      {
        "name": "Aerospace Engineer Course 1",
        "platform": "edX",
        "url": "https://edx.org",
        "type": "Free"
      },
      {
        "name": "Aerospace Engineer Course 2",
        "platform": "edX",
        "url": "https://edx.org",
        "type": "Free"
      },
      {
        "name": "Aerospace Engineer Course 3",
        "platform": "edX",
        "url": "https://edx.org",
        "type": "Free"
      },
      {
        "name": "Aerospace Engineer Course 4",
        "platform": "edX",
        "url": "https://edx.org",
        "type": "Free"
      },
      {
        "name": "Aerospace Engineer Course 5",
        "platform": "edX",
        "url": "https://edx.org",
        "type": "Free"
      },
      {
        "name": "Aerospace Engineer Course 6",
        "platform": "edX",
        "url": "https://edx.org",
        "type": "Free"
      },
      {
        "name": "Aerospace Engineer Course 7",
        "platform": "edX",
        "url": "https://edx.org",
        "type": "Free"
      },
      {
        "name": "Aerospace Engineer Course 8",
        "platform": "edX",
        "url": "https://edx.org",
        "type": "Free"
      },
      {
        "name": "Aerospace Engineer Course 9",
        "platform": "edX",
        "url": "https://edx.org",
        "type": "Free"
      },
      {
        "name": "Aerospace Engineer Course 10",
        "platform": "edX",
        "url": "https://edx.org",
        "type": "Free"
      },
      {
        "name": "Aerospace Engineer Course 11",
        "platform": "edX",
        "url": "https://edx.org",
        "type": "Free"
      },
      {
        "name": "Aerospace Engineer Course 12",
        "platform": "edX",
        "url": "https://edx.org",
        "type": "Free"
      },
      {
        "name": "Aerospace Engineer Course 13",
        "platform": "edX",
        "url": "https://edx.org",
        "type": "Free"
      },
      {
        "name": "Aerospace Engineer Course 14",
        "platform": "edX",
        "url": "https://edx.org",
        "type": "Free"
      },
      {
        "name": "Aerospace Engineer Course 15",
        "platform": "edX",
        "url": "https://edx.org",
        "type": "Free"
      }
    ]
  },
  {
    "id": 26,
    "title": "Biomedical Engineer",
    "category": "engineering",
    "icon": "fa-cogs",
    "salary": "\u20b94-20 LPA",
    "salaryRange": "medium",
    "description": "Develop medical devices",
    "requirements": [
      "B.Tech/B.E.",
      "Technical skills"
    ],
    "skills": [
      "Engineering",
      "Problem-solving"
    ],
    "benefits": [
      "Good salary",
      "Job security"
    ],
    "growth": "Good",
    "roadmap": [
      "Engineering degree",
      "Internships",
      "Projects",
      "Job"
    ],
    "courses": [
      {
        "name": "Biomedical Engineer Course 1",
        "platform": "edX",
        "url": "https://edx.org",
        "type": "Free"
      },
      {
        "name": "Biomedical Engineer Course 2",
        "platform": "edX",
        "url": "https://edx.org",
        "type": "Free"
      },
      {
        "name": "Biomedical Engineer Course 3",
        "platform": "edX",
        "url": "https://edx.org",
        "type": "Free"
      },
      {
        "name": "Biomedical Engineer Course 4",
        "platform": "edX",
        "url": "https://edx.org",
        "type": "Free"
      },
      {
        "name": "Biomedical Engineer Course 5",
        "platform": "edX",
        "url": "https://edx.org",
        "type": "Free"
      },
      {
        "name": "Biomedical Engineer Course 6",
        "platform": "edX",
        "url": "https://edx.org",
        "type": "Free"
      },
      {
        "name": "Biomedical Engineer Course 7",
        "platform": "edX",
        "url": "https://edx.org",
        "type": "Free"
      },
      {
        "name": "Biomedical Engineer Course 8",
        "platform": "edX",
        "url": "https://edx.org",
        "type": "Free"
      },
      {
        "name": "Biomedical Engineer Course 9",
        "platform": "edX",
        "url": "https://edx.org",
        "type": "Free"
      },
      {
        "name": "Biomedical Engineer Course 10",
        "platform": "edX",
        "url": "https://edx.org",
        "type": "Free"
      },
      {
        "name": "Biomedical Engineer Course 11",
        "platform": "edX",
        "url": "https://edx.org",
        "type": "Free"
      },
      {
        "name": "Biomedical Engineer Course 12",
        "platform": "edX",
        "url": "https://edx.org",
        "type": "Free"
      },
      {
        "name": "Biomedical Engineer Course 13",
        "platform": "edX",
        "url": "https://edx.org",
        "type": "Free"
      },
      {
        "name": "Biomedical Engineer Course 14",
        "platform": "edX",
        "url": "https://edx.org",
        "type": "Free"
      },
      {
        "name": "Biomedical Engineer Course 15",
        "platform": "edX",
        "url": "https://edx.org",
        "type": "Free"
      }
    ]
  },
  {
    "id": 27,
    "title": "Environmental Engineer",
    "category": "engineering",
    "icon": "fa-cogs",
    "salary": "\u20b94-20 LPA",
    "salaryRange": "medium",
    "description": "Solve environmental problems",
    "requirements": [
      "B.Tech/B.E.",
      "Technical skills"
    ],
    "skills": [
      "Engineering",
      "Problem-solving"
    ],
    "benefits": [
      "Good salary",
      "Job security"
    ],
    "growth": "Good",
    "roadmap": [
      "Engineering degree",
      "Internships",
      "Projects",
      "Job"
    ],
    "courses": [
      {
        "name": "Environmental Engineer Course 1",
        "platform": "edX",
        "url": "https://edx.org",
        "type": "Free"
      },
      {
        "name": "Environmental Engineer Course 2",
        "platform": "edX",
        "url": "https://edx.org",
        "type": "Free"
      },
      {
        "name": "Environmental Engineer Course 3",
        "platform": "edX",
        "url": "https://edx.org",
        "type": "Free"
      },
      {
        "name": "Environmental Engineer Course 4",
        "platform": "edX",
        "url": "https://edx.org",
        "type": "Free"
      },
      {
        "name": "Environmental Engineer Course 5",
        "platform": "edX",
        "url": "https://edx.org",
        "type": "Free"
      },
      {
        "name": "Environmental Engineer Course 6",
        "platform": "edX",
        "url": "https://edx.org",
        "type": "Free"
      },
      {
        "name": "Environmental Engineer Course 7",
        "platform": "edX",
        "url": "https://edx.org",
        "type": "Free"
      },
      {
        "name": "Environmental Engineer Course 8",
        "platform": "edX",
        "url": "https://edx.org",
        "type": "Free"
      },
      {
        "name": "Environmental Engineer Course 9",
        "platform": "edX",
        "url": "https://edx.org",
        "type": "Free"
      },
      {
        "name": "Environmental Engineer Course 10",
        "platform": "edX",
        "url": "https://edx.org",
        "type": "Free"
      },
      {
        "name": "Environmental Engineer Course 11",
        "platform": "edX",
        "url": "https://edx.org",
        "type": "Free"
      },
      {
        "name": "Environmental Engineer Course 12",
        "platform": "edX",
        "url": "https://edx.org",
        "type": "Free"
      },
      {
        "name": "Environmental Engineer Course 13",
        "platform": "edX",
        "url": "https://edx.org",
        "type": "Free"
      },
      {
        "name": "Environmental Engineer Course 14",
        "platform": "edX",
        "url": "https://edx.org",
        "type": "Free"
      },
      {
        "name": "Environmental Engineer Course 15",
        "platform": "edX",
        "url": "https://edx.org",
        "type": "Free"
      }
    ]
  },
  {
    "id": 28,
    "title": "Industrial Engineer",
    "category": "engineering",
    "icon": "fa-cogs",
    "salary": "\u20b94-20 LPA",
    "salaryRange": "medium",
    "description": "Optimize production processes",
    "requirements": [
      "B.Tech/B.E.",
      "Technical skills"
    ],
    "skills": [
      "Engineering",
      "Problem-solving"
    ],
    "benefits": [
      "Good salary",
      "Job security"
    ],
    "growth": "Good",
    "roadmap": [
      "Engineering degree",
      "Internships",
      "Projects",
      "Job"
    ],
    "courses": [
      {
        "name": "Industrial Engineer Course 1",
        "platform": "edX",
        "url": "https://edx.org",
        "type": "Free"
      },
      {
        "name": "Industrial Engineer Course 2",
        "platform": "edX",
        "url": "https://edx.org",
        "type": "Free"
      },
      {
        "name": "Industrial Engineer Course 3",
        "platform": "edX",
        "url": "https://edx.org",
        "type": "Free"
      },
      {
        "name": "Industrial Engineer Course 4",
        "platform": "edX",
        "url": "https://edx.org",
        "type": "Free"
      },
      {
        "name": "Industrial Engineer Course 5",
        "platform": "edX",
        "url": "https://edx.org",
        "type": "Free"
      },
      {
        "name": "Industrial Engineer Course 6",
        "platform": "edX",
        "url": "https://edx.org",
        "type": "Free"
      },
      {
        "name": "Industrial Engineer Course 7",
        "platform": "edX",
        "url": "https://edx.org",
        "type": "Free"
      },
      {
        "name": "Industrial Engineer Course 8",
        "platform": "edX",
        "url": "https://edx.org",
        "type": "Free"
      },
      {
        "name": "Industrial Engineer Course 9",
        "platform": "edX",
        "url": "https://edx.org",
        "type": "Free"
      },
      {
        "name": "Industrial Engineer Course 10",
        "platform": "edX",
        "url": "https://edx.org",
        "type": "Free"
      },
      {
        "name": "Industrial Engineer Course 11",
        "platform": "edX",
        "url": "https://edx.org",
        "type": "Free"
      },
      {
        "name": "Industrial Engineer Course 12",
        "platform": "edX",
        "url": "https://edx.org",
        "type": "Free"
      },
      {
        "name": "Industrial Engineer Course 13",
        "platform": "edX",
        "url": "https://edx.org",
        "type": "Free"
      },
      {
        "name": "Industrial Engineer Course 14",
        "platform": "edX",
        "url": "https://edx.org",
        "type": "Free"
      },
      {
        "name": "Industrial Engineer Course 15",
        "platform": "edX",
        "url": "https://edx.org",
        "type": "Free"
      }
    ]
  },
  {
    "id": 29,
    "title": "Petroleum Engineer",
    "category": "engineering",
    "icon": "fa-cogs",
    "salary": "\u20b94-20 LPA",
    "salaryRange": "medium",
    "description": "Extract oil and gas",
    "requirements": [
      "B.Tech/B.E.",
      "Technical skills"
    ],
    "skills": [
      "Engineering",
      "Problem-solving"
    ],
    "benefits": [
      "Good salary",
      "Job security"
    ],
    "growth": "Good",
    "roadmap": [
      "Engineering degree",
      "Internships",
      "Projects",
      "Job"
    ],
    "courses": [
      {
        "name": "Petroleum Engineer Course 1",
        "platform": "edX",
        "url": "https://edx.org",
        "type": "Free"
      },
      {
        "name": "Petroleum Engineer Course 2",
        "platform": "edX",
        "url": "https://edx.org",
        "type": "Free"
      },
      {
        "name": "Petroleum Engineer Course 3",
        "platform": "edX",
        "url": "https://edx.org",
        "type": "Free"
      },
      {
        "name": "Petroleum Engineer Course 4",
        "platform": "edX",
        "url": "https://edx.org",
        "type": "Free"
      },
      {
        "name": "Petroleum Engineer Course 5",
        "platform": "edX",
        "url": "https://edx.org",
        "type": "Free"
      },
      {
        "name": "Petroleum Engineer Course 6",
        "platform": "edX",
        "url": "https://edx.org",
        "type": "Free"
      },
      {
        "name": "Petroleum Engineer Course 7",
        "platform": "edX",
        "url": "https://edx.org",
        "type": "Free"
      },
      {
        "name": "Petroleum Engineer Course 8",
        "platform": "edX",
        "url": "https://edx.org",
        "type": "Free"
      },
      {
        "name": "Petroleum Engineer Course 9",
        "platform": "edX",
        "url": "https://edx.org",
        "type": "Free"
      },
      {
        "name": "Petroleum Engineer Course 10",
        "platform": "edX",
        "url": "https://edx.org",
        "type": "Free"
      },
      {
        "name": "Petroleum Engineer Course 11",
        "platform": "edX",
        "url": "https://edx.org",
        "type": "Free"
      },
      {
        "name": "Petroleum Engineer Course 12",
        "platform": "edX",
        "url": "https://edx.org",
        "type": "Free"
      },
      {
        "name": "Petroleum Engineer Course 13",
        "platform": "edX",
        "url": "https://edx.org",
        "type": "Free"
      },
      {
        "name": "Petroleum Engineer Course 14",
        "platform": "edX",
        "url": "https://edx.org",
        "type": "Free"
      },
      {
        "name": "Petroleum Engineer Course 15",
        "platform": "edX",
        "url": "https://edx.org",
        "type": "Free"
      }
    ]
  },
  {
    "id": 30,
    "title": "Nuclear Engineer",
    "category": "engineering",
    "icon": "fa-cogs",
    "salary": "\u20b94-20 LPA",
    "salaryRange": "medium",
    "description": "Design nuclear power systems",
    "requirements": [
      "B.Tech/B.E.",
      "Technical skills"
    ],
    "skills": [
      "Engineering",
      "Problem-solving"
    ],
    "benefits": [
      "Good salary",
      "Job security"
    ],
    "growth": "Good",
    "roadmap": [
      "Engineering degree",
      "Internships",
      "Projects",
      "Job"
    ],
    "courses": [
      {
        "name": "Nuclear Engineer Course 1",
        "platform": "edX",
        "url": "https://edx.org",
        "type": "Free"
      },
      {
        "name": "Nuclear Engineer Course 2",
        "platform": "edX",
        "url": "https://edx.org",
        "type": "Free"
      },
      {
        "name": "Nuclear Engineer Course 3",
        "platform": "edX",
        "url": "https://edx.org",
        "type": "Free"
      },
      {
        "name": "Nuclear Engineer Course 4",
        "platform": "edX",
        "url": "https://edx.org",
        "type": "Free"
      },
      {
        "name": "Nuclear Engineer Course 5",
        "platform": "edX",
        "url": "https://edx.org",
        "type": "Free"
      },
      {
        "name": "Nuclear Engineer Course 6",
        "platform": "edX",
        "url": "https://edx.org",
        "type": "Free"
      },
      {
        "name": "Nuclear Engineer Course 7",
        "platform": "edX",
        "url": "https://edx.org",
        "type": "Free"
      },
      {
        "name": "Nuclear Engineer Course 8",
        "platform": "edX",
        "url": "https://edx.org",
        "type": "Free"
      },
      {
        "name": "Nuclear Engineer Course 9",
        "platform": "edX",
        "url": "https://edx.org",
        "type": "Free"
      },
      {
        "name": "Nuclear Engineer Course 10",
        "platform": "edX",
        "url": "https://edx.org",
        "type": "Free"
      },
      {
        "name": "Nuclear Engineer Course 11",
        "platform": "edX",
        "url": "https://edx.org",
        "type": "Free"
      },
      {
        "name": "Nuclear Engineer Course 12",
        "platform": "edX",
        "url": "https://edx.org",
        "type": "Free"
      },
      {
        "name": "Nuclear Engineer Course 13",
        "platform": "edX",
        "url": "https://edx.org",
        "type": "Free"
      },
      {
        "name": "Nuclear Engineer Course 14",
        "platform": "edX",
        "url": "https://edx.org",
        "type": "Free"
      },
      {
        "name": "Nuclear Engineer Course 15",
        "platform": "edX",
        "url": "https://edx.org",
        "type": "Free"
      }
    ]
  },
  {
    "id": 31,
    "title": "Financial Analyst",
    "category": "business",
    "icon": "fa-briefcase",
    "salary": "\u20b93-40 LPA",
    "salaryRange": "high",
    "description": "Analyze financial data and trends",
    "requirements": [
      "Business degree"
    ],
    "skills": [
      "Analysis",
      "Communication"
    ],
    "benefits": [
      "Good income",
      "Career growth"
    ],
    "growth": "Good",
    "roadmap": [
      "Business education",
      "Experience",
      "Network",
      "Grow"
    ],
    "courses": [
      {
        "name": "Financial Analyst Course 1",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Financial Analyst Course 2",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Financial Analyst Course 3",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Financial Analyst Course 4",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Financial Analyst Course 5",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Financial Analyst Course 6",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Financial Analyst Course 7",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Financial Analyst Course 8",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Financial Analyst Course 9",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Financial Analyst Course 10",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Financial Analyst Course 11",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Financial Analyst Course 12",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Financial Analyst Course 13",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Financial Analyst Course 14",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Financial Analyst Course 15",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      }
    ]
  },
  {
    "id": 32,
    "title": "Accountant",
    "category": "business",
    "icon": "fa-briefcase",
    "salary": "\u20b93-40 LPA",
    "salaryRange": "high",
    "description": "Manage financial records and taxes",
    "requirements": [
      "Business degree"
    ],
    "skills": [
      "Analysis",
      "Communication"
    ],
    "benefits": [
      "Good income",
      "Career growth"
    ],
    "growth": "Good",
    "roadmap": [
      "Business education",
      "Experience",
      "Network",
      "Grow"
    ],
    "courses": [
      {
        "name": "Accountant Course 1",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Accountant Course 2",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Accountant Course 3",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Accountant Course 4",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Accountant Course 5",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Accountant Course 6",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Accountant Course 7",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Accountant Course 8",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Accountant Course 9",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Accountant Course 10",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Accountant Course 11",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Accountant Course 12",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Accountant Course 13",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Accountant Course 14",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Accountant Course 15",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      }
    ]
  },
  {
    "id": 33,
    "title": "Marketing Manager",
    "category": "business",
    "icon": "fa-briefcase",
    "salary": "\u20b93-40 LPA",
    "salaryRange": "high",
    "description": "Develop marketing strategies",
    "requirements": [
      "Business degree"
    ],
    "skills": [
      "Analysis",
      "Communication"
    ],
    "benefits": [
      "Good income",
      "Career growth"
    ],
    "growth": "Good",
    "roadmap": [
      "Business education",
      "Experience",
      "Network",
      "Grow"
    ],
    "courses": [
      {
        "name": "Marketing Manager Course 1",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Marketing Manager Course 2",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Marketing Manager Course 3",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Marketing Manager Course 4",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Marketing Manager Course 5",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Marketing Manager Course 6",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Marketing Manager Course 7",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Marketing Manager Course 8",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Marketing Manager Course 9",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Marketing Manager Course 10",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Marketing Manager Course 11",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Marketing Manager Course 12",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Marketing Manager Course 13",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Marketing Manager Course 14",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Marketing Manager Course 15",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      }
    ]
  },
  {
    "id": 34,
    "title": "HR Manager",
    "category": "business",
    "icon": "fa-briefcase",
    "salary": "\u20b93-40 LPA",
    "salaryRange": "high",
    "description": "Manage employee relations and recruitment",
    "requirements": [
      "Business degree"
    ],
    "skills": [
      "Analysis",
      "Communication"
    ],
    "benefits": [
      "Good income",
      "Career growth"
    ],
    "growth": "Good",
    "roadmap": [
      "Business education",
      "Experience",
      "Network",
      "Grow"
    ],
    "courses": [
      {
        "name": "HR Manager Course 1",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "HR Manager Course 2",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "HR Manager Course 3",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "HR Manager Course 4",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "HR Manager Course 5",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "HR Manager Course 6",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "HR Manager Course 7",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "HR Manager Course 8",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "HR Manager Course 9",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "HR Manager Course 10",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "HR Manager Course 11",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "HR Manager Course 12",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "HR Manager Course 13",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "HR Manager Course 14",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "HR Manager Course 15",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      }
    ]
  },
  {
    "id": 35,
    "title": "Business Analyst",
    "category": "business",
    "icon": "fa-briefcase",
    "salary": "\u20b93-40 LPA",
    "salaryRange": "medium",
    "description": "Analyze business processes",
    "requirements": [
      "Business degree"
    ],
    "skills": [
      "Analysis",
      "Communication"
    ],
    "benefits": [
      "Good income",
      "Career growth"
    ],
    "growth": "Good",
    "roadmap": [
      "Business education",
      "Experience",
      "Network",
      "Grow"
    ],
    "courses": [
      {
        "name": "Business Analyst Course 1",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Business Analyst Course 2",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Business Analyst Course 3",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Business Analyst Course 4",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Business Analyst Course 5",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Business Analyst Course 6",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Business Analyst Course 7",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Business Analyst Course 8",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Business Analyst Course 9",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Business Analyst Course 10",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Business Analyst Course 11",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Business Analyst Course 12",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Business Analyst Course 13",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Business Analyst Course 14",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Business Analyst Course 15",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      }
    ]
  },
  {
    "id": 36,
    "title": "Investment Banker",
    "category": "business",
    "icon": "fa-briefcase",
    "salary": "\u20b93-40 LPA",
    "salaryRange": "medium",
    "description": "Help companies raise capital",
    "requirements": [
      "Business degree"
    ],
    "skills": [
      "Analysis",
      "Communication"
    ],
    "benefits": [
      "Good income",
      "Career growth"
    ],
    "growth": "Good",
    "roadmap": [
      "Business education",
      "Experience",
      "Network",
      "Grow"
    ],
    "courses": [
      {
        "name": "Investment Banker Course 1",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Investment Banker Course 2",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Investment Banker Course 3",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Investment Banker Course 4",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Investment Banker Course 5",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Investment Banker Course 6",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Investment Banker Course 7",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Investment Banker Course 8",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Investment Banker Course 9",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Investment Banker Course 10",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Investment Banker Course 11",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Investment Banker Course 12",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Investment Banker Course 13",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Investment Banker Course 14",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Investment Banker Course 15",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      }
    ]
  },
  {
    "id": 37,
    "title": "Management Consultant",
    "category": "business",
    "icon": "fa-briefcase",
    "salary": "\u20b93-40 LPA",
    "salaryRange": "medium",
    "description": "Advise on business strategy",
    "requirements": [
      "Business degree"
    ],
    "skills": [
      "Analysis",
      "Communication"
    ],
    "benefits": [
      "Good income",
      "Career growth"
    ],
    "growth": "Good",
    "roadmap": [
      "Business education",
      "Experience",
      "Network",
      "Grow"
    ],
    "courses": [
      {
        "name": "Management Consultant Course 1",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Management Consultant Course 2",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Management Consultant Course 3",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Management Consultant Course 4",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Management Consultant Course 5",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Management Consultant Course 6",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Management Consultant Course 7",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Management Consultant Course 8",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Management Consultant Course 9",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Management Consultant Course 10",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Management Consultant Course 11",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Management Consultant Course 12",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Management Consultant Course 13",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Management Consultant Course 14",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Management Consultant Course 15",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      }
    ]
  },
  {
    "id": 38,
    "title": "Supply Chain Manager",
    "category": "business",
    "icon": "fa-briefcase",
    "salary": "\u20b93-40 LPA",
    "salaryRange": "medium",
    "description": "Oversee logistics and inventory",
    "requirements": [
      "Business degree"
    ],
    "skills": [
      "Analysis",
      "Communication"
    ],
    "benefits": [
      "Good income",
      "Career growth"
    ],
    "growth": "Good",
    "roadmap": [
      "Business education",
      "Experience",
      "Network",
      "Grow"
    ],
    "courses": [
      {
        "name": "Supply Chain Manager Course 1",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Supply Chain Manager Course 2",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Supply Chain Manager Course 3",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Supply Chain Manager Course 4",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Supply Chain Manager Course 5",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Supply Chain Manager Course 6",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Supply Chain Manager Course 7",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Supply Chain Manager Course 8",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Supply Chain Manager Course 9",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Supply Chain Manager Course 10",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Supply Chain Manager Course 11",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Supply Chain Manager Course 12",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Supply Chain Manager Course 13",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Supply Chain Manager Course 14",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Supply Chain Manager Course 15",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      }
    ]
  },
  {
    "id": 39,
    "title": "Real Estate Agent",
    "category": "business",
    "icon": "fa-briefcase",
    "salary": "\u20b93-40 LPA",
    "salaryRange": "medium",
    "description": "Help buy/sell properties",
    "requirements": [
      "Business degree"
    ],
    "skills": [
      "Analysis",
      "Communication"
    ],
    "benefits": [
      "Good income",
      "Career growth"
    ],
    "growth": "Good",
    "roadmap": [
      "Business education",
      "Experience",
      "Network",
      "Grow"
    ],
    "courses": [
      {
        "name": "Real Estate Agent Course 1",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Real Estate Agent Course 2",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Real Estate Agent Course 3",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Real Estate Agent Course 4",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Real Estate Agent Course 5",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Real Estate Agent Course 6",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Real Estate Agent Course 7",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Real Estate Agent Course 8",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Real Estate Agent Course 9",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Real Estate Agent Course 10",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Real Estate Agent Course 11",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Real Estate Agent Course 12",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Real Estate Agent Course 13",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Real Estate Agent Course 14",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Real Estate Agent Course 15",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      }
    ]
  },
  {
    "id": 40,
    "title": "Entrepreneur",
    "category": "business",
    "icon": "fa-briefcase",
    "salary": "\u20b93-40 LPA",
    "salaryRange": "medium",
    "description": "Start and manage own business",
    "requirements": [
      "Business degree"
    ],
    "skills": [
      "Analysis",
      "Communication"
    ],
    "benefits": [
      "Good income",
      "Career growth"
    ],
    "growth": "Good",
    "roadmap": [
      "Business education",
      "Experience",
      "Network",
      "Grow"
    ],
    "courses": [
      {
        "name": "Entrepreneur Course 1",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Entrepreneur Course 2",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Entrepreneur Course 3",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Entrepreneur Course 4",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Entrepreneur Course 5",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Entrepreneur Course 6",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Entrepreneur Course 7",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Entrepreneur Course 8",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Entrepreneur Course 9",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Entrepreneur Course 10",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Entrepreneur Course 11",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Entrepreneur Course 12",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Entrepreneur Course 13",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Entrepreneur Course 14",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Entrepreneur Course 15",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      }
    ]
  },
  {
    "id": 41,
    "title": "Elementary Teacher",
    "category": "education",
    "icon": "fa-chalkboard-teacher",
    "salary": "\u20b93-15 LPA",
    "salaryRange": "medium",
    "description": "Teach young children",
    "requirements": [
      "B.Ed/M.Ed"
    ],
    "skills": [
      "Teaching",
      "Communication"
    ],
    "benefits": [
      "Job satisfaction",
      "Respect",
      "Holidays"
    ],
    "growth": "Good",
    "roadmap": [
      "Education degree",
      "Training",
      "Teaching job"
    ],
    "courses": [
      {
        "name": "Elementary Teacher Course 1",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Elementary Teacher Course 2",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Elementary Teacher Course 3",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Elementary Teacher Course 4",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Elementary Teacher Course 5",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Elementary Teacher Course 6",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Elementary Teacher Course 7",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Elementary Teacher Course 8",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Elementary Teacher Course 9",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Elementary Teacher Course 10",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Elementary Teacher Course 11",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Elementary Teacher Course 12",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Elementary Teacher Course 13",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Elementary Teacher Course 14",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Elementary Teacher Course 15",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      }
    ]
  },
  {
    "id": 42,
    "title": "High School Teacher",
    "category": "education",
    "icon": "fa-chalkboard-teacher",
    "salary": "\u20b93-15 LPA",
    "salaryRange": "medium",
    "description": "Teach teenagers specific subjects",
    "requirements": [
      "B.Ed/M.Ed"
    ],
    "skills": [
      "Teaching",
      "Communication"
    ],
    "benefits": [
      "Job satisfaction",
      "Respect",
      "Holidays"
    ],
    "growth": "Good",
    "roadmap": [
      "Education degree",
      "Training",
      "Teaching job"
    ],
    "courses": [
      {
        "name": "High School Teacher Course 1",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "High School Teacher Course 2",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "High School Teacher Course 3",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "High School Teacher Course 4",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "High School Teacher Course 5",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "High School Teacher Course 6",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "High School Teacher Course 7",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "High School Teacher Course 8",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "High School Teacher Course 9",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "High School Teacher Course 10",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "High School Teacher Course 11",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "High School Teacher Course 12",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "High School Teacher Course 13",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "High School Teacher Course 14",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "High School Teacher Course 15",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      }
    ]
  },
  {
    "id": 43,
    "title": "College Professor",
    "category": "education",
    "icon": "fa-chalkboard-teacher",
    "salary": "\u20b93-15 LPA",
    "salaryRange": "medium",
    "description": "Teach university courses and research",
    "requirements": [
      "B.Ed/M.Ed"
    ],
    "skills": [
      "Teaching",
      "Communication"
    ],
    "benefits": [
      "Job satisfaction",
      "Respect",
      "Holidays"
    ],
    "growth": "Good",
    "roadmap": [
      "Education degree",
      "Training",
      "Teaching job"
    ],
    "courses": [
      {
        "name": "College Professor Course 1",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "College Professor Course 2",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "College Professor Course 3",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "College Professor Course 4",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "College Professor Course 5",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "College Professor Course 6",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "College Professor Course 7",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "College Professor Course 8",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "College Professor Course 9",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "College Professor Course 10",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "College Professor Course 11",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "College Professor Course 12",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "College Professor Course 13",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "College Professor Course 14",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "College Professor Course 15",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      }
    ]
  },
  {
    "id": 44,
    "title": "School Counselor",
    "category": "education",
    "icon": "fa-chalkboard-teacher",
    "salary": "\u20b93-15 LPA",
    "salaryRange": "medium",
    "description": "Guide students academically",
    "requirements": [
      "B.Ed/M.Ed"
    ],
    "skills": [
      "Teaching",
      "Communication"
    ],
    "benefits": [
      "Job satisfaction",
      "Respect",
      "Holidays"
    ],
    "growth": "Good",
    "roadmap": [
      "Education degree",
      "Training",
      "Teaching job"
    ],
    "courses": [
      {
        "name": "School Counselor Course 1",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "School Counselor Course 2",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "School Counselor Course 3",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "School Counselor Course 4",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "School Counselor Course 5",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "School Counselor Course 6",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "School Counselor Course 7",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "School Counselor Course 8",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "School Counselor Course 9",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "School Counselor Course 10",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "School Counselor Course 11",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "School Counselor Course 12",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "School Counselor Course 13",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "School Counselor Course 14",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "School Counselor Course 15",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      }
    ]
  },
  {
    "id": 45,
    "title": "Special Education Teacher",
    "category": "education",
    "icon": "fa-chalkboard-teacher",
    "salary": "\u20b93-15 LPA",
    "salaryRange": "medium",
    "description": "Work with special needs students",
    "requirements": [
      "B.Ed/M.Ed"
    ],
    "skills": [
      "Teaching",
      "Communication"
    ],
    "benefits": [
      "Job satisfaction",
      "Respect",
      "Holidays"
    ],
    "growth": "Good",
    "roadmap": [
      "Education degree",
      "Training",
      "Teaching job"
    ],
    "courses": [
      {
        "name": "Special Education Teacher Course 1",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Special Education Teacher Course 2",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Special Education Teacher Course 3",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Special Education Teacher Course 4",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Special Education Teacher Course 5",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Special Education Teacher Course 6",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Special Education Teacher Course 7",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Special Education Teacher Course 8",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Special Education Teacher Course 9",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Special Education Teacher Course 10",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Special Education Teacher Course 11",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Special Education Teacher Course 12",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Special Education Teacher Course 13",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Special Education Teacher Course 14",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Special Education Teacher Course 15",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      }
    ]
  },
  {
    "id": 46,
    "title": "Online Course Creator",
    "category": "education",
    "icon": "fa-chalkboard-teacher",
    "salary": "\u20b93-15 LPA",
    "salaryRange": "medium",
    "description": "Create digital educational content",
    "requirements": [
      "B.Ed/M.Ed"
    ],
    "skills": [
      "Teaching",
      "Communication"
    ],
    "benefits": [
      "Job satisfaction",
      "Respect",
      "Holidays"
    ],
    "growth": "Good",
    "roadmap": [
      "Education degree",
      "Training",
      "Teaching job"
    ],
    "courses": [
      {
        "name": "Online Course Creator Course 1",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Online Course Creator Course 2",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Online Course Creator Course 3",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Online Course Creator Course 4",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Online Course Creator Course 5",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Online Course Creator Course 6",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Online Course Creator Course 7",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Online Course Creator Course 8",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Online Course Creator Course 9",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Online Course Creator Course 10",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Online Course Creator Course 11",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Online Course Creator Course 12",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Online Course Creator Course 13",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Online Course Creator Course 14",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Online Course Creator Course 15",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      }
    ]
  },
  {
    "id": 47,
    "title": "Corporate Trainer",
    "category": "education",
    "icon": "fa-chalkboard-teacher",
    "salary": "\u20b93-15 LPA",
    "salaryRange": "medium",
    "description": "Provide professional training",
    "requirements": [
      "B.Ed/M.Ed"
    ],
    "skills": [
      "Teaching",
      "Communication"
    ],
    "benefits": [
      "Job satisfaction",
      "Respect",
      "Holidays"
    ],
    "growth": "Good",
    "roadmap": [
      "Education degree",
      "Training",
      "Teaching job"
    ],
    "courses": [
      {
        "name": "Corporate Trainer Course 1",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Corporate Trainer Course 2",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Corporate Trainer Course 3",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Corporate Trainer Course 4",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Corporate Trainer Course 5",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Corporate Trainer Course 6",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Corporate Trainer Course 7",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Corporate Trainer Course 8",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Corporate Trainer Course 9",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Corporate Trainer Course 10",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Corporate Trainer Course 11",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Corporate Trainer Course 12",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Corporate Trainer Course 13",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Corporate Trainer Course 14",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Corporate Trainer Course 15",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      }
    ]
  },
  {
    "id": 48,
    "title": "Librarian",
    "category": "education",
    "icon": "fa-chalkboard-teacher",
    "salary": "\u20b93-15 LPA",
    "salaryRange": "medium",
    "description": "Manage library resources",
    "requirements": [
      "B.Ed/M.Ed"
    ],
    "skills": [
      "Teaching",
      "Communication"
    ],
    "benefits": [
      "Job satisfaction",
      "Respect",
      "Holidays"
    ],
    "growth": "Good",
    "roadmap": [
      "Education degree",
      "Training",
      "Teaching job"
    ],
    "courses": [
      {
        "name": "Librarian Course 1",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Librarian Course 2",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Librarian Course 3",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Librarian Course 4",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Librarian Course 5",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Librarian Course 6",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Librarian Course 7",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Librarian Course 8",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Librarian Course 9",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Librarian Course 10",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Librarian Course 11",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Librarian Course 12",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Librarian Course 13",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Librarian Course 14",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Librarian Course 15",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      }
    ]
  },
  {
    "id": 49,
    "title": "Education Administrator",
    "category": "education",
    "icon": "fa-chalkboard-teacher",
    "salary": "\u20b93-15 LPA",
    "salaryRange": "medium",
    "description": "Oversee school operations",
    "requirements": [
      "B.Ed/M.Ed"
    ],
    "skills": [
      "Teaching",
      "Communication"
    ],
    "benefits": [
      "Job satisfaction",
      "Respect",
      "Holidays"
    ],
    "growth": "Good",
    "roadmap": [
      "Education degree",
      "Training",
      "Teaching job"
    ],
    "courses": [
      {
        "name": "Education Administrator Course 1",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Education Administrator Course 2",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Education Administrator Course 3",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Education Administrator Course 4",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Education Administrator Course 5",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Education Administrator Course 6",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Education Administrator Course 7",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Education Administrator Course 8",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Education Administrator Course 9",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Education Administrator Course 10",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Education Administrator Course 11",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Education Administrator Course 12",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Education Administrator Course 13",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Education Administrator Course 14",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Education Administrator Course 15",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      }
    ]
  },
  {
    "id": 50,
    "title": "Curriculum Developer",
    "category": "education",
    "icon": "fa-chalkboard-teacher",
    "salary": "\u20b93-15 LPA",
    "salaryRange": "medium",
    "description": "Design educational programs",
    "requirements": [
      "B.Ed/M.Ed"
    ],
    "skills": [
      "Teaching",
      "Communication"
    ],
    "benefits": [
      "Job satisfaction",
      "Respect",
      "Holidays"
    ],
    "growth": "Good",
    "roadmap": [
      "Education degree",
      "Training",
      "Teaching job"
    ],
    "courses": [
      {
        "name": "Curriculum Developer Course 1",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Curriculum Developer Course 2",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Curriculum Developer Course 3",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Curriculum Developer Course 4",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Curriculum Developer Course 5",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Curriculum Developer Course 6",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Curriculum Developer Course 7",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Curriculum Developer Course 8",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Curriculum Developer Course 9",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Curriculum Developer Course 10",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Curriculum Developer Course 11",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Curriculum Developer Course 12",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Curriculum Developer Course 13",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Curriculum Developer Course 14",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Curriculum Developer Course 15",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      }
    ]
  },
  {
    "id": 51,
    "title": "Graphic Designer",
    "category": "creative",
    "icon": "fa-palette",
    "salary": "\u20b92-15 LPA",
    "salaryRange": "medium",
    "description": "Create visual content for brands",
    "requirements": [
      "Design degree/portfolio"
    ],
    "skills": [
      "Creativity",
      "Design tools"
    ],
    "benefits": [
      "Creative freedom",
      "Freelance options"
    ],
    "growth": "Good",
    "roadmap": [
      "Learn design",
      "Build portfolio",
      "Freelance/Job"
    ],
    "courses": [
      {
        "name": "Graphic Designer Course 1",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Graphic Designer Course 2",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Graphic Designer Course 3",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Graphic Designer Course 4",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Graphic Designer Course 5",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Graphic Designer Course 6",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Graphic Designer Course 7",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Graphic Designer Course 8",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Graphic Designer Course 9",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Graphic Designer Course 10",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Graphic Designer Course 11",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Graphic Designer Course 12",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Graphic Designer Course 13",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Graphic Designer Course 14",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Graphic Designer Course 15",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      }
    ]
  },
  {
    "id": 52,
    "title": "UI/UX Designer",
    "category": "creative",
    "icon": "fa-palette",
    "salary": "\u20b92-15 LPA",
    "salaryRange": "medium",
    "description": "Design user interfaces and experiences",
    "requirements": [
      "Design degree/portfolio"
    ],
    "skills": [
      "Creativity",
      "Design tools"
    ],
    "benefits": [
      "Creative freedom",
      "Freelance options"
    ],
    "growth": "Good",
    "roadmap": [
      "Learn design",
      "Build portfolio",
      "Freelance/Job"
    ],
    "courses": [
      {
        "name": "UI/UX Designer Course 1",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "UI/UX Designer Course 2",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "UI/UX Designer Course 3",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "UI/UX Designer Course 4",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "UI/UX Designer Course 5",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "UI/UX Designer Course 6",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "UI/UX Designer Course 7",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "UI/UX Designer Course 8",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "UI/UX Designer Course 9",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "UI/UX Designer Course 10",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "UI/UX Designer Course 11",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "UI/UX Designer Course 12",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "UI/UX Designer Course 13",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "UI/UX Designer Course 14",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "UI/UX Designer Course 15",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      }
    ]
  },
  {
    "id": 53,
    "title": "Animator",
    "category": "creative",
    "icon": "fa-palette",
    "salary": "\u20b92-15 LPA",
    "salaryRange": "medium",
    "description": "Create animated content",
    "requirements": [
      "Design degree/portfolio"
    ],
    "skills": [
      "Creativity",
      "Design tools"
    ],
    "benefits": [
      "Creative freedom",
      "Freelance options"
    ],
    "growth": "Good",
    "roadmap": [
      "Learn design",
      "Build portfolio",
      "Freelance/Job"
    ],
    "courses": [
      {
        "name": "Animator Course 1",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Animator Course 2",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Animator Course 3",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Animator Course 4",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Animator Course 5",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Animator Course 6",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Animator Course 7",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Animator Course 8",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Animator Course 9",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Animator Course 10",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Animator Course 11",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Animator Course 12",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Animator Course 13",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Animator Course 14",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Animator Course 15",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      }
    ]
  },
  {
    "id": 54,
    "title": "Fashion Designer",
    "category": "creative",
    "icon": "fa-palette",
    "salary": "\u20b92-15 LPA",
    "salaryRange": "medium",
    "description": "Design clothing and accessories",
    "requirements": [
      "Design degree/portfolio"
    ],
    "skills": [
      "Creativity",
      "Design tools"
    ],
    "benefits": [
      "Creative freedom",
      "Freelance options"
    ],
    "growth": "Good",
    "roadmap": [
      "Learn design",
      "Build portfolio",
      "Freelance/Job"
    ],
    "courses": [
      {
        "name": "Fashion Designer Course 1",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Fashion Designer Course 2",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Fashion Designer Course 3",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Fashion Designer Course 4",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Fashion Designer Course 5",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Fashion Designer Course 6",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Fashion Designer Course 7",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Fashion Designer Course 8",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Fashion Designer Course 9",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Fashion Designer Course 10",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Fashion Designer Course 11",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Fashion Designer Course 12",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Fashion Designer Course 13",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Fashion Designer Course 14",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Fashion Designer Course 15",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      }
    ]
  },
  {
    "id": 55,
    "title": "Interior Designer",
    "category": "creative",
    "icon": "fa-palette",
    "salary": "\u20b92-15 LPA",
    "salaryRange": "medium",
    "description": "Design interior spaces",
    "requirements": [
      "Design degree/portfolio"
    ],
    "skills": [
      "Creativity",
      "Design tools"
    ],
    "benefits": [
      "Creative freedom",
      "Freelance options"
    ],
    "growth": "Good",
    "roadmap": [
      "Learn design",
      "Build portfolio",
      "Freelance/Job"
    ],
    "courses": [
      {
        "name": "Interior Designer Course 1",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Interior Designer Course 2",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Interior Designer Course 3",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Interior Designer Course 4",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Interior Designer Course 5",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Interior Designer Course 6",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Interior Designer Course 7",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Interior Designer Course 8",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Interior Designer Course 9",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Interior Designer Course 10",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Interior Designer Course 11",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Interior Designer Course 12",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Interior Designer Course 13",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Interior Designer Course 14",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Interior Designer Course 15",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      }
    ]
  },
  {
    "id": 56,
    "title": "Photographer",
    "category": "creative",
    "icon": "fa-palette",
    "salary": "\u20b92-15 LPA",
    "salaryRange": "medium",
    "description": "Capture images professionally",
    "requirements": [
      "Design degree/portfolio"
    ],
    "skills": [
      "Creativity",
      "Design tools"
    ],
    "benefits": [
      "Creative freedom",
      "Freelance options"
    ],
    "growth": "Good",
    "roadmap": [
      "Learn design",
      "Build portfolio",
      "Freelance/Job"
    ],
    "courses": [
      {
        "name": "Photographer Course 1",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Photographer Course 2",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Photographer Course 3",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Photographer Course 4",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Photographer Course 5",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Photographer Course 6",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Photographer Course 7",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Photographer Course 8",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Photographer Course 9",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Photographer Course 10",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Photographer Course 11",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Photographer Course 12",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Photographer Course 13",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Photographer Course 14",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Photographer Course 15",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      }
    ]
  },
  {
    "id": 57,
    "title": "Video Editor",
    "category": "creative",
    "icon": "fa-palette",
    "salary": "\u20b92-15 LPA",
    "salaryRange": "medium",
    "description": "Edit video content",
    "requirements": [
      "Design degree/portfolio"
    ],
    "skills": [
      "Creativity",
      "Design tools"
    ],
    "benefits": [
      "Creative freedom",
      "Freelance options"
    ],
    "growth": "Good",
    "roadmap": [
      "Learn design",
      "Build portfolio",
      "Freelance/Job"
    ],
    "courses": [
      {
        "name": "Video Editor Course 1",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Video Editor Course 2",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Video Editor Course 3",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Video Editor Course 4",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Video Editor Course 5",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Video Editor Course 6",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Video Editor Course 7",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Video Editor Course 8",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Video Editor Course 9",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Video Editor Course 10",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Video Editor Course 11",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Video Editor Course 12",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Video Editor Course 13",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Video Editor Course 14",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Video Editor Course 15",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      }
    ]
  },
  {
    "id": 58,
    "title": "Illustrator",
    "category": "creative",
    "icon": "fa-palette",
    "salary": "\u20b92-15 LPA",
    "salaryRange": "medium",
    "description": "Create original artwork",
    "requirements": [
      "Design degree/portfolio"
    ],
    "skills": [
      "Creativity",
      "Design tools"
    ],
    "benefits": [
      "Creative freedom",
      "Freelance options"
    ],
    "growth": "Good",
    "roadmap": [
      "Learn design",
      "Build portfolio",
      "Freelance/Job"
    ],
    "courses": [
      {
        "name": "Illustrator Course 1",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Illustrator Course 2",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Illustrator Course 3",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Illustrator Course 4",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Illustrator Course 5",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Illustrator Course 6",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Illustrator Course 7",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Illustrator Course 8",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Illustrator Course 9",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Illustrator Course 10",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Illustrator Course 11",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Illustrator Course 12",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Illustrator Course 13",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Illustrator Course 14",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Illustrator Course 15",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      }
    ]
  },
  {
    "id": 59,
    "title": "Product Designer",
    "category": "creative",
    "icon": "fa-palette",
    "salary": "\u20b92-15 LPA",
    "salaryRange": "medium",
    "description": "Design physical and digital products",
    "requirements": [
      "Design degree/portfolio"
    ],
    "skills": [
      "Creativity",
      "Design tools"
    ],
    "benefits": [
      "Creative freedom",
      "Freelance options"
    ],
    "growth": "Good",
    "roadmap": [
      "Learn design",
      "Build portfolio",
      "Freelance/Job"
    ],
    "courses": [
      {
        "name": "Product Designer Course 1",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Product Designer Course 2",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Product Designer Course 3",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Product Designer Course 4",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Product Designer Course 5",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Product Designer Course 6",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Product Designer Course 7",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Product Designer Course 8",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Product Designer Course 9",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Product Designer Course 10",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Product Designer Course 11",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Product Designer Course 12",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Product Designer Course 13",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Product Designer Course 14",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Product Designer Course 15",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      }
    ]
  },
  {
    "id": 60,
    "title": "Web Designer",
    "category": "creative",
    "icon": "fa-palette",
    "salary": "\u20b92-15 LPA",
    "salaryRange": "medium",
    "description": "Design website layouts",
    "requirements": [
      "Design degree/portfolio"
    ],
    "skills": [
      "Creativity",
      "Design tools"
    ],
    "benefits": [
      "Creative freedom",
      "Freelance options"
    ],
    "growth": "Good",
    "roadmap": [
      "Learn design",
      "Build portfolio",
      "Freelance/Job"
    ],
    "courses": [
      {
        "name": "Web Designer Course 1",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Web Designer Course 2",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Web Designer Course 3",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Web Designer Course 4",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Web Designer Course 5",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Web Designer Course 6",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Web Designer Course 7",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Web Designer Course 8",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Web Designer Course 9",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Web Designer Course 10",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Web Designer Course 11",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Web Designer Course 12",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Web Designer Course 13",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Web Designer Course 14",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Web Designer Course 15",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      }
    ]
  },
  {
    "id": 61,
    "title": "Journalist",
    "category": "media",
    "icon": "fa-newspaper",
    "salary": "\u20b92-12 LPA",
    "salaryRange": "medium",
    "description": "Report news and investigate stories",
    "requirements": [
      "Journalism/Communications degree"
    ],
    "skills": [
      "Writing",
      "Communication"
    ],
    "benefits": [
      "Creative work",
      "Flexible hours"
    ],
    "growth": "Good",
    "roadmap": [
      "Learn journalism",
      "Build portfolio",
      "Get experience"
    ],
    "courses": [
      {
        "name": "Journalist Course 1",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Journalist Course 2",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Journalist Course 3",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Journalist Course 4",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Journalist Course 5",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Journalist Course 6",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Journalist Course 7",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Journalist Course 8",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Journalist Course 9",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Journalist Course 10",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Journalist Course 11",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Journalist Course 12",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Journalist Course 13",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Journalist Course 14",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Journalist Course 15",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      }
    ]
  },
  {
    "id": 62,
    "title": "Content Writer",
    "category": "media",
    "icon": "fa-newspaper",
    "salary": "\u20b92-12 LPA",
    "salaryRange": "medium",
    "description": "Write content for websites and blogs",
    "requirements": [
      "Journalism/Communications degree"
    ],
    "skills": [
      "Writing",
      "Communication"
    ],
    "benefits": [
      "Creative work",
      "Flexible hours"
    ],
    "growth": "Good",
    "roadmap": [
      "Learn journalism",
      "Build portfolio",
      "Get experience"
    ],
    "courses": [
      {
        "name": "Content Writer Course 1",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Content Writer Course 2",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Content Writer Course 3",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Content Writer Course 4",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Content Writer Course 5",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Content Writer Course 6",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Content Writer Course 7",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Content Writer Course 8",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Content Writer Course 9",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Content Writer Course 10",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Content Writer Course 11",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Content Writer Course 12",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Content Writer Course 13",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Content Writer Course 14",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Content Writer Course 15",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      }
    ]
  },
  {
    "id": 63,
    "title": "Social Media Manager",
    "category": "media",
    "icon": "fa-newspaper",
    "salary": "\u20b92-12 LPA",
    "salaryRange": "medium",
    "description": "Manage social media accounts",
    "requirements": [
      "Journalism/Communications degree"
    ],
    "skills": [
      "Writing",
      "Communication"
    ],
    "benefits": [
      "Creative work",
      "Flexible hours"
    ],
    "growth": "Good",
    "roadmap": [
      "Learn journalism",
      "Build portfolio",
      "Get experience"
    ],
    "courses": [
      {
        "name": "Social Media Manager Course 1",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Social Media Manager Course 2",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Social Media Manager Course 3",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Social Media Manager Course 4",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Social Media Manager Course 5",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Social Media Manager Course 6",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Social Media Manager Course 7",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Social Media Manager Course 8",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Social Media Manager Course 9",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Social Media Manager Course 10",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Social Media Manager Course 11",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Social Media Manager Course 12",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Social Media Manager Course 13",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Social Media Manager Course 14",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Social Media Manager Course 15",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      }
    ]
  },
  {
    "id": 64,
    "title": "PR Specialist",
    "category": "media",
    "icon": "fa-newspaper",
    "salary": "\u20b92-12 LPA",
    "salaryRange": "medium",
    "description": "Manage public image",
    "requirements": [
      "Journalism/Communications degree"
    ],
    "skills": [
      "Writing",
      "Communication"
    ],
    "benefits": [
      "Creative work",
      "Flexible hours"
    ],
    "growth": "Good",
    "roadmap": [
      "Learn journalism",
      "Build portfolio",
      "Get experience"
    ],
    "courses": [
      {
        "name": "PR Specialist Course 1",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "PR Specialist Course 2",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "PR Specialist Course 3",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "PR Specialist Course 4",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "PR Specialist Course 5",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "PR Specialist Course 6",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "PR Specialist Course 7",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "PR Specialist Course 8",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "PR Specialist Course 9",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "PR Specialist Course 10",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "PR Specialist Course 11",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "PR Specialist Course 12",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "PR Specialist Course 13",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "PR Specialist Course 14",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "PR Specialist Course 15",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      }
    ]
  },
  {
    "id": 65,
    "title": "Broadcast Journalist",
    "category": "media",
    "icon": "fa-newspaper",
    "salary": "\u20b92-12 LPA",
    "salaryRange": "medium",
    "description": "Report news for TV/radio",
    "requirements": [
      "Journalism/Communications degree"
    ],
    "skills": [
      "Writing",
      "Communication"
    ],
    "benefits": [
      "Creative work",
      "Flexible hours"
    ],
    "growth": "Good",
    "roadmap": [
      "Learn journalism",
      "Build portfolio",
      "Get experience"
    ],
    "courses": [
      {
        "name": "Broadcast Journalist Course 1",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Broadcast Journalist Course 2",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Broadcast Journalist Course 3",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Broadcast Journalist Course 4",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Broadcast Journalist Course 5",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Broadcast Journalist Course 6",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Broadcast Journalist Course 7",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Broadcast Journalist Course 8",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Broadcast Journalist Course 9",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Broadcast Journalist Course 10",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Broadcast Journalist Course 11",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Broadcast Journalist Course 12",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Broadcast Journalist Course 13",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Broadcast Journalist Course 14",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Broadcast Journalist Course 15",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      }
    ]
  },
  {
    "id": 66,
    "title": "Copywriter",
    "category": "media",
    "icon": "fa-newspaper",
    "salary": "\u20b92-12 LPA",
    "salaryRange": "medium",
    "description": "Write advertising copy",
    "requirements": [
      "Journalism/Communications degree"
    ],
    "skills": [
      "Writing",
      "Communication"
    ],
    "benefits": [
      "Creative work",
      "Flexible hours"
    ],
    "growth": "Good",
    "roadmap": [
      "Learn journalism",
      "Build portfolio",
      "Get experience"
    ],
    "courses": [
      {
        "name": "Copywriter Course 1",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Copywriter Course 2",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Copywriter Course 3",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Copywriter Course 4",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Copywriter Course 5",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Copywriter Course 6",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Copywriter Course 7",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Copywriter Course 8",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Copywriter Course 9",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Copywriter Course 10",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Copywriter Course 11",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Copywriter Course 12",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Copywriter Course 13",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Copywriter Course 14",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Copywriter Course 15",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      }
    ]
  },
  {
    "id": 67,
    "title": "Podcaster",
    "category": "media",
    "icon": "fa-newspaper",
    "salary": "\u20b92-12 LPA",
    "salaryRange": "medium",
    "description": "Create audio content",
    "requirements": [
      "Journalism/Communications degree"
    ],
    "skills": [
      "Writing",
      "Communication"
    ],
    "benefits": [
      "Creative work",
      "Flexible hours"
    ],
    "growth": "Good",
    "roadmap": [
      "Learn journalism",
      "Build portfolio",
      "Get experience"
    ],
    "courses": [
      {
        "name": "Podcaster Course 1",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Podcaster Course 2",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Podcaster Course 3",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Podcaster Course 4",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Podcaster Course 5",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Podcaster Course 6",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Podcaster Course 7",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Podcaster Course 8",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Podcaster Course 9",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Podcaster Course 10",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Podcaster Course 11",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Podcaster Course 12",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Podcaster Course 13",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Podcaster Course 14",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Podcaster Course 15",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      }
    ]
  },
  {
    "id": 68,
    "title": "Film Producer",
    "category": "media",
    "icon": "fa-newspaper",
    "salary": "\u20b92-12 LPA",
    "salaryRange": "medium",
    "description": "Oversee film production",
    "requirements": [
      "Journalism/Communications degree"
    ],
    "skills": [
      "Writing",
      "Communication"
    ],
    "benefits": [
      "Creative work",
      "Flexible hours"
    ],
    "growth": "Good",
    "roadmap": [
      "Learn journalism",
      "Build portfolio",
      "Get experience"
    ],
    "courses": [
      {
        "name": "Film Producer Course 1",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Film Producer Course 2",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Film Producer Course 3",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Film Producer Course 4",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Film Producer Course 5",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Film Producer Course 6",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Film Producer Course 7",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Film Producer Course 8",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Film Producer Course 9",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Film Producer Course 10",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Film Producer Course 11",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Film Producer Course 12",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Film Producer Course 13",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Film Producer Course 14",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Film Producer Course 15",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      }
    ]
  },
  {
    "id": 69,
    "title": "TV Producer",
    "category": "media",
    "icon": "fa-newspaper",
    "salary": "\u20b92-12 LPA",
    "salaryRange": "medium",
    "description": "Plan television programs",
    "requirements": [
      "Journalism/Communications degree"
    ],
    "skills": [
      "Writing",
      "Communication"
    ],
    "benefits": [
      "Creative work",
      "Flexible hours"
    ],
    "growth": "Good",
    "roadmap": [
      "Learn journalism",
      "Build portfolio",
      "Get experience"
    ],
    "courses": [
      {
        "name": "TV Producer Course 1",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "TV Producer Course 2",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "TV Producer Course 3",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "TV Producer Course 4",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "TV Producer Course 5",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "TV Producer Course 6",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "TV Producer Course 7",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "TV Producer Course 8",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "TV Producer Course 9",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "TV Producer Course 10",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "TV Producer Course 11",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "TV Producer Course 12",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "TV Producer Course 13",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "TV Producer Course 14",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "TV Producer Course 15",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      }
    ]
  },
  {
    "id": 70,
    "title": "Communications Director",
    "category": "media",
    "icon": "fa-newspaper",
    "salary": "\u20b92-12 LPA",
    "salaryRange": "medium",
    "description": "Lead organizational communications",
    "requirements": [
      "Journalism/Communications degree"
    ],
    "skills": [
      "Writing",
      "Communication"
    ],
    "benefits": [
      "Creative work",
      "Flexible hours"
    ],
    "growth": "Good",
    "roadmap": [
      "Learn journalism",
      "Build portfolio",
      "Get experience"
    ],
    "courses": [
      {
        "name": "Communications Director Course 1",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Communications Director Course 2",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Communications Director Course 3",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Communications Director Course 4",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Communications Director Course 5",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Communications Director Course 6",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Communications Director Course 7",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Communications Director Course 8",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Communications Director Course 9",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Communications Director Course 10",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Communications Director Course 11",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Communications Director Course 12",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Communications Director Course 13",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Communications Director Course 14",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Communications Director Course 15",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      }
    ]
  },
  {
    "id": 71,
    "title": "Biologist",
    "category": "science",
    "icon": "fa-flask",
    "salary": "\u20b93-15 LPA",
    "salaryRange": "medium",
    "description": "Study living organisms",
    "requirements": [
      "Science degree",
      "Research skills"
    ],
    "skills": [
      "Analysis",
      "Lab work"
    ],
    "benefits": [
      "Research opportunities",
      "Knowledge"
    ],
    "growth": "Good",
    "roadmap": [
      "Science degree",
      "Research",
      "PhD optional"
    ],
    "courses": [
      {
        "name": "Biologist Course 1",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Biologist Course 2",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Biologist Course 3",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Biologist Course 4",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Biologist Course 5",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Biologist Course 6",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Biologist Course 7",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Biologist Course 8",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Biologist Course 9",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Biologist Course 10",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Biologist Course 11",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Biologist Course 12",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Biologist Course 13",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Biologist Course 14",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Biologist Course 15",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      }
    ]
  },
  {
    "id": 72,
    "title": "Chemist",
    "category": "science",
    "icon": "fa-flask",
    "salary": "\u20b93-15 LPA",
    "salaryRange": "medium",
    "description": "Research chemical properties",
    "requirements": [
      "Science degree",
      "Research skills"
    ],
    "skills": [
      "Analysis",
      "Lab work"
    ],
    "benefits": [
      "Research opportunities",
      "Knowledge"
    ],
    "growth": "Good",
    "roadmap": [
      "Science degree",
      "Research",
      "PhD optional"
    ],
    "courses": [
      {
        "name": "Chemist Course 1",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Chemist Course 2",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Chemist Course 3",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Chemist Course 4",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Chemist Course 5",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Chemist Course 6",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Chemist Course 7",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Chemist Course 8",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Chemist Course 9",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Chemist Course 10",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Chemist Course 11",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Chemist Course 12",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Chemist Course 13",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Chemist Course 14",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Chemist Course 15",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      }
    ]
  },
  {
    "id": 73,
    "title": "Physicist",
    "category": "science",
    "icon": "fa-flask",
    "salary": "\u20b93-15 LPA",
    "salaryRange": "medium",
    "description": "Study matter and energy",
    "requirements": [
      "Science degree",
      "Research skills"
    ],
    "skills": [
      "Analysis",
      "Lab work"
    ],
    "benefits": [
      "Research opportunities",
      "Knowledge"
    ],
    "growth": "Good",
    "roadmap": [
      "Science degree",
      "Research",
      "PhD optional"
    ],
    "courses": [
      {
        "name": "Physicist Course 1",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Physicist Course 2",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Physicist Course 3",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Physicist Course 4",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Physicist Course 5",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Physicist Course 6",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Physicist Course 7",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Physicist Course 8",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Physicist Course 9",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Physicist Course 10",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Physicist Course 11",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Physicist Course 12",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Physicist Course 13",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Physicist Course 14",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Physicist Course 15",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      }
    ]
  },
  {
    "id": 74,
    "title": "Research Scientist",
    "category": "science",
    "icon": "fa-flask",
    "salary": "\u20b93-15 LPA",
    "salaryRange": "medium",
    "description": "Conduct scientific experiments",
    "requirements": [
      "Science degree",
      "Research skills"
    ],
    "skills": [
      "Analysis",
      "Lab work"
    ],
    "benefits": [
      "Research opportunities",
      "Knowledge"
    ],
    "growth": "Good",
    "roadmap": [
      "Science degree",
      "Research",
      "PhD optional"
    ],
    "courses": [
      {
        "name": "Research Scientist Course 1",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Research Scientist Course 2",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Research Scientist Course 3",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Research Scientist Course 4",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Research Scientist Course 5",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Research Scientist Course 6",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Research Scientist Course 7",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Research Scientist Course 8",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Research Scientist Course 9",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Research Scientist Course 10",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Research Scientist Course 11",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Research Scientist Course 12",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Research Scientist Course 13",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Research Scientist Course 14",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Research Scientist Course 15",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      }
    ]
  },
  {
    "id": 75,
    "title": "Ecologist",
    "category": "science",
    "icon": "fa-flask",
    "salary": "\u20b93-15 LPA",
    "salaryRange": "medium",
    "description": "Study ecosystems",
    "requirements": [
      "Science degree",
      "Research skills"
    ],
    "skills": [
      "Analysis",
      "Lab work"
    ],
    "benefits": [
      "Research opportunities",
      "Knowledge"
    ],
    "growth": "Good",
    "roadmap": [
      "Science degree",
      "Research",
      "PhD optional"
    ],
    "courses": [
      {
        "name": "Ecologist Course 1",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Ecologist Course 2",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Ecologist Course 3",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Ecologist Course 4",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Ecologist Course 5",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Ecologist Course 6",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Ecologist Course 7",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Ecologist Course 8",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Ecologist Course 9",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Ecologist Course 10",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Ecologist Course 11",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Ecologist Course 12",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Ecologist Course 13",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Ecologist Course 14",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Ecologist Course 15",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      }
    ]
  },
  {
    "id": 76,
    "title": "Microbiologist",
    "category": "science",
    "icon": "fa-flask",
    "salary": "\u20b93-15 LPA",
    "salaryRange": "medium",
    "description": "Study microorganisms",
    "requirements": [
      "Science degree",
      "Research skills"
    ],
    "skills": [
      "Analysis",
      "Lab work"
    ],
    "benefits": [
      "Research opportunities",
      "Knowledge"
    ],
    "growth": "Good",
    "roadmap": [
      "Science degree",
      "Research",
      "PhD optional"
    ],
    "courses": [
      {
        "name": "Microbiologist Course 1",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Microbiologist Course 2",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Microbiologist Course 3",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Microbiologist Course 4",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Microbiologist Course 5",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Microbiologist Course 6",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Microbiologist Course 7",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Microbiologist Course 8",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Microbiologist Course 9",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Microbiologist Course 10",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Microbiologist Course 11",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Microbiologist Course 12",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Microbiologist Course 13",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Microbiologist Course 14",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Microbiologist Course 15",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      }
    ]
  },
  {
    "id": 77,
    "title": "Geologist",
    "category": "science",
    "icon": "fa-flask",
    "salary": "\u20b93-15 LPA",
    "salaryRange": "medium",
    "description": "Study Earth's structure",
    "requirements": [
      "Science degree",
      "Research skills"
    ],
    "skills": [
      "Analysis",
      "Lab work"
    ],
    "benefits": [
      "Research opportunities",
      "Knowledge"
    ],
    "growth": "Good",
    "roadmap": [
      "Science degree",
      "Research",
      "PhD optional"
    ],
    "courses": [
      {
        "name": "Geologist Course 1",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Geologist Course 2",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Geologist Course 3",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Geologist Course 4",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Geologist Course 5",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Geologist Course 6",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Geologist Course 7",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Geologist Course 8",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Geologist Course 9",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Geologist Course 10",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Geologist Course 11",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Geologist Course 12",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Geologist Course 13",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Geologist Course 14",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Geologist Course 15",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      }
    ]
  },
  {
    "id": 78,
    "title": "Lawyer/Attorney",
    "category": "law",
    "icon": "fa-gavel",
    "salary": "\u20b93-50 LPA",
    "salaryRange": "high",
    "description": "Represent clients in legal matters",
    "requirements": [
      "LLB degree"
    ],
    "skills": [
      "Legal knowledge",
      "Argumentation"
    ],
    "benefits": [
      "Respect",
      "Good income"
    ],
    "growth": "Good",
    "roadmap": [
      "Law degree",
      "Bar exam",
      "Practice"
    ],
    "courses": [
      {
        "name": "Lawyer/Attorney Course 1",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Lawyer/Attorney Course 2",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Lawyer/Attorney Course 3",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Lawyer/Attorney Course 4",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Lawyer/Attorney Course 5",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Lawyer/Attorney Course 6",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Lawyer/Attorney Course 7",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Lawyer/Attorney Course 8",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Lawyer/Attorney Course 9",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Lawyer/Attorney Course 10",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Lawyer/Attorney Course 11",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Lawyer/Attorney Course 12",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Lawyer/Attorney Course 13",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Lawyer/Attorney Course 14",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Lawyer/Attorney Course 15",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      }
    ]
  },
  {
    "id": 79,
    "title": "Paralegal",
    "category": "law",
    "icon": "fa-gavel",
    "salary": "\u20b93-50 LPA",
    "salaryRange": "high",
    "description": "Assist lawyers with research",
    "requirements": [
      "LLB degree"
    ],
    "skills": [
      "Legal knowledge",
      "Argumentation"
    ],
    "benefits": [
      "Respect",
      "Good income"
    ],
    "growth": "Good",
    "roadmap": [
      "Law degree",
      "Bar exam",
      "Practice"
    ],
    "courses": [
      {
        "name": "Paralegal Course 1",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Paralegal Course 2",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Paralegal Course 3",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Paralegal Course 4",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Paralegal Course 5",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Paralegal Course 6",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Paralegal Course 7",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Paralegal Course 8",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Paralegal Course 9",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Paralegal Course 10",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Paralegal Course 11",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Paralegal Course 12",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Paralegal Course 13",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Paralegal Course 14",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Paralegal Course 15",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      }
    ]
  },
  {
    "id": 80,
    "title": "Judge",
    "category": "law",
    "icon": "fa-gavel",
    "salary": "\u20b93-50 LPA",
    "salaryRange": "high",
    "description": "Preside over court proceedings",
    "requirements": [
      "LLB degree"
    ],
    "skills": [
      "Legal knowledge",
      "Argumentation"
    ],
    "benefits": [
      "Respect",
      "Good income"
    ],
    "growth": "Good",
    "roadmap": [
      "Law degree",
      "Bar exam",
      "Practice"
    ],
    "courses": [
      {
        "name": "Judge Course 1",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Judge Course 2",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Judge Course 3",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Judge Course 4",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Judge Course 5",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Judge Course 6",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Judge Course 7",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Judge Course 8",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Judge Course 9",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Judge Course 10",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Judge Course 11",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Judge Course 12",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Judge Course 13",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Judge Course 14",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Judge Course 15",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      }
    ]
  },
  {
    "id": 81,
    "title": "Legal Consultant",
    "category": "law",
    "icon": "fa-gavel",
    "salary": "\u20b93-50 LPA",
    "salaryRange": "high",
    "description": "Provide legal advice",
    "requirements": [
      "LLB degree"
    ],
    "skills": [
      "Legal knowledge",
      "Argumentation"
    ],
    "benefits": [
      "Respect",
      "Good income"
    ],
    "growth": "Good",
    "roadmap": [
      "Law degree",
      "Bar exam",
      "Practice"
    ],
    "courses": [
      {
        "name": "Legal Consultant Course 1",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Legal Consultant Course 2",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Legal Consultant Course 3",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Legal Consultant Course 4",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Legal Consultant Course 5",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Legal Consultant Course 6",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Legal Consultant Course 7",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Legal Consultant Course 8",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Legal Consultant Course 9",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Legal Consultant Course 10",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Legal Consultant Course 11",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Legal Consultant Course 12",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Legal Consultant Course 13",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Legal Consultant Course 14",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Legal Consultant Course 15",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      }
    ]
  },
  {
    "id": 82,
    "title": "Corporate Lawyer",
    "category": "law",
    "icon": "fa-gavel",
    "salary": "\u20b93-50 LPA",
    "salaryRange": "high",
    "description": "Handle business law",
    "requirements": [
      "LLB degree"
    ],
    "skills": [
      "Legal knowledge",
      "Argumentation"
    ],
    "benefits": [
      "Respect",
      "Good income"
    ],
    "growth": "Good",
    "roadmap": [
      "Law degree",
      "Bar exam",
      "Practice"
    ],
    "courses": [
      {
        "name": "Corporate Lawyer Course 1",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Corporate Lawyer Course 2",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Corporate Lawyer Course 3",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Corporate Lawyer Course 4",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Corporate Lawyer Course 5",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Corporate Lawyer Course 6",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Corporate Lawyer Course 7",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Corporate Lawyer Course 8",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Corporate Lawyer Course 9",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Corporate Lawyer Course 10",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Corporate Lawyer Course 11",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Corporate Lawyer Course 12",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Corporate Lawyer Course 13",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Corporate Lawyer Course 14",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Corporate Lawyer Course 15",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      }
    ]
  },
  {
    "id": 83,
    "title": "Electrician",
    "category": "trades",
    "icon": "fa-tools",
    "salary": "\u20b92-10 LPA",
    "salaryRange": "medium",
    "description": "Install and repair electrical systems",
    "requirements": [
      "Vocational training"
    ],
    "skills": [
      "Technical skills",
      "Hands-on work"
    ],
    "benefits": [
      "Job security",
      "Good income"
    ],
    "growth": "Good",
    "roadmap": [
      "Vocational training",
      "Apprenticeship",
      "License"
    ],
    "courses": [
      {
        "name": "Electrician Tutorial 1",
        "platform": "YouTube",
        "url": "https://youtube.com",
        "type": "Free"
      },
      {
        "name": "Electrician Tutorial 2",
        "platform": "YouTube",
        "url": "https://youtube.com",
        "type": "Free"
      },
      {
        "name": "Electrician Tutorial 3",
        "platform": "YouTube",
        "url": "https://youtube.com",
        "type": "Free"
      },
      {
        "name": "Electrician Tutorial 4",
        "platform": "YouTube",
        "url": "https://youtube.com",
        "type": "Free"
      },
      {
        "name": "Electrician Tutorial 5",
        "platform": "YouTube",
        "url": "https://youtube.com",
        "type": "Free"
      },
      {
        "name": "Electrician Tutorial 6",
        "platform": "YouTube",
        "url": "https://youtube.com",
        "type": "Free"
      },
      {
        "name": "Electrician Tutorial 7",
        "platform": "YouTube",
        "url": "https://youtube.com",
        "type": "Free"
      },
      {
        "name": "Electrician Tutorial 8",
        "platform": "YouTube",
        "url": "https://youtube.com",
        "type": "Free"
      },
      {
        "name": "Electrician Tutorial 9",
        "platform": "YouTube",
        "url": "https://youtube.com",
        "type": "Free"
      },
      {
        "name": "Electrician Tutorial 10",
        "platform": "YouTube",
        "url": "https://youtube.com",
        "type": "Free"
      },
      {
        "name": "Electrician Tutorial 11",
        "platform": "YouTube",
        "url": "https://youtube.com",
        "type": "Free"
      },
      {
        "name": "Electrician Tutorial 12",
        "platform": "YouTube",
        "url": "https://youtube.com",
        "type": "Free"
      },
      {
        "name": "Electrician Tutorial 13",
        "platform": "YouTube",
        "url": "https://youtube.com",
        "type": "Free"
      },
      {
        "name": "Electrician Tutorial 14",
        "platform": "YouTube",
        "url": "https://youtube.com",
        "type": "Free"
      },
      {
        "name": "Electrician Tutorial 15",
        "platform": "YouTube",
        "url": "https://youtube.com",
        "type": "Free"
      }
    ]
  },
  {
    "id": 84,
    "title": "Plumber",
    "category": "trades",
    "icon": "fa-tools",
    "salary": "\u20b92-10 LPA",
    "salaryRange": "medium",
    "description": "Install and repair water systems",
    "requirements": [
      "Vocational training"
    ],
    "skills": [
      "Technical skills",
      "Hands-on work"
    ],
    "benefits": [
      "Job security",
      "Good income"
    ],
    "growth": "Good",
    "roadmap": [
      "Vocational training",
      "Apprenticeship",
      "License"
    ],
    "courses": [
      {
        "name": "Plumber Tutorial 1",
        "platform": "YouTube",
        "url": "https://youtube.com",
        "type": "Free"
      },
      {
        "name": "Plumber Tutorial 2",
        "platform": "YouTube",
        "url": "https://youtube.com",
        "type": "Free"
      },
      {
        "name": "Plumber Tutorial 3",
        "platform": "YouTube",
        "url": "https://youtube.com",
        "type": "Free"
      },
      {
        "name": "Plumber Tutorial 4",
        "platform": "YouTube",
        "url": "https://youtube.com",
        "type": "Free"
      },
      {
        "name": "Plumber Tutorial 5",
        "platform": "YouTube",
        "url": "https://youtube.com",
        "type": "Free"
      },
      {
        "name": "Plumber Tutorial 6",
        "platform": "YouTube",
        "url": "https://youtube.com",
        "type": "Free"
      },
      {
        "name": "Plumber Tutorial 7",
        "platform": "YouTube",
        "url": "https://youtube.com",
        "type": "Free"
      },
      {
        "name": "Plumber Tutorial 8",
        "platform": "YouTube",
        "url": "https://youtube.com",
        "type": "Free"
      },
      {
        "name": "Plumber Tutorial 9",
        "platform": "YouTube",
        "url": "https://youtube.com",
        "type": "Free"
      },
      {
        "name": "Plumber Tutorial 10",
        "platform": "YouTube",
        "url": "https://youtube.com",
        "type": "Free"
      },
      {
        "name": "Plumber Tutorial 11",
        "platform": "YouTube",
        "url": "https://youtube.com",
        "type": "Free"
      },
      {
        "name": "Plumber Tutorial 12",
        "platform": "YouTube",
        "url": "https://youtube.com",
        "type": "Free"
      },
      {
        "name": "Plumber Tutorial 13",
        "platform": "YouTube",
        "url": "https://youtube.com",
        "type": "Free"
      },
      {
        "name": "Plumber Tutorial 14",
        "platform": "YouTube",
        "url": "https://youtube.com",
        "type": "Free"
      },
      {
        "name": "Plumber Tutorial 15",
        "platform": "YouTube",
        "url": "https://youtube.com",
        "type": "Free"
      }
    ]
  },
  {
    "id": 85,
    "title": "Carpenter",
    "category": "trades",
    "icon": "fa-tools",
    "salary": "\u20b92-10 LPA",
    "salaryRange": "medium",
    "description": "Construct and repair wooden structures",
    "requirements": [
      "Vocational training"
    ],
    "skills": [
      "Technical skills",
      "Hands-on work"
    ],
    "benefits": [
      "Job security",
      "Good income"
    ],
    "growth": "Good",
    "roadmap": [
      "Vocational training",
      "Apprenticeship",
      "License"
    ],
    "courses": [
      {
        "name": "Carpenter Tutorial 1",
        "platform": "YouTube",
        "url": "https://youtube.com",
        "type": "Free"
      },
      {
        "name": "Carpenter Tutorial 2",
        "platform": "YouTube",
        "url": "https://youtube.com",
        "type": "Free"
      },
      {
        "name": "Carpenter Tutorial 3",
        "platform": "YouTube",
        "url": "https://youtube.com",
        "type": "Free"
      },
      {
        "name": "Carpenter Tutorial 4",
        "platform": "YouTube",
        "url": "https://youtube.com",
        "type": "Free"
      },
      {
        "name": "Carpenter Tutorial 5",
        "platform": "YouTube",
        "url": "https://youtube.com",
        "type": "Free"
      },
      {
        "name": "Carpenter Tutorial 6",
        "platform": "YouTube",
        "url": "https://youtube.com",
        "type": "Free"
      },
      {
        "name": "Carpenter Tutorial 7",
        "platform": "YouTube",
        "url": "https://youtube.com",
        "type": "Free"
      },
      {
        "name": "Carpenter Tutorial 8",
        "platform": "YouTube",
        "url": "https://youtube.com",
        "type": "Free"
      },
      {
        "name": "Carpenter Tutorial 9",
        "platform": "YouTube",
        "url": "https://youtube.com",
        "type": "Free"
      },
      {
        "name": "Carpenter Tutorial 10",
        "platform": "YouTube",
        "url": "https://youtube.com",
        "type": "Free"
      },
      {
        "name": "Carpenter Tutorial 11",
        "platform": "YouTube",
        "url": "https://youtube.com",
        "type": "Free"
      },
      {
        "name": "Carpenter Tutorial 12",
        "platform": "YouTube",
        "url": "https://youtube.com",
        "type": "Free"
      },
      {
        "name": "Carpenter Tutorial 13",
        "platform": "YouTube",
        "url": "https://youtube.com",
        "type": "Free"
      },
      {
        "name": "Carpenter Tutorial 14",
        "platform": "YouTube",
        "url": "https://youtube.com",
        "type": "Free"
      },
      {
        "name": "Carpenter Tutorial 15",
        "platform": "YouTube",
        "url": "https://youtube.com",
        "type": "Free"
      }
    ]
  },
  {
    "id": 86,
    "title": "Welder",
    "category": "trades",
    "icon": "fa-tools",
    "salary": "\u20b92-10 LPA",
    "salaryRange": "medium",
    "description": "Join metal parts using welding",
    "requirements": [
      "Vocational training"
    ],
    "skills": [
      "Technical skills",
      "Hands-on work"
    ],
    "benefits": [
      "Job security",
      "Good income"
    ],
    "growth": "Good",
    "roadmap": [
      "Vocational training",
      "Apprenticeship",
      "License"
    ],
    "courses": [
      {
        "name": "Welder Tutorial 1",
        "platform": "YouTube",
        "url": "https://youtube.com",
        "type": "Free"
      },
      {
        "name": "Welder Tutorial 2",
        "platform": "YouTube",
        "url": "https://youtube.com",
        "type": "Free"
      },
      {
        "name": "Welder Tutorial 3",
        "platform": "YouTube",
        "url": "https://youtube.com",
        "type": "Free"
      },
      {
        "name": "Welder Tutorial 4",
        "platform": "YouTube",
        "url": "https://youtube.com",
        "type": "Free"
      },
      {
        "name": "Welder Tutorial 5",
        "platform": "YouTube",
        "url": "https://youtube.com",
        "type": "Free"
      },
      {
        "name": "Welder Tutorial 6",
        "platform": "YouTube",
        "url": "https://youtube.com",
        "type": "Free"
      },
      {
        "name": "Welder Tutorial 7",
        "platform": "YouTube",
        "url": "https://youtube.com",
        "type": "Free"
      },
      {
        "name": "Welder Tutorial 8",
        "platform": "YouTube",
        "url": "https://youtube.com",
        "type": "Free"
      },
      {
        "name": "Welder Tutorial 9",
        "platform": "YouTube",
        "url": "https://youtube.com",
        "type": "Free"
      },
      {
        "name": "Welder Tutorial 10",
        "platform": "YouTube",
        "url": "https://youtube.com",
        "type": "Free"
      },
      {
        "name": "Welder Tutorial 11",
        "platform": "YouTube",
        "url": "https://youtube.com",
        "type": "Free"
      },
      {
        "name": "Welder Tutorial 12",
        "platform": "YouTube",
        "url": "https://youtube.com",
        "type": "Free"
      },
      {
        "name": "Welder Tutorial 13",
        "platform": "YouTube",
        "url": "https://youtube.com",
        "type": "Free"
      },
      {
        "name": "Welder Tutorial 14",
        "platform": "YouTube",
        "url": "https://youtube.com",
        "type": "Free"
      },
      {
        "name": "Welder Tutorial 15",
        "platform": "YouTube",
        "url": "https://youtube.com",
        "type": "Free"
      }
    ]
  },
  {
    "id": 87,
    "title": "HVAC Technician",
    "category": "trades",
    "icon": "fa-tools",
    "salary": "\u20b92-10 LPA",
    "salaryRange": "medium",
    "description": "Install heating and cooling systems",
    "requirements": [
      "Vocational training"
    ],
    "skills": [
      "Technical skills",
      "Hands-on work"
    ],
    "benefits": [
      "Job security",
      "Good income"
    ],
    "growth": "Good",
    "roadmap": [
      "Vocational training",
      "Apprenticeship",
      "License"
    ],
    "courses": [
      {
        "name": "HVAC Technician Tutorial 1",
        "platform": "YouTube",
        "url": "https://youtube.com",
        "type": "Free"
      },
      {
        "name": "HVAC Technician Tutorial 2",
        "platform": "YouTube",
        "url": "https://youtube.com",
        "type": "Free"
      },
      {
        "name": "HVAC Technician Tutorial 3",
        "platform": "YouTube",
        "url": "https://youtube.com",
        "type": "Free"
      },
      {
        "name": "HVAC Technician Tutorial 4",
        "platform": "YouTube",
        "url": "https://youtube.com",
        "type": "Free"
      },
      {
        "name": "HVAC Technician Tutorial 5",
        "platform": "YouTube",
        "url": "https://youtube.com",
        "type": "Free"
      },
      {
        "name": "HVAC Technician Tutorial 6",
        "platform": "YouTube",
        "url": "https://youtube.com",
        "type": "Free"
      },
      {
        "name": "HVAC Technician Tutorial 7",
        "platform": "YouTube",
        "url": "https://youtube.com",
        "type": "Free"
      },
      {
        "name": "HVAC Technician Tutorial 8",
        "platform": "YouTube",
        "url": "https://youtube.com",
        "type": "Free"
      },
      {
        "name": "HVAC Technician Tutorial 9",
        "platform": "YouTube",
        "url": "https://youtube.com",
        "type": "Free"
      },
      {
        "name": "HVAC Technician Tutorial 10",
        "platform": "YouTube",
        "url": "https://youtube.com",
        "type": "Free"
      },
      {
        "name": "HVAC Technician Tutorial 11",
        "platform": "YouTube",
        "url": "https://youtube.com",
        "type": "Free"
      },
      {
        "name": "HVAC Technician Tutorial 12",
        "platform": "YouTube",
        "url": "https://youtube.com",
        "type": "Free"
      },
      {
        "name": "HVAC Technician Tutorial 13",
        "platform": "YouTube",
        "url": "https://youtube.com",
        "type": "Free"
      },
      {
        "name": "HVAC Technician Tutorial 14",
        "platform": "YouTube",
        "url": "https://youtube.com",
        "type": "Free"
      },
      {
        "name": "HVAC Technician Tutorial 15",
        "platform": "YouTube",
        "url": "https://youtube.com",
        "type": "Free"
      }
    ]
  },
  {
    "id": 88,
    "title": "Automotive Mechanic",
    "category": "trades",
    "icon": "fa-tools",
    "salary": "\u20b92-10 LPA",
    "salaryRange": "medium",
    "description": "Repair vehicles",
    "requirements": [
      "Vocational training"
    ],
    "skills": [
      "Technical skills",
      "Hands-on work"
    ],
    "benefits": [
      "Job security",
      "Good income"
    ],
    "growth": "Good",
    "roadmap": [
      "Vocational training",
      "Apprenticeship",
      "License"
    ],
    "courses": [
      {
        "name": "Automotive Mechanic Tutorial 1",
        "platform": "YouTube",
        "url": "https://youtube.com",
        "type": "Free"
      },
      {
        "name": "Automotive Mechanic Tutorial 2",
        "platform": "YouTube",
        "url": "https://youtube.com",
        "type": "Free"
      },
      {
        "name": "Automotive Mechanic Tutorial 3",
        "platform": "YouTube",
        "url": "https://youtube.com",
        "type": "Free"
      },
      {
        "name": "Automotive Mechanic Tutorial 4",
        "platform": "YouTube",
        "url": "https://youtube.com",
        "type": "Free"
      },
      {
        "name": "Automotive Mechanic Tutorial 5",
        "platform": "YouTube",
        "url": "https://youtube.com",
        "type": "Free"
      },
      {
        "name": "Automotive Mechanic Tutorial 6",
        "platform": "YouTube",
        "url": "https://youtube.com",
        "type": "Free"
      },
      {
        "name": "Automotive Mechanic Tutorial 7",
        "platform": "YouTube",
        "url": "https://youtube.com",
        "type": "Free"
      },
      {
        "name": "Automotive Mechanic Tutorial 8",
        "platform": "YouTube",
        "url": "https://youtube.com",
        "type": "Free"
      },
      {
        "name": "Automotive Mechanic Tutorial 9",
        "platform": "YouTube",
        "url": "https://youtube.com",
        "type": "Free"
      },
      {
        "name": "Automotive Mechanic Tutorial 10",
        "platform": "YouTube",
        "url": "https://youtube.com",
        "type": "Free"
      },
      {
        "name": "Automotive Mechanic Tutorial 11",
        "platform": "YouTube",
        "url": "https://youtube.com",
        "type": "Free"
      },
      {
        "name": "Automotive Mechanic Tutorial 12",
        "platform": "YouTube",
        "url": "https://youtube.com",
        "type": "Free"
      },
      {
        "name": "Automotive Mechanic Tutorial 13",
        "platform": "YouTube",
        "url": "https://youtube.com",
        "type": "Free"
      },
      {
        "name": "Automotive Mechanic Tutorial 14",
        "platform": "YouTube",
        "url": "https://youtube.com",
        "type": "Free"
      },
      {
        "name": "Automotive Mechanic Tutorial 15",
        "platform": "YouTube",
        "url": "https://youtube.com",
        "type": "Free"
      }
    ]
  },
  {
    "id": 89,
    "title": "Actor",
    "category": "arts",
    "icon": "fa-theater-masks",
    "salary": "\u20b92-15 LPA",
    "salaryRange": "medium",
    "description": "Perform in theater, film, TV",
    "requirements": [
      "Talent",
      "Training"
    ],
    "skills": [
      "Performance",
      "Creativity"
    ],
    "benefits": [
      "Creative freedom",
      "Passion career"
    ],
    "growth": "Variable",
    "roadmap": [
      "Training",
      "Practice",
      "Auditions",
      "Build career"
    ],
    "courses": [
      {
        "name": "Actor Tutorial 1",
        "platform": "YouTube",
        "url": "https://youtube.com",
        "type": "Free"
      },
      {
        "name": "Actor Tutorial 2",
        "platform": "YouTube",
        "url": "https://youtube.com",
        "type": "Free"
      },
      {
        "name": "Actor Tutorial 3",
        "platform": "YouTube",
        "url": "https://youtube.com",
        "type": "Free"
      },
      {
        "name": "Actor Tutorial 4",
        "platform": "YouTube",
        "url": "https://youtube.com",
        "type": "Free"
      },
      {
        "name": "Actor Tutorial 5",
        "platform": "YouTube",
        "url": "https://youtube.com",
        "type": "Free"
      },
      {
        "name": "Actor Tutorial 6",
        "platform": "YouTube",
        "url": "https://youtube.com",
        "type": "Free"
      },
      {
        "name": "Actor Tutorial 7",
        "platform": "YouTube",
        "url": "https://youtube.com",
        "type": "Free"
      },
      {
        "name": "Actor Tutorial 8",
        "platform": "YouTube",
        "url": "https://youtube.com",
        "type": "Free"
      },
      {
        "name": "Actor Tutorial 9",
        "platform": "YouTube",
        "url": "https://youtube.com",
        "type": "Free"
      },
      {
        "name": "Actor Tutorial 10",
        "platform": "YouTube",
        "url": "https://youtube.com",
        "type": "Free"
      },
      {
        "name": "Actor Tutorial 11",
        "platform": "YouTube",
        "url": "https://youtube.com",
        "type": "Free"
      },
      {
        "name": "Actor Tutorial 12",
        "platform": "YouTube",
        "url": "https://youtube.com",
        "type": "Free"
      },
      {
        "name": "Actor Tutorial 13",
        "platform": "YouTube",
        "url": "https://youtube.com",
        "type": "Free"
      },
      {
        "name": "Actor Tutorial 14",
        "platform": "YouTube",
        "url": "https://youtube.com",
        "type": "Free"
      },
      {
        "name": "Actor Tutorial 15",
        "platform": "YouTube",
        "url": "https://youtube.com",
        "type": "Free"
      }
    ]
  },
  {
    "id": 90,
    "title": "Musician",
    "category": "arts",
    "icon": "fa-theater-masks",
    "salary": "\u20b92-15 LPA",
    "salaryRange": "medium",
    "description": "Perform music and compose songs",
    "requirements": [
      "Talent",
      "Training"
    ],
    "skills": [
      "Performance",
      "Creativity"
    ],
    "benefits": [
      "Creative freedom",
      "Passion career"
    ],
    "growth": "Variable",
    "roadmap": [
      "Training",
      "Practice",
      "Auditions",
      "Build career"
    ],
    "courses": [
      {
        "name": "Musician Tutorial 1",
        "platform": "YouTube",
        "url": "https://youtube.com",
        "type": "Free"
      },
      {
        "name": "Musician Tutorial 2",
        "platform": "YouTube",
        "url": "https://youtube.com",
        "type": "Free"
      },
      {
        "name": "Musician Tutorial 3",
        "platform": "YouTube",
        "url": "https://youtube.com",
        "type": "Free"
      },
      {
        "name": "Musician Tutorial 4",
        "platform": "YouTube",
        "url": "https://youtube.com",
        "type": "Free"
      },
      {
        "name": "Musician Tutorial 5",
        "platform": "YouTube",
        "url": "https://youtube.com",
        "type": "Free"
      },
      {
        "name": "Musician Tutorial 6",
        "platform": "YouTube",
        "url": "https://youtube.com",
        "type": "Free"
      },
      {
        "name": "Musician Tutorial 7",
        "platform": "YouTube",
        "url": "https://youtube.com",
        "type": "Free"
      },
      {
        "name": "Musician Tutorial 8",
        "platform": "YouTube",
        "url": "https://youtube.com",
        "type": "Free"
      },
      {
        "name": "Musician Tutorial 9",
        "platform": "YouTube",
        "url": "https://youtube.com",
        "type": "Free"
      },
      {
        "name": "Musician Tutorial 10",
        "platform": "YouTube",
        "url": "https://youtube.com",
        "type": "Free"
      },
      {
        "name": "Musician Tutorial 11",
        "platform": "YouTube",
        "url": "https://youtube.com",
        "type": "Free"
      },
      {
        "name": "Musician Tutorial 12",
        "platform": "YouTube",
        "url": "https://youtube.com",
        "type": "Free"
      },
      {
        "name": "Musician Tutorial 13",
        "platform": "YouTube",
        "url": "https://youtube.com",
        "type": "Free"
      },
      {
        "name": "Musician Tutorial 14",
        "platform": "YouTube",
        "url": "https://youtube.com",
        "type": "Free"
      },
      {
        "name": "Musician Tutorial 15",
        "platform": "YouTube",
        "url": "https://youtube.com",
        "type": "Free"
      }
    ]
  },
  {
    "id": 91,
    "title": "Dancer",
    "category": "arts",
    "icon": "fa-theater-masks",
    "salary": "\u20b92-15 LPA",
    "salaryRange": "medium",
    "description": "Perform choreographed movements",
    "requirements": [
      "Talent",
      "Training"
    ],
    "skills": [
      "Performance",
      "Creativity"
    ],
    "benefits": [
      "Creative freedom",
      "Passion career"
    ],
    "growth": "Variable",
    "roadmap": [
      "Training",
      "Practice",
      "Auditions",
      "Build career"
    ],
    "courses": [
      {
        "name": "Dancer Tutorial 1",
        "platform": "YouTube",
        "url": "https://youtube.com",
        "type": "Free"
      },
      {
        "name": "Dancer Tutorial 2",
        "platform": "YouTube",
        "url": "https://youtube.com",
        "type": "Free"
      },
      {
        "name": "Dancer Tutorial 3",
        "platform": "YouTube",
        "url": "https://youtube.com",
        "type": "Free"
      },
      {
        "name": "Dancer Tutorial 4",
        "platform": "YouTube",
        "url": "https://youtube.com",
        "type": "Free"
      },
      {
        "name": "Dancer Tutorial 5",
        "platform": "YouTube",
        "url": "https://youtube.com",
        "type": "Free"
      },
      {
        "name": "Dancer Tutorial 6",
        "platform": "YouTube",
        "url": "https://youtube.com",
        "type": "Free"
      },
      {
        "name": "Dancer Tutorial 7",
        "platform": "YouTube",
        "url": "https://youtube.com",
        "type": "Free"
      },
      {
        "name": "Dancer Tutorial 8",
        "platform": "YouTube",
        "url": "https://youtube.com",
        "type": "Free"
      },
      {
        "name": "Dancer Tutorial 9",
        "platform": "YouTube",
        "url": "https://youtube.com",
        "type": "Free"
      },
      {
        "name": "Dancer Tutorial 10",
        "platform": "YouTube",
        "url": "https://youtube.com",
        "type": "Free"
      },
      {
        "name": "Dancer Tutorial 11",
        "platform": "YouTube",
        "url": "https://youtube.com",
        "type": "Free"
      },
      {
        "name": "Dancer Tutorial 12",
        "platform": "YouTube",
        "url": "https://youtube.com",
        "type": "Free"
      },
      {
        "name": "Dancer Tutorial 13",
        "platform": "YouTube",
        "url": "https://youtube.com",
        "type": "Free"
      },
      {
        "name": "Dancer Tutorial 14",
        "platform": "YouTube",
        "url": "https://youtube.com",
        "type": "Free"
      },
      {
        "name": "Dancer Tutorial 15",
        "platform": "YouTube",
        "url": "https://youtube.com",
        "type": "Free"
      }
    ]
  },
  {
    "id": 92,
    "title": "Theater Director",
    "category": "arts",
    "icon": "fa-theater-masks",
    "salary": "\u20b92-15 LPA",
    "salaryRange": "medium",
    "description": "Oversee theatrical productions",
    "requirements": [
      "Talent",
      "Training"
    ],
    "skills": [
      "Performance",
      "Creativity"
    ],
    "benefits": [
      "Creative freedom",
      "Passion career"
    ],
    "growth": "Variable",
    "roadmap": [
      "Training",
      "Practice",
      "Auditions",
      "Build career"
    ],
    "courses": [
      {
        "name": "Theater Director Tutorial 1",
        "platform": "YouTube",
        "url": "https://youtube.com",
        "type": "Free"
      },
      {
        "name": "Theater Director Tutorial 2",
        "platform": "YouTube",
        "url": "https://youtube.com",
        "type": "Free"
      },
      {
        "name": "Theater Director Tutorial 3",
        "platform": "YouTube",
        "url": "https://youtube.com",
        "type": "Free"
      },
      {
        "name": "Theater Director Tutorial 4",
        "platform": "YouTube",
        "url": "https://youtube.com",
        "type": "Free"
      },
      {
        "name": "Theater Director Tutorial 5",
        "platform": "YouTube",
        "url": "https://youtube.com",
        "type": "Free"
      },
      {
        "name": "Theater Director Tutorial 6",
        "platform": "YouTube",
        "url": "https://youtube.com",
        "type": "Free"
      },
      {
        "name": "Theater Director Tutorial 7",
        "platform": "YouTube",
        "url": "https://youtube.com",
        "type": "Free"
      },
      {
        "name": "Theater Director Tutorial 8",
        "platform": "YouTube",
        "url": "https://youtube.com",
        "type": "Free"
      },
      {
        "name": "Theater Director Tutorial 9",
        "platform": "YouTube",
        "url": "https://youtube.com",
        "type": "Free"
      },
      {
        "name": "Theater Director Tutorial 10",
        "platform": "YouTube",
        "url": "https://youtube.com",
        "type": "Free"
      },
      {
        "name": "Theater Director Tutorial 11",
        "platform": "YouTube",
        "url": "https://youtube.com",
        "type": "Free"
      },
      {
        "name": "Theater Director Tutorial 12",
        "platform": "YouTube",
        "url": "https://youtube.com",
        "type": "Free"
      },
      {
        "name": "Theater Director Tutorial 13",
        "platform": "YouTube",
        "url": "https://youtube.com",
        "type": "Free"
      },
      {
        "name": "Theater Director Tutorial 14",
        "platform": "YouTube",
        "url": "https://youtube.com",
        "type": "Free"
      },
      {
        "name": "Theater Director Tutorial 15",
        "platform": "YouTube",
        "url": "https://youtube.com",
        "type": "Free"
      }
    ]
  },
  {
    "id": 93,
    "title": "Voice Actor",
    "category": "arts",
    "icon": "fa-theater-masks",
    "salary": "\u20b92-15 LPA",
    "salaryRange": "medium",
    "description": "Provide voiceovers",
    "requirements": [
      "Talent",
      "Training"
    ],
    "skills": [
      "Performance",
      "Creativity"
    ],
    "benefits": [
      "Creative freedom",
      "Passion career"
    ],
    "growth": "Variable",
    "roadmap": [
      "Training",
      "Practice",
      "Auditions",
      "Build career"
    ],
    "courses": [
      {
        "name": "Voice Actor Tutorial 1",
        "platform": "YouTube",
        "url": "https://youtube.com",
        "type": "Free"
      },
      {
        "name": "Voice Actor Tutorial 2",
        "platform": "YouTube",
        "url": "https://youtube.com",
        "type": "Free"
      },
      {
        "name": "Voice Actor Tutorial 3",
        "platform": "YouTube",
        "url": "https://youtube.com",
        "type": "Free"
      },
      {
        "name": "Voice Actor Tutorial 4",
        "platform": "YouTube",
        "url": "https://youtube.com",
        "type": "Free"
      },
      {
        "name": "Voice Actor Tutorial 5",
        "platform": "YouTube",
        "url": "https://youtube.com",
        "type": "Free"
      },
      {
        "name": "Voice Actor Tutorial 6",
        "platform": "YouTube",
        "url": "https://youtube.com",
        "type": "Free"
      },
      {
        "name": "Voice Actor Tutorial 7",
        "platform": "YouTube",
        "url": "https://youtube.com",
        "type": "Free"
      },
      {
        "name": "Voice Actor Tutorial 8",
        "platform": "YouTube",
        "url": "https://youtube.com",
        "type": "Free"
      },
      {
        "name": "Voice Actor Tutorial 9",
        "platform": "YouTube",
        "url": "https://youtube.com",
        "type": "Free"
      },
      {
        "name": "Voice Actor Tutorial 10",
        "platform": "YouTube",
        "url": "https://youtube.com",
        "type": "Free"
      },
      {
        "name": "Voice Actor Tutorial 11",
        "platform": "YouTube",
        "url": "https://youtube.com",
        "type": "Free"
      },
      {
        "name": "Voice Actor Tutorial 12",
        "platform": "YouTube",
        "url": "https://youtube.com",
        "type": "Free"
      },
      {
        "name": "Voice Actor Tutorial 13",
        "platform": "YouTube",
        "url": "https://youtube.com",
        "type": "Free"
      },
      {
        "name": "Voice Actor Tutorial 14",
        "platform": "YouTube",
        "url": "https://youtube.com",
        "type": "Free"
      },
      {
        "name": "Voice Actor Tutorial 15",
        "platform": "YouTube",
        "url": "https://youtube.com",
        "type": "Free"
      }
    ]
  },
  {
    "id": 94,
    "title": "Social Worker",
    "category": "social",
    "icon": "fa-hands-helping",
    "salary": "\u20b92-10 LPA",
    "salaryRange": "medium",
    "description": "Help individuals and families",
    "requirements": [
      "Social work degree"
    ],
    "skills": [
      "Empathy",
      "Communication"
    ],
    "benefits": [
      "Helping people",
      "Job satisfaction"
    ],
    "growth": "Good",
    "roadmap": [
      "Social work degree",
      "Training",
      "Practice"
    ],
    "courses": [
      {
        "name": "Social Worker Course 1",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Social Worker Course 2",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Social Worker Course 3",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Social Worker Course 4",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Social Worker Course 5",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Social Worker Course 6",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Social Worker Course 7",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Social Worker Course 8",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Social Worker Course 9",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Social Worker Course 10",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Social Worker Course 11",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Social Worker Course 12",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Social Worker Course 13",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Social Worker Course 14",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Social Worker Course 15",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      }
    ]
  },
  {
    "id": 95,
    "title": "Counselor/Therapist",
    "category": "social",
    "icon": "fa-hands-helping",
    "salary": "\u20b92-10 LPA",
    "salaryRange": "medium",
    "description": "Provide mental health counseling",
    "requirements": [
      "Social work degree"
    ],
    "skills": [
      "Empathy",
      "Communication"
    ],
    "benefits": [
      "Helping people",
      "Job satisfaction"
    ],
    "growth": "Good",
    "roadmap": [
      "Social work degree",
      "Training",
      "Practice"
    ],
    "courses": [
      {
        "name": "Counselor/Therapist Course 1",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Counselor/Therapist Course 2",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Counselor/Therapist Course 3",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Counselor/Therapist Course 4",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Counselor/Therapist Course 5",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Counselor/Therapist Course 6",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Counselor/Therapist Course 7",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Counselor/Therapist Course 8",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Counselor/Therapist Course 9",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Counselor/Therapist Course 10",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Counselor/Therapist Course 11",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Counselor/Therapist Course 12",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Counselor/Therapist Course 13",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Counselor/Therapist Course 14",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Counselor/Therapist Course 15",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      }
    ]
  },
  {
    "id": 96,
    "title": "Nonprofit Manager",
    "category": "social",
    "icon": "fa-hands-helping",
    "salary": "\u20b92-10 LPA",
    "salaryRange": "medium",
    "description": "Lead charitable organizations",
    "requirements": [
      "Social work degree"
    ],
    "skills": [
      "Empathy",
      "Communication"
    ],
    "benefits": [
      "Helping people",
      "Job satisfaction"
    ],
    "growth": "Good",
    "roadmap": [
      "Social work degree",
      "Training",
      "Practice"
    ],
    "courses": [
      {
        "name": "Nonprofit Manager Course 1",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Nonprofit Manager Course 2",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Nonprofit Manager Course 3",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Nonprofit Manager Course 4",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Nonprofit Manager Course 5",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Nonprofit Manager Course 6",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Nonprofit Manager Course 7",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Nonprofit Manager Course 8",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Nonprofit Manager Course 9",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Nonprofit Manager Course 10",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Nonprofit Manager Course 11",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Nonprofit Manager Course 12",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Nonprofit Manager Course 13",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Nonprofit Manager Course 14",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Nonprofit Manager Course 15",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      }
    ]
  },
  {
    "id": 97,
    "title": "Community Organizer",
    "category": "social",
    "icon": "fa-hands-helping",
    "salary": "\u20b92-10 LPA",
    "salaryRange": "medium",
    "description": "Mobilize communities for change",
    "requirements": [
      "Social work degree"
    ],
    "skills": [
      "Empathy",
      "Communication"
    ],
    "benefits": [
      "Helping people",
      "Job satisfaction"
    ],
    "growth": "Good",
    "roadmap": [
      "Social work degree",
      "Training",
      "Practice"
    ],
    "courses": [
      {
        "name": "Community Organizer Course 1",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Community Organizer Course 2",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Community Organizer Course 3",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Community Organizer Course 4",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Community Organizer Course 5",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Community Organizer Course 6",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Community Organizer Course 7",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Community Organizer Course 8",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Community Organizer Course 9",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Community Organizer Course 10",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Community Organizer Course 11",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Community Organizer Course 12",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Community Organizer Course 13",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Community Organizer Course 14",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Community Organizer Course 15",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      }
    ]
  },
  {
    "id": 98,
    "title": "Chef",
    "category": "hospitality",
    "icon": "fa-hotel",
    "salary": "\u20b92-12 LPA",
    "salaryRange": "medium",
    "description": "Prepare meals and manage kitchen",
    "requirements": [
      "Hospitality degree"
    ],
    "skills": [
      "Customer service",
      "Management"
    ],
    "benefits": [
      "People interaction",
      "Travel opportunities"
    ],
    "growth": "Good",
    "roadmap": [
      "Hospitality training",
      "Experience",
      "Management role"
    ],
    "courses": [
      {
        "name": "Chef Course 1",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Chef Course 2",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Chef Course 3",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Chef Course 4",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Chef Course 5",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Chef Course 6",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Chef Course 7",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Chef Course 8",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Chef Course 9",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Chef Course 10",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Chef Course 11",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Chef Course 12",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Chef Course 13",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Chef Course 14",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Chef Course 15",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      }
    ]
  },
  {
    "id": 99,
    "title": "Hotel Manager",
    "category": "hospitality",
    "icon": "fa-hotel",
    "salary": "\u20b92-12 LPA",
    "salaryRange": "medium",
    "description": "Oversee hotel operations",
    "requirements": [
      "Hospitality degree"
    ],
    "skills": [
      "Customer service",
      "Management"
    ],
    "benefits": [
      "People interaction",
      "Travel opportunities"
    ],
    "growth": "Good",
    "roadmap": [
      "Hospitality training",
      "Experience",
      "Management role"
    ],
    "courses": [
      {
        "name": "Hotel Manager Course 1",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Hotel Manager Course 2",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Hotel Manager Course 3",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Hotel Manager Course 4",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Hotel Manager Course 5",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Hotel Manager Course 6",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Hotel Manager Course 7",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Hotel Manager Course 8",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Hotel Manager Course 9",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Hotel Manager Course 10",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Hotel Manager Course 11",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Hotel Manager Course 12",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Hotel Manager Course 13",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Hotel Manager Course 14",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Hotel Manager Course 15",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      }
    ]
  },
  {
    "id": 100,
    "title": "Event Planner",
    "category": "hospitality",
    "icon": "fa-hotel",
    "salary": "\u20b92-12 LPA",
    "salaryRange": "medium",
    "description": "Organize events and conferences",
    "requirements": [
      "Hospitality degree"
    ],
    "skills": [
      "Customer service",
      "Management"
    ],
    "benefits": [
      "People interaction",
      "Travel opportunities"
    ],
    "growth": "Good",
    "roadmap": [
      "Hospitality training",
      "Experience",
      "Management role"
    ],
    "courses": [
      {
        "name": "Event Planner Course 1",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Event Planner Course 2",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Event Planner Course 3",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Event Planner Course 4",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Event Planner Course 5",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Event Planner Course 6",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Event Planner Course 7",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Event Planner Course 8",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Event Planner Course 9",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Event Planner Course 10",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Event Planner Course 11",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Event Planner Course 12",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Event Planner Course 13",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Event Planner Course 14",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Event Planner Course 15",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      }
    ]
  },
  {
    "id": 101,
    "title": "Travel Agent",
    "category": "hospitality",
    "icon": "fa-hotel",
    "salary": "\u20b92-12 LPA",
    "salaryRange": "medium",
    "description": "Help clients plan trips",
    "requirements": [
      "Hospitality degree"
    ],
    "skills": [
      "Customer service",
      "Management"
    ],
    "benefits": [
      "People interaction",
      "Travel opportunities"
    ],
    "growth": "Good",
    "roadmap": [
      "Hospitality training",
      "Experience",
      "Management role"
    ],
    "courses": [
      {
        "name": "Travel Agent Course 1",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Travel Agent Course 2",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Travel Agent Course 3",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Travel Agent Course 4",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Travel Agent Course 5",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Travel Agent Course 6",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Travel Agent Course 7",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Travel Agent Course 8",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Travel Agent Course 9",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Travel Agent Course 10",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Travel Agent Course 11",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Travel Agent Course 12",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Travel Agent Course 13",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Travel Agent Course 14",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Travel Agent Course 15",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      }
    ]
  },
  {
    "id": 102,
    "title": "Restaurant Manager",
    "category": "hospitality",
    "icon": "fa-hotel",
    "salary": "\u20b92-12 LPA",
    "salaryRange": "medium",
    "description": "Manage restaurant operations",
    "requirements": [
      "Hospitality degree"
    ],
    "skills": [
      "Customer service",
      "Management"
    ],
    "benefits": [
      "People interaction",
      "Travel opportunities"
    ],
    "growth": "Good",
    "roadmap": [
      "Hospitality training",
      "Experience",
      "Management role"
    ],
    "courses": [
      {
        "name": "Restaurant Manager Course 1",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Restaurant Manager Course 2",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Restaurant Manager Course 3",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Restaurant Manager Course 4",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Restaurant Manager Course 5",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Restaurant Manager Course 6",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Restaurant Manager Course 7",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Restaurant Manager Course 8",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Restaurant Manager Course 9",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Restaurant Manager Course 10",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Restaurant Manager Course 11",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Restaurant Manager Course 12",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Restaurant Manager Course 13",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Restaurant Manager Course 14",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Restaurant Manager Course 15",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      }
    ]
  },
  {
    "id": 103,
    "title": "Environmental Scientist",
    "category": "environment",
    "icon": "fa-leaf",
    "salary": "\u20b93-15 LPA",
    "salaryRange": "medium",
    "description": "Study environmental issues",
    "requirements": [
      "Environmental degree"
    ],
    "skills": [
      "Analysis",
      "Fieldwork"
    ],
    "benefits": [
      "Environmental impact",
      "Outdoor work"
    ],
    "growth": "Good",
    "roadmap": [
      "Environmental education",
      "Fieldwork",
      "Career"
    ],
    "courses": [
      {
        "name": "Environmental Scientist Course 1",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Environmental Scientist Course 2",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Environmental Scientist Course 3",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Environmental Scientist Course 4",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Environmental Scientist Course 5",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Environmental Scientist Course 6",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Environmental Scientist Course 7",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Environmental Scientist Course 8",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Environmental Scientist Course 9",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Environmental Scientist Course 10",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Environmental Scientist Course 11",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Environmental Scientist Course 12",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Environmental Scientist Course 13",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Environmental Scientist Course 14",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Environmental Scientist Course 15",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      }
    ]
  },
  {
    "id": 104,
    "title": "Conservation Officer",
    "category": "environment",
    "icon": "fa-leaf",
    "salary": "\u20b93-15 LPA",
    "salaryRange": "medium",
    "description": "Protect wildlife and nature",
    "requirements": [
      "Environmental degree"
    ],
    "skills": [
      "Analysis",
      "Fieldwork"
    ],
    "benefits": [
      "Environmental impact",
      "Outdoor work"
    ],
    "growth": "Good",
    "roadmap": [
      "Environmental education",
      "Fieldwork",
      "Career"
    ],
    "courses": [
      {
        "name": "Conservation Officer Course 1",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Conservation Officer Course 2",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Conservation Officer Course 3",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Conservation Officer Course 4",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Conservation Officer Course 5",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Conservation Officer Course 6",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Conservation Officer Course 7",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Conservation Officer Course 8",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Conservation Officer Course 9",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Conservation Officer Course 10",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Conservation Officer Course 11",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Conservation Officer Course 12",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Conservation Officer Course 13",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Conservation Officer Course 14",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Conservation Officer Course 15",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      }
    ]
  },
  {
    "id": 105,
    "title": "Sustainability Consultant",
    "category": "environment",
    "icon": "fa-leaf",
    "salary": "\u20b93-15 LPA",
    "salaryRange": "medium",
    "description": "Help organizations go green",
    "requirements": [
      "Environmental degree"
    ],
    "skills": [
      "Analysis",
      "Fieldwork"
    ],
    "benefits": [
      "Environmental impact",
      "Outdoor work"
    ],
    "growth": "Good",
    "roadmap": [
      "Environmental education",
      "Fieldwork",
      "Career"
    ],
    "courses": [
      {
        "name": "Sustainability Consultant Course 1",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Sustainability Consultant Course 2",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Sustainability Consultant Course 3",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Sustainability Consultant Course 4",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Sustainability Consultant Course 5",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Sustainability Consultant Course 6",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Sustainability Consultant Course 7",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Sustainability Consultant Course 8",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Sustainability Consultant Course 9",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Sustainability Consultant Course 10",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Sustainability Consultant Course 11",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Sustainability Consultant Course 12",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Sustainability Consultant Course 13",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Sustainability Consultant Course 14",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Sustainability Consultant Course 15",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      }
    ]
  },
  {
    "id": 106,
    "title": "Farmer/Agricultural Manager",
    "category": "environment",
    "icon": "fa-leaf",
    "salary": "\u20b93-15 LPA",
    "salaryRange": "medium",
    "description": "Manage crop and livestock production",
    "requirements": [
      "Environmental degree"
    ],
    "skills": [
      "Analysis",
      "Fieldwork"
    ],
    "benefits": [
      "Environmental impact",
      "Outdoor work"
    ],
    "growth": "Good",
    "roadmap": [
      "Environmental education",
      "Fieldwork",
      "Career"
    ],
    "courses": [
      {
        "name": "Farmer/Agricultural Manager Course 1",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Farmer/Agricultural Manager Course 2",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Farmer/Agricultural Manager Course 3",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Farmer/Agricultural Manager Course 4",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Farmer/Agricultural Manager Course 5",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Farmer/Agricultural Manager Course 6",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Farmer/Agricultural Manager Course 7",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Farmer/Agricultural Manager Course 8",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Farmer/Agricultural Manager Course 9",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Farmer/Agricultural Manager Course 10",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Farmer/Agricultural Manager Course 11",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Farmer/Agricultural Manager Course 12",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Farmer/Agricultural Manager Course 13",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Farmer/Agricultural Manager Course 14",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Farmer/Agricultural Manager Course 15",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      }
    ]
  },
  {
    "id": 107,
    "title": "Urban Planner",
    "category": "environment",
    "icon": "fa-leaf",
    "salary": "\u20b93-15 LPA",
    "salaryRange": "medium",
    "description": "Design land use and communities",
    "requirements": [
      "Environmental degree"
    ],
    "skills": [
      "Analysis",
      "Fieldwork"
    ],
    "benefits": [
      "Environmental impact",
      "Outdoor work"
    ],
    "growth": "Good",
    "roadmap": [
      "Environmental education",
      "Fieldwork",
      "Career"
    ],
    "courses": [
      {
        "name": "Urban Planner Course 1",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Urban Planner Course 2",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Urban Planner Course 3",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Urban Planner Course 4",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Urban Planner Course 5",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Urban Planner Course 6",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Urban Planner Course 7",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Urban Planner Course 8",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Urban Planner Course 9",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Urban Planner Course 10",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Urban Planner Course 11",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Urban Planner Course 12",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Urban Planner Course 13",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Urban Planner Course 14",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Urban Planner Course 15",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      }
    ]
  },
  {
    "id": 108,
    "title": "Personal Trainer",
    "category": "sports",
    "icon": "fa-running",
    "salary": "\u20b92-12 LPA",
    "salaryRange": "medium",
    "description": "Design fitness programs for clients",
    "requirements": [
      "Sports/Nutrition degree"
    ],
    "skills": [
      "Fitness knowledge",
      "Motivation"
    ],
    "benefits": [
      "Health focus",
      "Active lifestyle"
    ],
    "growth": "Good",
    "roadmap": [
      "Sports education",
      "Certification",
      "Build clientele"
    ],
    "courses": [
      {
        "name": "Personal Trainer Course 1",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Personal Trainer Course 2",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Personal Trainer Course 3",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Personal Trainer Course 4",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Personal Trainer Course 5",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Personal Trainer Course 6",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Personal Trainer Course 7",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Personal Trainer Course 8",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Personal Trainer Course 9",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Personal Trainer Course 10",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Personal Trainer Course 11",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Personal Trainer Course 12",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Personal Trainer Course 13",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Personal Trainer Course 14",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Personal Trainer Course 15",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      }
    ]
  },
  {
    "id": 109,
    "title": "Sports Coach",
    "category": "sports",
    "icon": "fa-running",
    "salary": "\u20b92-12 LPA",
    "salaryRange": "medium",
    "description": "Train athletes and teams",
    "requirements": [
      "Sports/Nutrition degree"
    ],
    "skills": [
      "Fitness knowledge",
      "Motivation"
    ],
    "benefits": [
      "Health focus",
      "Active lifestyle"
    ],
    "growth": "Good",
    "roadmap": [
      "Sports education",
      "Certification",
      "Build clientele"
    ],
    "courses": [
      {
        "name": "Sports Coach Course 1",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Sports Coach Course 2",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Sports Coach Course 3",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Sports Coach Course 4",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Sports Coach Course 5",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Sports Coach Course 6",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Sports Coach Course 7",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Sports Coach Course 8",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Sports Coach Course 9",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Sports Coach Course 10",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Sports Coach Course 11",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Sports Coach Course 12",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Sports Coach Course 13",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Sports Coach Course 14",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Sports Coach Course 15",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      }
    ]
  },
  {
    "id": 110,
    "title": "Athletic Trainer",
    "category": "sports",
    "icon": "fa-running",
    "salary": "\u20b92-12 LPA",
    "salaryRange": "medium",
    "description": "Prevent and treat sports injuries",
    "requirements": [
      "Sports/Nutrition degree"
    ],
    "skills": [
      "Fitness knowledge",
      "Motivation"
    ],
    "benefits": [
      "Health focus",
      "Active lifestyle"
    ],
    "growth": "Good",
    "roadmap": [
      "Sports education",
      "Certification",
      "Build clientele"
    ],
    "courses": [
      {
        "name": "Athletic Trainer Course 1",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Athletic Trainer Course 2",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Athletic Trainer Course 3",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Athletic Trainer Course 4",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Athletic Trainer Course 5",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Athletic Trainer Course 6",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Athletic Trainer Course 7",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Athletic Trainer Course 8",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Athletic Trainer Course 9",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Athletic Trainer Course 10",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Athletic Trainer Course 11",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Athletic Trainer Course 12",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Athletic Trainer Course 13",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Athletic Trainer Course 14",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Athletic Trainer Course 15",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      }
    ]
  },
  {
    "id": 111,
    "title": "Sports Manager",
    "category": "sports",
    "icon": "fa-running",
    "salary": "\u20b92-12 LPA",
    "salaryRange": "medium",
    "description": "Manage sports teams or facilities",
    "requirements": [
      "Sports/Nutrition degree"
    ],
    "skills": [
      "Fitness knowledge",
      "Motivation"
    ],
    "benefits": [
      "Health focus",
      "Active lifestyle"
    ],
    "growth": "Good",
    "roadmap": [
      "Sports education",
      "Certification",
      "Build clientele"
    ],
    "courses": [
      {
        "name": "Sports Manager Course 1",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Sports Manager Course 2",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Sports Manager Course 3",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Sports Manager Course 4",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Sports Manager Course 5",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Sports Manager Course 6",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Sports Manager Course 7",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Sports Manager Course 8",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Sports Manager Course 9",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Sports Manager Course 10",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Sports Manager Course 11",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Sports Manager Course 12",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Sports Manager Course 13",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Sports Manager Course 14",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Sports Manager Course 15",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      }
    ]
  },
  {
    "id": 112,
    "title": "Nutritionist/Dietitian",
    "category": "sports",
    "icon": "fa-running",
    "salary": "\u20b92-12 LPA",
    "salaryRange": "medium",
    "description": "Provide dietary advice",
    "requirements": [
      "Sports/Nutrition degree"
    ],
    "skills": [
      "Fitness knowledge",
      "Motivation"
    ],
    "benefits": [
      "Health focus",
      "Active lifestyle"
    ],
    "growth": "Good",
    "roadmap": [
      "Sports education",
      "Certification",
      "Build clientele"
    ],
    "courses": [
      {
        "name": "Nutritionist/Dietitian Course 1",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Nutritionist/Dietitian Course 2",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Nutritionist/Dietitian Course 3",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Nutritionist/Dietitian Course 4",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Nutritionist/Dietitian Course 5",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Nutritionist/Dietitian Course 6",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Nutritionist/Dietitian Course 7",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Nutritionist/Dietitian Course 8",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Nutritionist/Dietitian Course 9",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Nutritionist/Dietitian Course 10",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Nutritionist/Dietitian Course 11",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Nutritionist/Dietitian Course 12",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Nutritionist/Dietitian Course 13",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Nutritionist/Dietitian Course 14",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      },
      {
        "name": "Nutritionist/Dietitian Course 15",
        "platform": "Coursera",
        "url": "https://coursera.org",
        "type": "Free"
      }
    ]
  }
];

// Initialize career explorer
function initializeCareerExplorer() {
  console.log('📊 Total careers:', careersDatabase.length);
  displayCareers(careersDatabase);
  setupFilters();
}

// Display careers in grid
function displayCareers(careers) {
  const container = document.getElementById('careersContainer');
  if (!container) { console.error('Container not found'); return; }
  
  if (careers.length === 0) {
    container.innerHTML = '<div class="no-results"><i class="fas fa-search"></i><p>No careers found</p></div>';
    return;
  }
  
  container.innerHTML = careers.map(c => `
    <div class="career-card" onclick="openCareerModal(${c.id})">
      <div class="career-icon"><i class="fas ${c.icon}"></i></div>
      <h3>${c.title}</h3>
      <span class="category-badge">${c.category}</span>
      <p>${c.description}</p>
      <div class="career-salary"><i class="fas fa-rupee-sign"></i> ${c.salary}</div>
      <button class="view-details-btn">View Details <i class="fas fa-arrow-right"></i></button>
    </div>
  `).join('');
}

// Setup filters - Completely new implementation
function setupFilters() {
  console.log('🔧 Setting up filters...');
  
  // Get filter elements
  const searchInput = document.getElementById('careerSearch');
  const categorySelect = document.getElementById('categoryFilter');
  const salarySelect = document.getElementById('salaryFilter');
  
  console.log('Elements found:', {
    search: !!searchInput,
    category: !!categorySelect,
    salary: !!salarySelect
  });
  
  // Setup search filter
  if (searchInput) {
    searchInput.addEventListener('input', function() {
      console.log('🔍 Search changed:', this.value);
      filterCareers();
    });
    console.log('✅ Search filter attached');
  } else {
    console.error('❌ careerSearch element not found!');
  }
  
  // Setup category filter
  if (categorySelect) {
    categorySelect.addEventListener('change', function() {
      console.log('📂 Category changed:', this.value);
      filterCareers();
    });
    console.log('✅ Category filter attached');
  } else {
    console.error('❌ categoryFilter element not found!');
  }
  
  // Setup salary filter
  if (salarySelect) {
    salarySelect.addEventListener('change', function() {
      console.log('💰 Salary changed:', this.value);
      filterCareers();
    });
    console.log('✅ Salary filter attached');
  } else {
    console.error('❌ salaryFilter element not found!');
  }
  
  // Test button to manually trigger filter
  console.log('💡 To test filters manually, run: filterCareers()');
}

// Filter careers - Completely new implementation
function filterCareers() {
  // Get current filter values
  const searchValue = document.getElementById('careerSearch')?.value?.toLowerCase() || '';
  const categoryValue = document.getElementById('categoryFilter')?.value || 'all';
  const salaryValue = document.getElementById('salaryFilter')?.value || 'all';
  
  console.log('🔍 Filtering with:', {
    search: searchValue,
    category: categoryValue,
    salary: salaryValue
  });
  
  // Filter the careers
  let filtered = careersDatabase;
  
  // Apply search filter
  if (searchValue) {
    filtered = filtered.filter(career => 
      career.title.toLowerCase().includes(searchValue) || 
      career.description.toLowerCase().includes(searchValue)
    );
  }
  
  // Apply category filter
  if (categoryValue !== 'all') {
    filtered = filtered.filter(career => career.category === categoryValue);
  }
  
  // Apply salary filter
  if (salaryValue !== 'all') {
    filtered = filtered.filter(career => career.salaryRange === salaryValue);
  }
  
  console.log(`📊 Found ${filtered.length} out of ${careersDatabase.length} careers`);
  
  // Display filtered results
  displayCareers(filtered);
}

// Open career modal
function openCareerModal(id) {
  const career = careersDatabase.find(c => c.id === id);
  if (!career) return;
  
  document.getElementById('modalBody').innerHTML = `
    <div style="padding: 2rem;">
      <div class="modal-header">
        <div class="modal-icon">
          <i class="fas ${career.icon}"></i>
        </div>
        <div>
          <h2>${career.title}</h2>
          <span class="category-badge">${career.category}</span>
        </div>
      </div>
      
      <div class="modal-section">
        <h3><i class="fas fa-info-circle"></i> Description</h3>
        <p>${career.description}</p>
      </div>
      
      <div class="modal-section">
        <h3><i class="fas fa-rupee-sign"></i> Salary Range</h3>
        <p class="salary-highlight">${career.salary}</p>
      </div>
      
      <div class="modal-section">
        <h3><i class="fas fa-graduation-cap"></i> Requirements</h3>
        <ul>
          ${career.requirements.map(r => `<li>${r}</li>`).join('')}
        </ul>
      </div>
      
      <div class="modal-section">
        <h3><i class="fas fa-tools"></i> Key Skills</h3>
        <div class="skills-tags">
          ${career.skills.map(s => `<span class="skill-tag">${s}</span>`).join('')}
        </div>
      </div>
      
      <div class="modal-section">
        <h3><i class="fas fa-star"></i> Benefits</h3>
        <ul>
          ${career.benefits.map(b => `<li>${b}</li>`).join('')}
        </ul>
      </div>
      
      <div class="modal-section">
        <h3><i class="fas fa-chart-line"></i> Career Growth</h3>
        <p>${career.growth}</p>
      </div>
      
      <div class="modal-section">
        <h3><i class="fas fa-route"></i> Career Roadmap</h3>
        <div class="roadmap-steps">
          ${career.roadmap.map((step, i) => `
            <div class="roadmap-step">
              <div class="step-number">${i + 1}</div>
              <div class="step-content">${step}</div>
            </div>
          `).join('')}
        </div>
      </div>
      
      <div class="modal-section">
        <h3><i class="fas fa-book-open"></i> Free Learning Resources (${career.courses.length})</h3>
        <div class="courses-list">
          ${career.courses.map(course => `
            <a href="${course.url}" target="_blank" rel="noopener noreferrer" class="course-link">
              <i class="fas fa-graduation-cap"></i>
              <div>
                <strong>${course.name}</strong>
                <span>${course.platform} • ${course.type}</span>
              </div>
              <i class="fas fa-external-link-alt" style="margin-left: auto; color: #94a3b8; font-size: 0.875rem;"></i>
            </a>
          `).join('')}
        </div>
      </div>
    </div>
  `;
  
  document.getElementById('careerModal').classList.add('active');
  document.body.style.overflow = 'hidden';
}

// Close modal
function closeCareerModal() {
  document.getElementById('careerModal')?.classList.remove('active');
  document.body.style.overflow = 'auto';
}

// Tab switching
// Track if filters have been initialized
let filtersInitialized = false;

function switchTab(tabName) {
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  document.querySelectorAll('.tab-section').forEach(s => s.classList.remove('active'));
  
  if (tabName === 'explorer') {
    document.getElementById('explorerSection')?.classList.add('active');
    document.querySelectorAll('.tab-btn')[0]?.classList.add('active');
    
    // Setup filters only once when first switching to explorer tab
    if (!filtersInitialized) {
      setTimeout(() => {
        setupFilters();
        filtersInitialized = true;
        console.log('🔄 Filters initialized on first tab switch');
      }, 200);
    }
  } else {
    document.getElementById('assessmentSection')?.classList.add('active');
    document.querySelectorAll('.tab-btn')[1]?.classList.add('active');
  }
  window.scrollTo({top: 0, behavior: 'smooth'});
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
  setTimeout(() => {
    initializeCareerExplorer();
    // Setup filters immediately since explorer tab is active by default
    setupFilters();
    filtersInitialized = true;
    console.log('✅ Career Explorer ready with', careersDatabase.length, 'careers');
  }, 300);
});

// Global functions
window.openCareerModal = openCareerModal;
window.closeCareerModal = closeCareerModal;
window.switchTab = switchTab;
window.filterCareers = filterCareers;
window.setupFilters = setupFilters;
