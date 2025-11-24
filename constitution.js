// Constitution Page JavaScript

// Data
const fundamentalRights = {
    equality: [
        { article: 14, title: "Equality before Law", description: "The State shall not deny to any person equality before the law or the equal protection of the laws within the territory of India." },
        { article: 15, title: "Prohibition of Discrimination", description: "The State shall not discriminate against any citizen on grounds only of religion, race, caste, sex, place of birth or any of them." },
        { article: 16, title: "Equality of Opportunity in Public Employment", description: "There shall be equality of opportunity for all citizens in matters relating to employment or appointment to any office under the State." },
        { article: 17, title: "Abolition of Untouchability", description: "'Untouchability' is abolished and its practice in any form is forbidden. The enforcement of any disability arising out of 'Untouchability' shall be an offence punishable in accordance with law." },
        { article: 18, title: "Abolition of Titles", description: "No title, not being a military or academic distinction, shall be conferred by the State. No citizen of India shall accept any title from any foreign State." }
    ],
    freedom: [
        { article: 19, title: "Protection of Six Rights", description: "All citizens shall have the right to freedom of speech and expression, assembly, association, movement, residence, and profession." },
        { article: 20, title: "Protection in Respect of Conviction for Offences", description: "No person shall be convicted of any offence except for violation of a law in force at the time of the commission of the act, nor be subjected to a penalty greater than that which might have been inflicted under the law in force at the time." },
        { article: 21, title: "Protection of Life and Personal Liberty", description: "No person shall be deprived of his life or personal liberty except according to procedure established by law." },
        { article: "21A", title: "Right to Education", description: "The State shall provide free and compulsory education to all children of the age of six to fourteen years in such manner as the State may, by law, determine." },
        { article: 22, title: "Protection Against Arrest and Detention", description: "No person who is arrested shall be detained in custody without being informed of the grounds for such arrest nor shall he be denied the right to consult and be defended by a legal practitioner of his choice." }
    ],
    exploitation: [
        { article: 23, title: "Prohibition of Traffic in Human Beings and Forced Labour", description: "Traffic in human beings and beggar and other similar forms of forced labour are prohibited and any contravention of this provision shall be an offence punishable in accordance with law." },
        { article: 24, title: "Prohibition of Employment of Children in Factories", description: "No child below the age of fourteen years shall be employed to work in any factory or mine or engaged in any other hazardous employment." }
    ],
    religion: [
        { article: 25, title: "Freedom of Conscience and Religion", description: "All persons are equally entitled to freedom of conscience and the right freely to profess, practice and propagate religion." },
        { article: 26, title: "Freedom to Manage Religious Affairs", description: "Every religious denomination or any section thereof shall have the right to establish and maintain institutions for religious and charitable purposes, manage its own affairs in matters of religion, and own and acquire movable and immovable property." },
        { article: 27, title: "Freedom from Taxation for Promotion of Religion", description: "No person shall be compelled to pay any taxes, the proceeds of which are specifically appropriated in payment of expenses for the promotion or maintenance of any particular religion or religious denomination." },
        { article: 28, title: "Freedom from Religious Instruction", description: "No religious instruction shall be provided in any educational institution wholly maintained out of State funds." }
    ],
    cultural: [
        { article: 29, title: "Protection of Interests of Minorities", description: "Any section of the citizens residing in India having a distinct language, script or culture of its own shall have the right to conserve the same." },
        { article: 30, title: "Right of Minorities to Establish Educational Institutions", description: "All minorities, whether based on religion or language, shall have the right to establish and administer educational institutions of their choice." }
    ],
    remedies: [
        { article: 32, title: "Right to Constitutional Remedies", description: "The right to move the Supreme Court by appropriate proceedings for the enforcement of the rights conferred by this Part is guaranteed. The Supreme Court shall have power to issue directions or orders or writs for the enforcement of any of the rights conferred by this Part." }
    ]
};

const fundamentalDuties = [
    { number: 1, title: "Respect Constitution", description: "To abide by the Constitution and respect its ideals and institutions, the National Flag and the National Anthem.", icon: "fa-flag" },
    { number: 2, title: "Cherish Ideals", description: "To cherish and follow the noble ideals which inspired our national struggle for freedom.", icon: "fa-star" },
    { number: 3, title: "Uphold Sovereignty", description: "To uphold and protect the sovereignty, unity and integrity of India.", icon: "fa-shield-alt" },
    { number: 4, title: "Defend Country", description: "To defend the country and render national service when called upon to do so.", icon: "fa-user-shield" },
    { number: 5, title: "Promote Harmony", description: "To promote harmony and the spirit of common brotherhood amongst all the people of India.", icon: "fa-hands-helping" },
    { number: 6, title: "Preserve Heritage", description: "To value and preserve the rich heritage of our composite culture.", icon: "fa-landmark" },
    { number: 7, title: "Protect Environment", description: "To protect and improve the natural environment including forests, lakes, rivers and wildlife.", icon: "fa-leaf" },
    { number: 8, title: "Develop Scientific Temper", description: "To develop the scientific temper, humanism and the spirit of inquiry and reform.", icon: "fa-flask" },
    { number: 9, title: "Safeguard Public Property", description: "To safeguard public property and to abjure violence.", icon: "fa-building" },
    { number: 10, title: "Strive for Excellence", description: "To strive towards excellence in all spheres of individual and collective activity.", icon: "fa-trophy" },
    { number: 11, title: "Provide Education", description: "To provide opportunities for education to children between the age of six and fourteen years.", icon: "fa-graduation-cap" }
];

