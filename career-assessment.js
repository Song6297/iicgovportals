// Tab Switching - Removed (handled by career-explorer.js)

// Career Assessment System
let userData = {
    goal: '',
    name: '',
    age: '',
    education: '',
    field: '',
    state: '',
    answers: {}
};

// Goal Selection
function selectGoal(goal) {
    userData.goal = goal;
    goToStep('personal');
}

// Navigation
function goToStep(stepName) {
    document.querySelectorAll('.assessment-step').forEach(step => {
        step.classList.remove('active');
    });
    document.getElementById('step-' + stepName).classList.add('active');
    window.scrollTo(0, 0);
}

// Validate Personal Info
function validatePersonalInfo() {
    userData.name = document.getElementById('userName').value;
    userData.age = document.getElementById('userAge').value;
    userData.education = document.getElementById('educationLevel').value;
    userData.field = document.getElementById('fieldOfStudy').value;
    userData.state = document.getElementById('userState').value;

    if (!userData.name || !userData.age || !userData.education || !userData.field || !userData.state) {
        alert('Please fill in all fields');
        return;
    }

    loadQuestions();
    goToStep('assessment');
}

// Load Questions
function loadQuestions() {
    const container = document.getElementById('questionsContainer');
    const goalQuestions = getQuestionsForGoal(userData.goal);
    
    let html = '';
    goalQuestions.forEach((q, index) => {
        html += '<div class="question-card">';
        html += '<span class="question-number">Question ' + (index + 1) + ' of ' + goalQuestions.length + '</span>';

        html += '<div class="question-text">' + q.text + '</div>';
        html += '<div class="options-container">';
        q.options.forEach((opt, optIndex) => {
            html += '<button class="option-btn" onclick="selectAnswer(' + q.id + ', ' + optIndex + ', \'' + opt.trait + '\', ' + opt.score + ')">';
            html += opt.text;
            html += '</button>';
        });
        html += '</div></div>';
    });
    
    container.innerHTML = html;
}

// Select Answer
function selectAnswer(questionId, optionIndex, trait, score) {
    userData.answers[questionId] = { trait: trait, score: score };
    
    const buttons = event.target.parentElement.querySelectorAll('.option-btn');
    buttons.forEach(btn => btn.classList.remove('selected'));
    event.target.classList.add('selected');
}

// Get Questions for Goal
function getQuestionsForGoal(goal) {
    const allQuestions = {
        entrepreneur: [
            {
                id: 1,
                text: "How do you handle uncertainty and risk?",
                options: [
                    { text: "I embrace it and see it as an opportunity", score: 5, trait: "risk-taking" },
                    { text: "I'm comfortable with calculated risks", score: 4, trait: "risk-taking" },
                    { text: "I prefer stability but can adapt", score: 2, trait: "risk-taking" },
                    { text: "I avoid risky situations", score: 1, trait: "risk-taking" }
                ]
            },
            {
                id: 2,
                text: "How do you approach problem-solving?",
                options: [
                    { text: "I create innovative solutions", score: 5, trait: "creativity" },
                    { text: "I analyze and find practical solutions", score: 4, trait: "analytical" },
                    { text: "I follow proven methods", score: 3, trait: "systematic" },
                    { text: "I seek help from others", score: 2, trait: "collaborative" }
                ]
            },
            {
                id: 3,
                text: "How do you handle failure or setbacks?",
                options: [
                    { text: "I learn from it and bounce back stronger", score: 5, trait: "resilience" },
                    { text: "I analyze what went wrong and adjust", score: 4, trait: "resilience" },
                    { text: "I feel discouraged but eventually recover", score: 2, trait: "resilience" },
                    { text: "I find it very difficult to move on", score: 1, trait: "resilience" }
                ]
            },
            {
                id: 4,
                text: "How comfortable are you with leading a team?",
                options: [
                    { text: "I naturally take charge and inspire others", score: 5, trait: "leadership" },
                    { text: "I can lead when needed", score: 4, trait: "leadership" },
                    { text: "I prefer being part of a team", score: 2, trait: "leadership" },
                    { text: "I prefer working independently", score: 1, trait: "leadership" }
                ]
            }
        ]
    };

    return allQuestions[goal] || allQuestions.entrepreneur;
}

