document.addEventListener('DOMContentLoaded', () => {

    // Mobile Menu Toggle
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            const icon = hamburger.querySelector('i');
            icon.className = navMenu.classList.contains('active') ? 'fa-solid fa-xmark' : 'fa-solid fa-bars';
        });
    }

    // Helper: Fetch JSON
    async function fetchData(url) {
        try {
            const res = await fetch(url);
            if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
            return await res.json();
        } catch (error) {
            console.error(`Error fetching ${url}:`, error);
            return [];
        }
    }

    // 1. Load Notes
    const notesContainer = document.getElementById('notes-container');
    if (notesContainer) {
        fetchData('./data/notes.json').then(data => {
            notesContainer.innerHTML = ''; 
            const limit = notesContainer.getAttribute('data-limit');
            const targetCategory = notesContainer.getAttribute('data-category');
            
            let items = data;
            if (targetCategory) items = items.filter(item => item.category === targetCategory);
            if (limit) items = items.slice(0, parseInt(limit));
            
            if (items.length === 0) notesContainer.innerHTML = '<p class="text-muted">No notes available for this category yet.</p>';

            items.forEach((note) => {
                const html = `
                    <div class="card note-card">
                        <span class="note-badge">${note.category}</span>
                        <h3>${note.title}</h3>
                        <p>${note.description}</p>
                        <div class="note-meta">
                            <span><i class="fa-regular fa-file-pdf"></i> PDF • ${note.fileSize}</span>
                        </div>
                        <button class="btn btn-outline" onclick="alert('Downloading Note...')">Download</button>
                    </div>
                `;
                notesContainer.insertAdjacentHTML('beforeend', html);
            });
        });
    }

    // 2. Load MCQs into PDF Download Cards
    const mcqsContainer = document.getElementById('mcqs-container');
    if (mcqsContainer) {
        fetchData('./data/mcqs.json').then(data => {
            mcqsContainer.innerHTML = '';
            const limit = mcqsContainer.getAttribute('data-limit');
            const targetCategory = mcqsContainer.getAttribute('data-category');
            
            let items = data;
            if (targetCategory) items = items.filter(item => item.category.includes(targetCategory));
            if (limit) items = items.slice(0, parseInt(limit));

            if (items.length === 0) mcqsContainer.innerHTML = '<p class="text-muted">No MCQs available for this category yet.</p>';

            items.forEach((mcq) => {
                const html = `
                    <div class="card note-card" style="border-top: 4px solid var(--primary-color);">
                        <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 1rem;">
                            <span class="note-badge" style="background: rgba(124, 58, 237, 0.1); color: #7c3aed; margin-bottom: 0;">${mcq.category}</span>
                            <i class="fa-solid fa-list-check" style="font-size: 1.5rem; color: #cbd5e1;"></i>
                        </div>
                        <h3>${mcq.title}</h3>
                        <p>${mcq.description}</p>
                        <div class="note-meta">
                            <span><i class="fa-regular fa-file-pdf"></i> PDF • ${mcq.fileSize}</span>
                            <span>${mcq.dateAdded}</span>
                        </div>
                        <button class="btn btn-outline" style="border-color: #7c3aed; color: #7c3aed;" onclick="alert('Downloading MCQs PDF...')">Download MCQs</button>
                    </div>
                `;
                mcqsContainer.insertAdjacentHTML('beforeend', html);
            });
        });
    }

    // 3. Load Past Papers
    const pastpapersContainer = document.getElementById('pastpapers-container');
    if (pastpapersContainer) {
        fetchData('./data/pastpapers.json').then(data => {
            pastpapersContainer.innerHTML = '';
            const limit = pastpapersContainer.getAttribute('data-limit');
            const targetCategory = pastpapersContainer.getAttribute('data-category');
            
            let items = data;
            if (targetCategory) items = items.filter(item => item.category === targetCategory);
            if (limit) items = items.slice(0, parseInt(limit));

            if (items.length === 0) pastpapersContainer.innerHTML = '<p class="text-muted">No past papers available for this category yet.</p>';

            items.forEach((paper) => {
                const html = `
                    <div class="card note-card" style="border-top: 4px solid var(--success-color);">
                        <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 1rem;">
                            <span class="note-badge" style="background: var(--success-light); color: var(--success-color); margin-bottom: 0;">${paper.category} - ${paper.year}</span>
                            <i class="fa-solid fa-clock-rotate-left" style="font-size: 1.5rem; color: #cbd5e1;"></i>
                        </div>
                        <h3>${paper.title}</h3>
                        <p>${paper.description}</p>
                        <button class="btn btn-outline" style="border-color: var(--success-color); color: var(--success-color); margin-top: auto;" onclick="alert('Downloading Past Paper...')">Download Original Paper</button>
                    </div>
                `;
                pastpapersContainer.insertAdjacentHTML('beforeend', html);
            });
        });
    }

    // 4. Load Blog Posts into exact UI card structure
    const blogContainer = document.getElementById('blog-container');
    if (blogContainer) {
        fetchData('./data/blog.json').then(data => {
            blogContainer.innerHTML = '';
            const limit = 3; 
            const items = data.slice(0, limit);

            items.forEach((post) => {
                const html = `
                    <div class="card blog-card">
                        <img src="${post.image}" alt="${post.title}">
                        <div class="blog-content">
                            <div class="blog-meta">
                                <span class="note-badge" style="margin:0;">${post.category}</span>
                                <span>${post.date}</span>
                            </div>
                            <h3>${post.title}</h3>
                            <p>${post.excerpt}</p>
                            <a href="#" style="color:var(--primary-color); font-weight:600; font-size:0.85rem;">Read More <i class="fa-solid fa-arrow-right" style="margin-left:0.25rem;"></i></a>
                        </div>
                    </div>
                `;
                blogContainer.insertAdjacentHTML('beforeend', html);
            });
        });
    }

    // FAQ Accordion Logic (Smooth)
    const faqQuestions = document.querySelectorAll('.faq-question');
    faqQuestions.forEach(btn => {
        btn.addEventListener('click', function() {
            const answer = this.nextElementSibling;
            
            // Ensure only one panel is open at a time
            faqQuestions.forEach(otherBtn => {
                if (otherBtn !== this) {
                    const otherAnswer = otherBtn.nextElementSibling;
                    if(otherAnswer) otherAnswer.classList.remove('show');
                    const otherIcon = otherBtn.querySelector('i');
                    if (otherIcon) otherIcon.style.transform = 'rotate(0deg)';
                }
            });

            // Toggle clicked panel
            if(answer) {
                answer.classList.toggle('show');
                const icon = this.querySelector('i');
                if (icon) {
                    icon.style.transition = 'transform 0.4s ease';
                    if (answer.classList.contains('show')) {
                        icon.style.transform = 'rotate(180deg)';
                    } else {
                        icon.style.transform = 'rotate(0deg)';
                    }
                }
            }
        });
    });

    // Cookie Consent Banner (AdSense Requirement)
    if (!localStorage.getItem('cookieConsent')) {
        const bannerHtml = `
            <div class="cookie-banner show" id="cookieBanner">
                <div>
                    <h4 style="margin-bottom:0.5rem;"><i class="fa-solid fa-cookie-bite" style="color:#eab308; margin-right:0.5rem;"></i>We use cookies</h4>
                    <p>We use cookies to personalize content and ads, to provide social media features and to analyze our traffic. We also share information about your use of our site with our advertising and analytics partners.</p>
                </div>
                <div class="cookie-buttons">
                    <button class="btn btn-outline" id="declineCookies" style="border-color:#64748b; color:#cbd5e1;">Decline</button>
                    <button class="btn btn-primary" id="acceptCookies">Accept All</button>
                </div>
            </div>
        `;
        document.body.insertAdjacentHTML('beforeend', bannerHtml);

        document.getElementById('acceptCookies').addEventListener('click', () => {
            localStorage.setItem('cookieConsent', 'true');
            document.getElementById('cookieBanner').classList.remove('show');
        });
        document.getElementById('declineCookies').addEventListener('click', () => {
            localStorage.setItem('cookieConsent', 'false');
            document.getElementById('cookieBanner').classList.remove('show');
        });
    }

    // Search Autocomplete Logic
    const searchInput = document.getElementById('main-search');
    const suggestionsBox = document.getElementById('search-suggestions');
    const searchBtn = document.getElementById('search-btn');

    // Upgraded array of objects representing actual content
    const searchContent = [
        { title: "Class 10 Computer Science Past Papers", url: "past-papers.html", keywords: ["matric", "computer", "board", "old papers"], category: "Past Papers" },
        { title: "MDCAT Biology Complete MCQs", url: "mcqs.html", keywords: ["mdcat", "biology", "mcqs", "medical", "entry test", "mbbs"], category: "MCQs" },
        { title: "CSS Current Affairs Notes 2026", url: "notes.html", keywords: ["css", "current affairs", "notes", "federal"], category: "Study Notes" },
        { title: "NTS General Knowledge Guide", url: "exam-nts.html", keywords: ["nts", "gk", "general knowledge", "guide"], category: "Study Notes" },
        { title: "IELTS Writing Task 2 Vocabulary", url: "exam-ielts.html", keywords: ["ielts", "writing", "vocabulary", "english"], category: "Study Notes" },
        { title: "FPSC Inspector Customs Syllabus", url: "exam-fpsc.html", keywords: ["fpsc", "inspector", "customs", "syllabus", "jobs"], category: "Past Papers" },
        { title: "PMS Punjab English Precis", url: "exam-css.html", keywords: ["pms", "punjab", "english", "precis", "provincial"], category: "Past Papers" },
        { title: "Physics Chapter 1 MCQs", url: "mcqs.html", keywords: ["physics", "chapter 1", "mcqs", "science"], category: "MCQs" }
    ];

    if (searchInput && suggestionsBox) {
        searchInput.addEventListener('input', (e) => {
            const val = e.target.value.toLowerCase().trim();
            suggestionsBox.innerHTML = '';
            
            if (val) {
                // Advanced Filtering Logic
                const matches = searchContent.filter(c => 
                    c.title.toLowerCase().includes(val) || 
                    c.keywords.some(k => k.toLowerCase().includes(val))
                );
                
                if (matches.length > 0) {
                    suggestionsBox.classList.add('active');
                    matches.forEach(m => {
                        // Clickable UI Dropdown
                        const a = document.createElement('a');
                        a.href = m.url;
                        a.className = 'suggestion-item';
                        a.style.textDecoration = 'none';
                        a.innerHTML = `
                            <i class="fa-solid fa-magnifying-glass" style="margin-right:0.8rem; color:var(--text-muted); font-size:1.1rem;"></i> 
                            <div style="display:flex; flex-direction:column; gap:0.2rem;">
                                <span style="font-weight:600; color:var(--text-dark); font-size:0.95rem;">${m.title}</span>
                                <span class="note-badge" style="margin:0; font-size:0.65rem; padding:0.15rem 0.5rem; align-self:flex-start;">${m.category}</span>
                            </div>
                        `;
                        suggestionsBox.appendChild(a);
                    });
                } else {
                    suggestionsBox.classList.remove('active');
                }
            } else {
                suggestionsBox.classList.remove('active');
            }
        });

        document.addEventListener('click', (e) => {
            if (!e.target.closest('.hero-search')) {
                suggestionsBox.classList.remove('active');
            }
        });
    }

    // Navbar Search Scroll
    const navSearchBtn = document.getElementById('nav-search-btn');
    if (navSearchBtn && searchInput) {
        navSearchBtn.addEventListener('click', () => {
            searchInput.scrollIntoView({ behavior: 'smooth', block: 'center' });
            setTimeout(() => {
                searchInput.focus();
            }, 500); 
        });
    }

    // Persistent Dark/Light Theme Toggle
    const themeToggleBtn = document.getElementById('theme-toggle-btn');
    const body = document.body;
    
    const currentTheme = localStorage.getItem('theme');
    if (currentTheme === 'dark') {
        body.classList.add('dark-mode');
        if (themeToggleBtn) themeToggleBtn.innerHTML = '<i class="fa-solid fa-sun"></i>';
    }

    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', () => {
            body.classList.toggle('dark-mode');
            
            if (body.classList.contains('dark-mode')) {
                localStorage.setItem('theme', 'dark');
                themeToggleBtn.innerHTML = '<i class="fa-solid fa-sun"></i>';
            } else {
                localStorage.setItem('theme', 'light');
                themeToggleBtn.innerHTML = '<i class="fa-regular fa-moon"></i>';
            }
        });
    }

});
