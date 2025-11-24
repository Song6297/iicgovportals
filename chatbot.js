// AI Chatbot - Lightweight & Fast
console.log('🤖 AI Chatbot initializing...');

// Government portal knowledge base
const portalData = {
    aadhaar: {
        name: "Aadhaar Card",
        desc: "Aadhaar is a 12-digit unique identification number issued by UIDAI. It's used for banking, government services, and benefits.",
        url: "https://uidai.gov.in",
        keywords: ["aadhaar", "uid", "unique id", "identification", "uidai", "enroll", "update"]
    },
    pan: {
        name: "PAN Card",
        desc: "Permanent Account Number is required for tax purposes and financial transactions above ₹50,000. Apply online through NSDL or UTIITSL.",
        url: "https://www.incometax.gov.in/iec/foportal",
        keywords: ["pan", "tax", "income tax", "permanent account", "financial", "nsdl"]
    },
    passport: {
        name: "Passport",
        desc: "Apply for passport online through Passport Seva portal. Processing takes 30-45 days for normal applications. Book appointment and visit PSK.",
        url: "https://www.passportindia.gov.in",
        keywords: ["passport", "travel", "visa", "international", "abroad", "psk", "passport seva"]
    },
    voter: {
        name: "Voter ID Card",
        desc: "Electoral Photo Identity Card (EPIC) for voting in elections. Apply online through National Voters' Service Portal. Check your name in voter list.",
        url: "https://voters.eci.gov.in",
        keywords: ["voter", "election", "vote", "epic", "voter id", "eci", "electoral"]
    },
    driving: {
        name: "Driving License",
        desc: "Apply for learning license and permanent driving license online through Parivahan portal. Book slot for test, pay fees, and download DL.",
        url: "https://parivahan.gov.in",
        keywords: ["driving", "license", "dl", "vehicle", "car", "bike", "learner", "parivahan"]
    },
    epfo: {
        name: "EPFO - Employee Provident Fund",
        desc: "Manage provident fund, pension, and insurance. Check PF balance, withdraw PF, and transfer PF online through UAN portal.",
        url: "https://www.epfindia.gov.in",
        keywords: ["epfo", "pf", "provident fund", "pension", "employee", "uan", "withdrawal", "balance"]
    },
    scholarship: {
        name: "National Scholarship Portal",
        desc: "Central platform for various scholarship schemes for students from pre-matric to post-graduation. Apply based on merit, income, and category.",
        url: "https://scholarships.gov.in",
        keywords: ["scholarship", "student", "education", "financial aid", "study", "college", "school"]
    },
    pmkisan: {
        name: "PM-KISAN",
        desc: "Direct income support to farmers. ₹6000 per year in three installments of ₹2000 each. All landholding farmers are eligible.",
        url: "https://pmkisan.gov.in",
        keywords: ["pm kisan", "farmer", "agriculture", "income support", "kisan", "farming", "crop"]
    },
    ayushman: {
        name: "Ayushman Bharat - PM-JAY",
        desc: "Health insurance scheme providing coverage up to ₹5 lakh per family per year. Covers hospitalization, medicines, and treatments.",
        url: "https://pmjay.gov.in",
        keywords: ["ayushman", "health", "insurance", "medical", "hospital", "treatment", "pmjay"]
    },
    digilocker: {
        name: "DigiLocker",
        desc: "Digital locker to store and share documents like Aadhaar, PAN, driving license, and educational certificates. Documents are legally valid.",
        url: "https://digilocker.gov.in",
        keywords: ["digilocker", "documents", "digital", "storage", "certificate", "online documents"]
    },
    startupindia: {
        name: "Startup India",
        desc: "Initiative to build ecosystem for startups. Provides funding, mentorship, tax benefits, and easier compliance. Register your startup online.",
        url: "https://www.startupindia.gov.in",
        keywords: ["startup", "business", "entrepreneur", "funding", "company", "registration"]
    },
    upsc: {
        name: "UPSC - Union Public Service Commission",
        desc: "Conducts Civil Services Examination (IAS, IPS, IFS) and other central government recruitment exams. Check notifications and apply online.",
        url: "https://upsc.gov.in",
        keywords: ["upsc", "civil services", "ias", "ips", "ifs", "exam", "government job", "recruitment"]
    }
};

// Update status indicator
function updateStatus(state, text) {
    const statusIndicator = document.querySelector('.chatbot-status');
    if (!statusIndicator) return;
    
    const colors = {
        ready: '#10b981',
        error: '#ef4444'
    };
    
    statusIndicator.innerHTML = `<i class="fas fa-circle" style="color: ${colors[state]};"></i> ${text}`;
}