// Calculate Results
function calculateResults() {
    const goalQuestions = getQuestionsForGoal(userData.goal);
    
    if (Object.keys(userData.answers).length < goalQuestions.length) {
        alert('Please answer all questions before proceeding');
        return;
    }

    const traitScores = {};
    Object.values(userData.answers).forEach(answer => {
        if (!traitScores[answer.trait]) {
            traitScores[answer.trait] = 0;
        }
        traitScores[answer.trait] += answer.score;
    });

    const sortedTraits = Object.entries(traitScores).sort((a, b) => b[1] - a[1]);
    const strengths = sortedTraits.slice(0, 3);
    const weaknesses = sortedTraits.slice(-2);

    displayResults(strengths, weaknesses, traitScores);
    goToStep('results');
}

// Display Results
function displayResults(strengths, weaknesses, traitScores) {
    const container = document.getElementById('resultsContainer');
    
    const totalScore = Object.values(traitScores).reduce((a, b) => a + b, 0);
    const maxScore = Object.keys(userData.answers).length * 5;
    const percentage = Math.round((totalScore / maxScore) * 100);

    let personalityType = '';
    if (percentage >= 80) personalityType = 'Highly Suitable';
    else if (percentage >= 60) personalityType = 'Well Suited';
    else if (percentage >= 40) personalityType = 'Moderately Suited';
    else personalityType = 'Needs Development';

    let html = '<div class="result-summary">';
    html += '<h3>Assessment Complete, ' + userData.name + '!</h3>';
    html += '<div class="personality-type">' + personalityType + '</div>';
    html += '<p>For ' + getGoalTitle(userData.goal) + '</p>';
    html += '<p style="margin-top: 1rem; font-size: 1.1rem;">Overall Score: ' + percentage + '%</p>';
    html += '</div>';

    html += '<div class="strengths-weaknesses">';
    html += '<div class="strength-card"><h4><i class="fas fa-star"></i> Your Strengths</h4><ul class="strength-list">';
    strengths.forEach(([trait]) => {
        html += '<li><strong>' + formatTrait(trait) + ':</strong> ' + getTraitDescription(trait, 'strength') + '</li>';
    });
    html += '</ul></div>';

    html += '<div class="weakness-card"><h4><i class="fas fa-exclamation-triangle"></i> Areas for Growth</h4><ul class="weakness-list">';
    weaknesses.forEach(([trait]) => {
        html += '<li><strong>' + formatTrait(trait) + ':</strong> ' + getTraitDescription(trait, 'weakness') + '</li>';
    });
    html += '</ul></div></div>';

    // Add alternative suggestions if score is low
    if (percentage < 60) {
        html += getAlternativeSuggestions(userData.goal, percentage);
    }

    container.innerHTML = html;
}