// Toggle Category
function toggleCategory(category) {
    const articlesSection = document.getElementById('articlesSection');
    const articles = fundamentalRights[category];
    
    if (!articles) return;
    
    articlesSection.innerHTML = `
        <div class="articles-container">
            <div class="articles-header">
                <h3>Articles in ${getCategoryName(category)}</h3>
                <button onclick="closeArticles()" class="close-articles-btn">
                    <i class="fas fa-times"></i> Close
                </button>
            </div>
            <div class="articles-list">
                ${articles.map(article => `
                    <div class="article-card">
                        <div class="article-number">Article ${article.article}</div>
                        <h4 class="article-title">${article.title}</h4>
                        <p class="article-description">${article.description}</p>
                    </div>
                `).join('')}
            </div>
        </div>
    `;
    
    articlesSection.scrollIntoView({ behavior: 'smooth' });
}

function closeArticles() {
    document.getElementById('articlesSection').innerHTML = '';
}

function getCategoryName(category) {
    const names = {
        equality: 'Right to Equality',
        freedom: 'Right to Freedom',
        exploitation: 'Right against Exploitation',
        religion: 'Right to Freedom of Religion',
        cultural: 'Cultural & Educational Rights',
        remedies: 'Right to Constitutional Remedies'
    };
    return names[category] || category;
}

// Load Duties with Flip Cards
function loadDuties() {
    const dutiesGrid = document.getElementById('dutiesGrid');
    dutiesGrid.innerHTML = fundamentalDuties.map(duty => `
        <div class="duty-card">
            <div class="duty-card-inner">
                <div class="duty-card-front">
                    <div class="duty-number">${duty.number}</div>
                    <div class="duty-icon">
                        <i class="fas ${duty.icon}"></i>
                    </div>
                    <h4 class="duty-title">${duty.title}</h4>
                    <p class="duty-subtitle">Hover to see details</p>
                    <div class="flip-hint">
                        <i class="fas fa-sync-alt"></i>
                        <span>Flip Card</span>
                    </div>
                </div>
                <div class="duty-card-back">
                    <div class="duty-number">${duty.number}</div>
                    <p class="duty-description">${duty.description}</p>
                </div>
            </div>
        </div>
    `).join('');
}

// Search Functionality
function initSearch() {
    const searchInput = document.getElementById('constitutionSearch');
    const clearBtn = document.getElementById('clearSearch');
    
    searchInput.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase();
        clearBtn.style.display = query ? 'block' : 'none';
        
        if (query.length >= 2) {
            performSearch(query);
        } else {
            closeArticles();
        }
    });
    
    clearBtn.addEventListener('click', () => {
        searchInput.value = '';
        clearBtn.style.display = 'none';
        closeArticles();
    });
}

function performSearch(query) {
    const allArticles = [];
    
    // Search in rights
    Object.keys(fundamentalRights).forEach(category => {
        fundamentalRights[category].forEach(article => {
            if (article.title.toLowerCase().includes(query) || 
                article.description.toLowerCase().includes(query) ||
                `article ${article.article}`.includes(query)) {
                allArticles.push({ ...article, category });
            }
        });
    });
    
    // Search in duties
    const matchingDuties = fundamentalDuties.filter(duty => 
        duty.title.toLowerCase().includes(query) || 
        duty.description.toLowerCase().includes(query)
    );
    
    displaySearchResults(allArticles, matchingDuties, query);
}