// Intelligent response generation
function generateResponse(userMessage) {
    const lower = userMessage.toLowerCase().trim();
    
    // Greetings
    if (/^(hi|hello|hey|namaste|good morning|good evening)/i.test(lower)) {
        return "Hello! 👋 I'm your AI assistant for Indian government portals.\n\nI can help you with:\n• Aadhaar, PAN, Passport, Voter ID\n• Scholarships & Education\n• EPFO & Employment\n• PM-KISAN & Farmer schemes\n• Ayushman Bharat & Health\n• Startup India & Business\n\nWhat would you like to know?";
    }
    
    // Help
    if (lower.includes('help') || lower.includes('what can you do')) {
        return "I can assist you with:\n\n✅ Finding government portals\n✅ Application processes\n✅ Eligibility criteria\n✅ Document requirements\n✅ Status tracking\n\n**Try asking:**\n• 'How to apply for Aadhaar?'\n• 'What is PM-KISAN?'\n• 'Tell me about scholarships'\n• 'How to check PF balance?'";
    }
    
    // Search for matching portals
    const matches = [];
    for (const [key, portal] of Object.entries(portalData)) {
        const score = portal.keywords.filter(keyword => lower.includes(keyword)).length;
        if (score > 0) {
            matches.push({ ...portal, score });
        }
    }
    
    // Sort by relevance
    matches.sort((a, b) => b.score - a.score);
    
    if (matches.length > 0) {
        let response = "";
        const topMatches = matches.slice(0, 2);
        
        topMatches.forEach((portal, index) => {
            response += `**${portal.name}**\n${portal.desc}\n\n🔗 ${portal.url}\n\n`;
        });
        
        if (matches.length > 2) {
            response += `_Found ${matches.length - 2} more related portals._\n\n`;
        }
        
        response += "Need more details? Just ask!";
        return response;
    }
    
    // How to apply questions
    if (lower.includes('how to apply') || lower.includes('application') || lower.includes('apply for')) {
        return "To help you with the application process, please specify which service:\n\n• Aadhaar Card\n• PAN Card\n• Passport\n• Voter ID\n• Driving License\n• Scholarship\n• Any other service\n\nJust mention the name!";
    }
    
    // Check status questions
    if (lower.includes('check status') || lower.includes('track') || lower.includes('status')) {
        return "To check application status:\n\n1. Visit the official portal\n2. Look for 'Track Status' or 'Check Status'\n3. Enter your application/reference number\n4. View your status\n\nWhich portal's status do you want to check?";
    }
    
    // Eligibility questions
    if (lower.includes('eligibility') || lower.includes('eligible') || lower.includes('who can apply')) {
        return "I can help you check eligibility! Please specify which scheme or service:\n\n• PM-KISAN (farmers)\n• Ayushman Bharat (health insurance)\n• Scholarships (students)\n• EPFO (employees)\n• Any other scheme\n\nWhich one interests you?";
    }
    
    // Default response
    return "I can help you with government portals and services!\n\n**Popular services:**\n• Aadhaar, PAN, Passport\n• Scholarships, PM-KISAN\n• Ayushman Bharat, EPFO\n• Voter ID, Driving License\n\n**Try asking:**\n• 'How to apply for [service]?'\n• 'What is [scheme name]?'\n• 'Tell me about [portal]'\n\nWhat would you like to know?";
}

// Send message
async function sendMessage() {
    const input = document.getElementById('chatbot-input');
    const messagesContainer = document.getElementById('chatbot-messages');
    
    if (!input || !messagesContainer) return;
    
    const message = input.value.trim();
    if (!message) return;
    
    // Add user message
    addMessageToChat('user', message);
    input.value = '';
    
    // Show typing indicator
    const typingId = addMessageToChat('bot', '<div class="typing-indicator"><span></span><span></span><span></span></div>');
    
    // Generate response with slight delay for realism
    setTimeout(() => {
        // Remove typing indicator
        const typingElement = document.getElementById(typingId);
        if (typingElement) typingElement.remove();
        
        // Generate and add response
        const response = generateResponse(message);
        addMessageToChat('bot', response);
    }, 600);
}

// Add message to chat
function addMessageToChat(sender, message) {
    const messagesContainer = document.getElementById('chatbot-messages');
    if (!messagesContainer) return;
    
    const messageId = 'msg-' + Date.now() + '-' + Math.random();
    const messageDiv = document.createElement('div');
    messageDiv.id = messageId;
    messageDiv.className = `chat-message ${sender}-message`;
    
    const avatar = document.createElement('div');
    avatar.className = 'message-avatar';
    avatar.innerHTML = sender === 'user' ? '<i class="fas fa-user"></i>' : '<i class="fas fa-robot"></i>';
    
    const content = document.createElement('div');
    content.className = 'message-content';
    
    // Format message
    let formattedMessage = message
        .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
        .replace(/_(.*?)_/g, '<em>$1</em>')
        .replace(/\n/g, '<br>');
    
    content.innerHTML = formattedMessage;
    
    messageDiv.appendChild(avatar);
    messageDiv.appendChild(content);
    
    messagesContainer.appendChild(messageDiv);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
    
    return messageId;
}

// Initialize chatbot
document.addEventListener('DOMContentLoaded', () => {
    console.log('🤖 Chatbot ready!');
    
    // Setup event listeners
    const input = document.getElementById('chatbot-input');
    const sendBtn = document.getElementById('chatbot-send');
    const modal = document.getElementById('chatbot-modal');
    const container = document.querySelector('.chatbot-container');
    
    if (sendBtn) {
        sendBtn.addEventListener('click', sendMessage);
    }
    
    if (input) {
        input.addEventListener('keypress', (e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                sendMessage();
            }
        });
    }
    
    // Close modal when clicking outside
    if (modal) {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                if (window.closeChatbot) {
                    window.closeChatbot();
                }
            }
        });
    }
    
    // Prevent clicks inside container from closing modal
    if (container) {
        container.addEventListener('click', (e) => {
            e.stopPropagation();
        });
    }
    
    // Update status
    updateStatus('ready', 'Online');
    
    // Add welcome message
    setTimeout(() => {
        addMessageToChat('bot', "Hello! 👋 I'm your AI assistant for Indian government portals.\n\nI can help you find information about Aadhaar, PAN, Passport, scholarships, schemes, and much more.\n\nWhat would you like to know?");
    }, 500);
});

// Make functions globally available
window.sendMessage = sendMessage;

console.log('✅ Chatbot loaded successfully');