// Get Alternative Career Suggestions
function getAlternativeSuggestions(currentGoal, percentage) {
    const alternatives = {
        'entrepreneur': {
            low: '<div class="alternative-box"><h4 style="color: #f59e0b; margin-bottom: 1rem;"><i class="fas fa-lightbulb"></i> Alternative Paths You Might Consider</h4><ul style="list-style: none; padding: 0;"><li style="padding: 0.5rem 0;"><strong>→ Intrapreneurship:</strong> Work within a company and lead innovative projects</li><li style="padding: 0.5rem 0;"><strong>→ Freelancing:</strong> Start small with freelance work to build confidence</li><li style="padding: 0.5rem 0;"><strong>→ Join a Startup:</strong> Learn from experienced entrepreneurs first</li><li style="padding: 0.5rem 0;"><strong>→ Business Partnership:</strong> Partner with someone who complements your skills</li></ul></div>',
            medium: '<div class="alternative-box"><h4 style="color: #f59e0b; margin-bottom: 1rem;"><i class="fas fa-lightbulb"></i> Consider These Options</h4><ul style="list-style: none; padding: 0;"><li style="padding: 0.5rem 0;"><strong>→ Small Business:</strong> Start with a smaller, manageable business</li><li style="padding: 0.5rem 0;"><strong>→ Social Entrepreneurship:</strong> Combine business with social impact</li><li style="padding: 0.5rem 0;"><strong>→ Franchise Business:</strong> Proven business model with support</li></ul></div>'
        },
        'government-job': {
            low: '<div class="alternative-box"><h4 style="color: #f59e0b; margin-bottom: 1rem;"><i class="fas fa-lightbulb"></i> Alternative Paths You Might Consider</h4><ul style="list-style: none; padding: 0;"><li style="padding: 0.5rem 0;"><strong>→ Private Sector Jobs:</strong> Similar stability with faster growth</li><li style="padding: 0.5rem 0;"><strong>→ Public Sector Banks:</strong> Banking sector offers good stability</li><li style="padding: 0.5rem 0;"><strong>→ Teaching:</strong> Government or private teaching positions</li><li style="padding: 0.5rem 0;"><strong>→ Skill-based Jobs:</strong> Technical certifications for immediate employment</li></ul></div>',
            medium: '<div class="alternative-box"><h4 style="color: #f59e0b; margin-bottom: 1rem;"><i class="fas fa-lightbulb"></i> Consider These Options</h4><ul style="list-style: none; padding: 0;"><li style="padding: 0.5rem 0;"><strong>→ State-level Exams:</strong> May be easier than central exams</li><li style="padding: 0.5rem 0;"><strong>→ Group C/D Posts:</strong> Lower competition, good stability</li><li style="padding: 0.5rem 0;"><strong>→ PSU Jobs:</strong> Public sector undertakings offer similar benefits</li></ul></div>'
        },
        'private-sector': {
            low: '<div class="alternative-box"><h4 style="color: #f59e0b; margin-bottom: 1rem;"><i class="fas fa-lightbulb"></i> Alternative Paths You Might Consider</h4><ul style="list-style: none; padding: 0;"><li style="padding: 0.5rem 0;"><strong>→ Government Jobs:</strong> More structured, less competitive pressure</li><li style="padding: 0.5rem 0;"><strong>→ Teaching/Training:</strong> Share knowledge in educational institutions</li><li style="padding: 0.5rem 0;"><strong>→ Self-Employment:</strong> Start your own small business</li><li style="padding: 0.5rem 0;"><strong>→ Skill Development:</strong> Focus on specific technical skills first</li></ul></div>',
            medium: '<div class="alternative-box"><h4 style="color: #f59e0b; margin-bottom: 1rem;"><i class="fas fa-lightbulb"></i> Consider These Options</h4><ul style="list-style: none; padding: 0;"><li style="padding: 0.5rem 0;"><strong>→ Smaller Companies:</strong> Less pressure, more learning opportunities</li><li style="padding: 0.5rem 0;"><strong>→ Specialized Roles:</strong> Focus on niche skills</li><li style="padding: 0.5rem 0;"><strong>→ Remote Work:</strong> Flexible work arrangements</li></ul></div>'
        },
        'professional': {
            low: '<div class="alternative-box"><h4 style="color: #f59e0b; margin-bottom: 1rem;"><i class="fas fa-lightbulb"></i> Alternative Paths You Might Consider</h4><ul style="list-style: none; padding: 0;"><li style="padding: 0.5rem 0;"><strong>→ Allied Professions:</strong> Related fields with shorter training</li><li style="padding: 0.5rem 0;"><strong>→ Technical Diplomas:</strong> Practical skills with faster entry</li><li style="padding: 0.5rem 0;"><strong>→ Vocational Training:</strong> Hands-on career paths</li><li style="padding: 0.5rem 0;"><strong>→ Business in Related Field:</strong> Entrepreneurship in your area of interest</li></ul></div>',
            medium: '<div class="alternative-box"><h4 style="color: #f59e0b; margin-bottom: 1rem;"><i class="fas fa-lightbulb"></i> Consider These Options</h4><ul style="list-style: none; padding: 0;"><li style="padding: 0.5rem 0;"><strong>→ Specialized Certifications:</strong> Shorter professional courses</li><li style="padding: 0.5rem 0;"><strong>→ Para-professional Roles:</strong> Support roles in your field</li><li style="padding: 0.5rem 0;"><strong>→ Alternative Medicine/Law:</strong> Less competitive professional paths</li></ul></div>'
        }
    };
    
    const level = percentage < 40 ? 'low' : 'medium';
    return alternatives[currentGoal]?.[level] || '';
}

// Helper Functions
function getGoalTitle(goal) {
    const titles = {
        'entrepreneur': 'Entrepreneurship',
        'government-job': 'Government Service',
        'private-sector': 'Private Sector Career',
        'professional': 'Professional Career'
    };
    return titles[goal] || goal;
}

function formatTrait(trait) {
    return trait.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
}

function getTraitDescription(trait, type) {
    const descriptions = {
        'risk-taking': {
            strength: 'You embrace uncertainty and see opportunities',
            weakness: 'Develop comfort with calculated risks'
        },
        'creativity': {
            strength: 'You think innovatively',
            weakness: 'Work on creative problem-solving'
        },
        'resilience': {
            strength: 'You bounce back from setbacks',
            weakness: 'Build mental toughness'
        },
        'leadership': {
            strength: 'You inspire and guide others',
            weakness: 'Develop leadership skills'
        }
    };
    return descriptions[trait]?.[type] || 'Continue developing this trait';
}