function displaySearchResults(articles, duties, query) {
    const articlesSection = document.getElementById('articlesSection');
    
    articlesSection.innerHTML = `
        <div class="search-results">
            <div class="search-results-header">
                <h3>Search Results for "${query}"</h3>
                <button onclick="closeArticles()" class="close-articles-btn">
                    <i class="fas fa-times"></i> Close
                </button>
            </div>
            
            ${articles.length > 0 ? `
                <div class="results-section">
                    <h4><i class="fas fa-balance-scale"></i> Fundamental Rights (${articles.length})</h4>
                    <div class="articles-list">
                        ${articles.map(article => `
                            <div class="article-card">
                                <div class="article-number">Article ${article.article}</div>
                                <h4 class="article-title">${article.title}</h4>
                                <p class="article-description">${article.description}</p>
                                <div class="article-category">${getCategoryName(article.category)}</div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            ` : ''}
            
            ${duties.length > 0 ? `
                <div class="results-section">
                    <h4><i class="fas fa-hands-helping"></i> Fundamental Duties (${duties.length})</h4>
                    <div class="duties-grid">
                        ${duties.map(duty => `
                            <div class="duty-card">
                                <div class="duty-number">${duty.number}</div>
                                <div class="duty-icon">
                                    <i class="fas ${duty.icon}"></i>
                                </div>
                                <h4 class="duty-title">${duty.title}</h4>
                                <p class="duty-description">${duty.description}</p>
                            </div>
                        `).join('')}
                    </div>
                </div>
            ` : ''}
            
            ${articles.length === 0 && duties.length === 0 ? `
                <div class="no-results">
                    <i class="fas fa-search"></i>
                    <p>No results found for "${query}"</p>
                </div>
            ` : ''}
        </div>
    `;
    
    articlesSection.scrollIntoView({ behavior: 'smooth' });
}

// Filter Buttons
function initFilters() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            const filter = btn.dataset.filter;
            
            if (filter === 'all') {
                closeArticles();
            } else if (filter === 'rights' || filter === 'duties') {
                // Show all rights or duties
                if (filter === 'rights') {
                    showAllRights();
                } else {
                    document.querySelector('.duties-section').scrollIntoView({ behavior: 'smooth' });
                }
            } else {
                // Show specific category
                toggleCategory(filter);
            }
        });
    });
}

function showAllRights() {
    const allArticles = [];
    Object.keys(fundamentalRights).forEach(category => {
        fundamentalRights[category].forEach(article => {
            allArticles.push({ ...article, category });
        });
    });
    
    const articlesSection = document.getElementById('articlesSection');
    articlesSection.innerHTML = `
        <div class="articles-container">
            <div class="articles-header">
                <h3>All Fundamental Rights</h3>
                <button onclick="closeArticles()" class="close-articles-btn">
                    <i class="fas fa-times"></i> Close
                </button>
            </div>
            <div class="articles-list">
                ${allArticles.map(article => `
                    <div class="article-card">
                        <div class="article-number">Article ${article.article}</div>
                        <h4 class="article-title">${article.title}</h4>
                        <p class="article-description">${article.description}</p>
                        <div class="article-category">${getCategoryName(article.category)}</div>
                    </div>
                `).join('')}
            </div>
        </div>
    `;
    
    articlesSection.scrollIntoView({ behavior: 'smooth' });
}

// Back to Top
function initBackToTop() {
    const backToTopBtn = document.getElementById('backToTop');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            backToTopBtn.classList.add('show');
        } else {
            backToTopBtn.classList.remove('show');
        }
    });
    
    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}



// Toggle View (Interactive vs Simple)
function toggleView() {
    const interactiveView = document.getElementById('interactiveView');
    const simpleView = document.getElementById('simpleView');
    const fab = document.getElementById('floatingActions');
    const backToTop = document.getElementById('backToTop');
    const viewToggleText = document.getElementById('viewToggleText');
    
    if (simpleView.style.display === 'none') {
        // Switch to Simple View
        interactiveView.style.display = 'none';
        simpleView.style.display = 'block';
        fab.style.display = 'none';
        backToTop.style.display = 'none';
        viewToggleText.innerHTML = '<i class="fas fa-magic"></i> <span>Interactive View</span>';
        
        // Show notification
        showViewNotification('Switched to Simple Text View', 'info');
        
        // Scroll to top
        window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
        // Switch to Interactive View
        interactiveView.style.display = 'block';
        simpleView.style.display = 'none';
        fab.style.display = 'block';
        backToTop.style.display = 'block';
        viewToggleText.innerHTML = '<i class="fas fa-book-open"></i> <span>Simple View</span>';
        
        // Show notification
        showViewNotification('Switched to Interactive View', 'success');
        
        // Scroll to top
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}

// Show View Switch Notification
function showViewNotification(message, type) {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `view-notification ${type}`;
    notification.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : 'info-circle'}"></i>
        <span>${message}</span>
    `;
    
    // Add to body
    document.body.appendChild(notification);
    
    // Show notification
    setTimeout(() => {
        notification.classList.add('show');
    }, 100);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

// Toggle Floating Action Button
function toggleFAB() {
    const fabMenu = document.getElementById('fabMenu');
    fabMenu.classList.toggle('active');
}

// Close FAB when clicking outside
document.addEventListener('click', (e) => {
    const floatingActions = document.getElementById('floatingActions');
    const fabMenu = document.getElementById('fabMenu');
    
    if (floatingActions && !floatingActions.contains(e.target)) {
        fabMenu.classList.remove('active');
    }
});

// Share Constitution
function shareConstitution() {
    const shareData = {
        title: 'Constitution of India',
        text: 'Explore the Constitution of India - The Supreme Law of the Land',
        url: window.location.href
    };
    
    if (navigator.share) {
        navigator.share(shareData)
            .then(() => console.log('Shared successfully'))
            .catch((error) => console.log('Error sharing:', error));
    } else {
        // Fallback: Copy to clipboard
        navigator.clipboard.writeText(window.location.href)
            .then(() => {
                alert('Link copied to clipboard!');
            })
            .catch((error) => {
                console.log('Error copying:', error);
            });
    }
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    loadDuties();
    initSearch();
    initFilters();
    initBackToTop();
    
    console.log('Constitution page initialized successfully with interactive features!');
});