// Generate Personalized Roadmap
function generateRoadmap() {
    const container = document.getElementById('roadmapContainer');
    const roadmaps = getRoadmapForGoal(userData.goal);
    
    let html = '<div class="roadmap-timeline">';
    
    roadmaps.forEach((phase, index) => {
        html += '<div class="roadmap-phase">';
        html += '<div class="phase-header">';
        html += '<h3 class="phase-title">' + phase.title + '</h3>';
        html += '<p class="phase-duration"><i class="fas fa-clock"></i> ' + phase.duration + '</p>';
        html += '</div>';
        html += '<ul class="phase-steps">';
        phase.steps.forEach(step => {
            html += '<li>' + step + '</li>';
        });
        html += '</ul></div>';
    });
    
    html += '</div>';
    
    // Add resources
    html += '<div style="background: #f0f9ff; border: 2px solid #3b82f6; border-radius: 1rem; padding: 2rem; margin-top: 2rem;">';
    html += '<h3 style="color: #1e40af; margin-bottom: 1rem;"><i class="fas fa-link"></i> Recommended Resources</h3>';
    html += getResourcesForGoal(userData.goal);
    html += '</div>';
    
    container.innerHTML = html;
}

// Get Roadmap for Specific Goal
function getRoadmapForGoal(goal) {
    const roadmaps = {
        'entrepreneur': [
            {
                title: 'Phase 1: Foundation (Months 1-3)',
                duration: '3 months',
                steps: [
                    'Identify your business idea and validate market need',
                    'Research your target market and competitors',
                    'Develop basic business and financial literacy',
                    'Create a preliminary business plan',
                    'Build a network of mentors and advisors'
                ]
            },
            {
                title: 'Phase 2: Planning & Preparation (Months 4-6)',
                duration: '3 months',
                steps: [
                    'Refine your business model and value proposition',
                    'Explore funding options (PMMY, Startup India, etc.)',
                    'Register your business and complete legal formalities',
                    'Develop your product/service prototype',
                    'Create marketing and sales strategies'
                ]
            },
            {
                title: 'Phase 3: Launch & Initial Growth (Months 7-12)',
                duration: '6 months',
                steps: [
                    'Launch your minimum viable product (MVP)',
                    'Acquire your first customers',
                    'Gather feedback and iterate',
                    'Build your team (if needed)',
                    'Establish financial management systems'
                ]
            },
            {
                title: 'Phase 4: Scale & Expansion (Year 2+)',
                duration: 'Ongoing',
                steps: [
                    'Optimize operations and processes',
                    'Expand customer base and market reach',
                    'Explore additional funding for growth',
                    'Build strategic partnerships',
                    'Consider expansion to new markets'
                ]
            }
        ],
        'government-job': [
            {
                title: 'Phase 1: Assessment & Planning (Months 1-2)',
                duration: '2 months',
                steps: [
                    'Research exam options based on your education',
                    'Understand exam patterns, syllabus, and eligibility',
                    'Gather study materials and resources',
                    'Create a realistic study schedule',
                    'Join online forums and study groups'
                ]
            },
            {
                title: 'Phase 2: Foundation Building (Months 3-6)',
                duration: '4 months',
                steps: [
                    'Complete first reading of all subjects',
                    'Focus on building strong fundamentals',
                    'Start daily current affairs reading',
                    'Practice basic level questions',
                    'Identify weak areas for focused study'
                ]
            },
            {
                title: 'Phase 3: Intensive Preparation (Months 7-12)',
                duration: '6 months',
                steps: [
                    'Complete second revision of all topics',
                    'Take regular mock tests',
                    'Analyze performance and improve weak areas',
                    'Practice previous years question papers',
                    'Join test series for exam simulation'
                ]
            },
            {
                title: 'Phase 4: Final Preparation & Exam (Months 13-18)',
                duration: '6 months',
                steps: [
                    'Complete final revision',
                    'Take full-length mock exams weekly',
                    'Focus on time management and accuracy',
                    'Stay updated with exam notifications',
                    'Maintain physical and mental health',
                    'Appear for exams with confidence'
                ]
            }
        ],
        'private-sector': [
            {
                title: 'Phase 1: Skill Development (Months 1-6)',
                duration: '6 months',
                steps: [
                    'Identify in-demand skills in your field',
                    'Complete relevant online courses and certifications',
                    'Build practical projects for your portfolio',
                    'Develop soft skills (communication, teamwork)',
                    'Learn industry-standard tools and technologies'
                ]
            },
            {
                title: 'Phase 2: Experience Building (Months 7-12)',
                duration: '6 months',
                steps: [
                    'Apply for internships or entry-level positions',
                    'Work on freelance projects',
                    'Build a professional online presence (LinkedIn)',
                    'Attend industry events and webinars',
                    'Network with industry professionals'
                ]
            },
            {
                title: 'Phase 3: Job Search & Entry (Months 13-18)',
                duration: '6 months',
                steps: [
                    'Create a compelling resume and cover letter',
                    'Apply to target companies',
                    'Prepare for technical and HR interviews',
                    'Network with industry professionals',
                    'Negotiate job offers effectively'
                ]
            },
            {
                title: 'Phase 4: Career Growth (Year 2+)',
                duration: 'Ongoing',
                steps: [
                    'Excel in your current role',
                    'Seek mentorship and guidance',
                    'Take on challenging projects',
                    'Continuously upskill',
                    'Plan career progression'
                ]
            }
        ],
        'professional': [
            {
                title: 'Phase 1: Education Foundation (Years 1-4)',
                duration: '4 years',
                steps: [
                    'Complete required undergraduate degree',
                    'Maintain strong academic performance',
                    'Participate in relevant extracurricular activities',
                    'Seek internships and practical experience',
                    'Build relationships with professors and mentors'
                ]
            },
            {
                title: 'Phase 2: Specialized Training (Years 5-7)',
                duration: '2-3 years',
                steps: [
                    'Pursue postgraduate education or professional training',
                    'Prepare for licensing/certification exams',
                    'Gain hands-on experience through residency/articles',
                    'Develop specialized expertise',
                    'Build professional network'
                ]
            },
            {
                title: 'Phase 3: Professional Establishment (Years 8-10)',
                duration: '2-3 years',
                steps: [
                    'Obtain necessary licenses and certifications',
                    'Start practice or join established organization',
                    'Build client/patient base',
                    'Establish professional reputation',
                    'Continue professional development'
                ]
            },
            {
                title: 'Phase 4: Growth & Leadership (Year 10+)',
                duration: 'Ongoing',
                steps: [
                    'Expand practice or advance in organization',
                    'Mentor junior professionals',
                    'Contribute to professional community',
                    'Stay updated with latest developments',
                    'Consider specialization or leadership roles'
                ]
            }
        ]
    };
    
    return roadmaps[goal] || roadmaps.entrepreneur;
}

// Get Resources for Goal
function getResourcesForGoal(goal) {
    const resources = {
        'entrepreneur': '<ul style="list-style: none; padding: 0;"><li style="padding: 0.5rem 0;"><strong>Startup India:</strong> <a href="https://www.startupindia.gov.in" target="_blank">startupindia.gov.in</a></li><li style="padding: 0.5rem 0;"><strong>MUDRA Loans:</strong> <a href="https://www.mudra.org.in" target="_blank">mudra.org.in</a></li><li style="padding: 0.5rem 0;"><strong>MSME Registration:</strong> <a href="https://udyamregistration.gov.in" target="_blank">udyamregistration.gov.in</a></li></ul>',
        'government-job': '<ul style="list-style: none; padding: 0;"><li style="padding: 0.5rem 0;"><strong>UPSC:</strong> <a href="https://upsc.gov.in" target="_blank">upsc.gov.in</a></li><li style="padding: 0.5rem 0;"><strong>SSC:</strong> <a href="https://ssc.nic.in" target="_blank">ssc.nic.in</a></li><li style="padding: 0.5rem 0;"><strong>NTA Exams:</strong> <a href="https://nta.ac.in" target="_blank">nta.ac.in</a></li></ul>',
        'private-sector': '<ul style="list-style: none; padding: 0;"><li style="padding: 0.5rem 0;"><strong>Skill India:</strong> <a href="https://www.skillindiadigital.gov.in" target="_blank">skillindiadigital.gov.in</a></li><li style="padding: 0.5rem 0;"><strong>LinkedIn Learning:</strong> Professional skill development</li><li style="padding: 0.5rem 0;"><strong>National Career Service:</strong> <a href="https://www.ncs.gov.in" target="_blank">ncs.gov.in</a></li></ul>',
        'professional': '<ul style="list-style: none; padding: 0;"><li style="padding: 0.5rem 0;"><strong>SWAYAM:</strong> <a href="https://swayam.gov.in" target="_blank">swayam.gov.in</a> - Free online courses</li><li style="padding: 0.5rem 0;"><strong>Scholarships:</strong> <a href="https://scholarships.gov.in" target="_blank">scholarships.gov.in</a></li><li style="padding: 0.5rem 0;"><strong>UGC:</strong> <a href="https://www.ugc.ac.in" target="_blank">ugc.ac.in</a></li></ul>'
    };
    
    return resources[goal] || resources.entrepreneur;
}

// Download Roadmap
function downloadRoadmap() {
    let content = 'CAREER ROADMAP - ' + getGoalTitle(userData.goal).toUpperCase() + '\n';
    content += 'Generated for: ' + userData.name + '\n';
    content += 'Date: ' + new Date().toLocaleDateString() + '\n';
    content += '='.repeat(60) + '\n\n';
    content += 'Your personalized career roadmap.\n';

    const blob = new Blob([content], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'career-roadmap-' + userData.name.replace(/\s+/g, '-').toLowerCase() + '.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
}

// Initialize roadmap when step is shown
document.addEventListener('DOMContentLoaded', function() {
    const roadmapStep = document.getElementById('step-roadmap');
    if (roadmapStep) {
        const observer = new MutationObserver(function(mutations) {
            mutations.forEach(function(mutation) {
                if (mutation.target.classList.contains('active') && mutation.target.id === 'step-roadmap') {
                    generateRoadmap();
                }
            });
        });
        observer.observe(roadmapStep, { attributes: true, attributeFilter: ['class'] });
    }
});


// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    window.careersLoaded = false;
    // Load careers if on explorer tab
    if (document.getElementById('explorerSection').classList.contains('active')) {
        setTimeout(() => {
            if (typeof careers !== 'undefined') {
                loadCareers();
                setupFilters();
                window.careersLoaded = true;
            }
        }, 100);
    }
});

// Career Explorer Functions
function loadCareers(filteredCareers) {
    if (typeof careers === 'undefined') return;
    
    const container = document.getElementById('careersContainer');
    if (!container) return;
    
    container.innerHTML = '';
    const careerList = filteredCareers || careers;
    
    careerList.forEach(career => {
        const card = createCareerCard(career);
        container.appendChild(card);
    });
}

function createCareerCard(career) {
    const card = document.createElement('div');
    card.className = 'career-card';
    card.onclick = () => openCareerModal(career);
    
    card.innerHTML = `
        <div class="career-icon">
            <i class="fas ${career.icon}"></i>
        </div>
        <h3 class="career-title">${career.title}</h3>
        <span class="career-category">${career.category.toUpperCase()}</span>
        <p class="career-description">${career.shortDesc}</p>
        <div class="career-highlights">
            <div class="highlight-item">
                <i class="fas fa-rupee-sign"></i>
                <span>${career.salary}</span>
            </div>
            <div class="highlight-item">
                <i class="fas fa-clock"></i>
                <span>${career.whenToStart.split('-')[0]}</span>
            </div>
        </div>
        <button class="view-details-btn">View Full Details</button>
    `;
    
    return card;
}

// openCareerModal and closeCareerModal are defined in career-explorer.js

function setupFilters() {
    const searchInput = document.getElementById('careerSearch');
    const categoryFilter = document.getElementById('categoryFilter');
    const salaryFilter = document.getElementById('salaryFilter');
    
    if (!searchInput || !categoryFilter || !salaryFilter) return;
    
    function applyFilters() {
        if (typeof careers === 'undefined') return;
        
        let filtered = careers;
        
        const searchTerm = searchInput.value.toLowerCase();
        if (searchTerm) {
            filtered = filtered.filter(career => 
                career.title.toLowerCase().includes(searchTerm) ||
                career.shortDesc.toLowerCase().includes(searchTerm) ||
                career.description.toLowerCase().includes(searchTerm)
            );
        }
        
        const category = categoryFilter.value;
        if (category !== 'all') {
            filtered = filtered.filter(career => career.category === category);
        }
        
        const salary = salaryFilter.value;
        if (salary !== 'all') {
            filtered = filtered.filter(career => career.salaryRange === salary);
        }
        
        loadCareers(filtered);
    }
    
    searchInput.addEventListener('input', applyFilters);
    categoryFilter.addEventListener('change', applyFilters);
    salaryFilter.addEventListener('change', applyFilters);
}
