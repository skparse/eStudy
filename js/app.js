// UGC-NET CS Study App - Main Application Controller

class StudyApp {
    constructor() {
        this.syllabus = null;
        this.unitsData = {};
        this.currentContent = null;
        this.navigationHistory = [];
        this.isCompactView = false;

        this.init();
    }

    async init() {
        try {
            // Check if running from file:// protocol
            if (window.location.protocol === 'file:') {
                this.showError(`
                    <strong>Local Server Required</strong><br><br>
                    Please run the site using a local server:<br><br>
                    <code>python -m http.server 8000</code><br><br>
                    Then open: <a href="http://localhost:8000">http://localhost:8000</a>
                `);
                return;
            }

            // Load syllabus structure
            this.syllabus = await this.loadJSON('data/syllabus.json');

            // Load saved preferences
            this.loadPreferences();

            // Render UI
            this.renderSidebar();
            this.renderUnitsGrid();

            // Setup event listeners
            this.setupEventListeners();

            // Initialize search
            window.searchEngine = new SearchEngine(this.syllabus);

            // Handle initial route
            this.handleRoute();

        } catch (error) {
            console.error('Failed to initialize app:', error);
            this.showError('Failed to load syllabus data. Please ensure you\'re running from a local server.');
        }
    }

    async loadJSON(path) {
        console.log('Loading JSON:', path);
        const response = await fetch(path);
        if (!response.ok) {
            throw new Error(`Failed to load ${path}: ${response.status}`);
        }
        return response.json();
    }

    loadPreferences() {
        // Load compact view preference
        const savedCompactView = localStorage.getItem('compactView');
        if (savedCompactView === 'true') {
            this.isCompactView = true;
            document.body.classList.add('compact-view');
            document.getElementById('viewToggle').classList.add('active');
        }
    }

    // Render sidebar navigation
    renderSidebar() {
        const container = document.getElementById('unitsList');

        container.innerHTML = this.syllabus.units.map(unit => `
            <div class="unit-section" data-unit-id="${unit.id}">
                <div class="unit-header" onclick="app.toggleUnit('${unit.id}')">
                    <span class="unit-indicator" data-unit="${unit.number}"></span>
                    <div class="unit-label">
                        <span class="unit-number">Unit ${unit.number}</span>
                        <span class="unit-title">${unit.shortTitle}</span>
                    </div>
                    <svg class="unit-chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <polyline points="9 18 15 12 9 6"></polyline>
                    </svg>
                </div>
                <div class="chapters-container" id="chapters-${unit.id}">
                    <div class="loading">Loading...</div>
                </div>
            </div>
        `).join('');
    }

    // Render units grid on welcome screen
    renderUnitsGrid() {
        const container = document.getElementById('unitsGrid');

        container.innerHTML = this.syllabus.units.map(unit => `
            <div class="unit-card" data-unit="${unit.number}" onclick="app.openUnit('${unit.id}')">
                <div class="card-number">Unit ${unit.number}</div>
                <div class="card-title">${unit.shortTitle}</div>
                <div class="card-chapters">Click to explore</div>
            </div>
        `).join('');
    }

    // Toggle unit expansion in sidebar
    async toggleUnit(unitId) {
        const header = document.querySelector(`[data-unit-id="${unitId}"] .unit-header`);
        const container = document.getElementById(`chapters-${unitId}`);

        if (header.classList.contains('expanded')) {
            // Collapse
            header.classList.remove('expanded');
            container.classList.remove('expanded');
        } else {
            // Expand - load data if needed
            if (!this.unitsData[unitId]) {
                const unit = this.syllabus.units.find(u => u.id === unitId);
                try {
                    this.unitsData[unitId] = await this.loadJSON(unit.chaptersFile);
                    this.renderChapters(unitId);
                } catch (error) {
                    console.error(`Failed to load unit ${unitId}:`, error);
                    container.innerHTML = '<div class="error-message">Failed to load chapters</div>';
                }
            }

            header.classList.add('expanded');
            container.classList.add('expanded');
        }
    }

    // Render chapters for a unit
    renderChapters(unitId) {
        const container = document.getElementById(`chapters-${unitId}`);
        const unitData = this.unitsData[unitId];

        container.innerHTML = unitData.chapters.map(chapter => `
            <div class="chapter-section" data-chapter-id="${chapter.id}">
                <div class="chapter-header" onclick="app.toggleChapter('${unitId}', '${chapter.id}')">
                    <svg class="chapter-chevron" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <polyline points="9 18 15 12 9 6"></polyline>
                    </svg>
                    <span>${chapter.number}. ${chapter.title}</span>
                </div>
                <div class="subtopics-container" id="subtopics-${unitId}-${chapter.id}">
                    ${chapter.subtopics.map(st => `
                        <a class="subtopic-link"
                           href="#${unitId}/${chapter.id}/${st.id}"
                           data-path="${st.contentPath}"
                           onclick="app.loadSubtopic('${st.contentPath}', '${unitId}', '${chapter.id}', '${st.id}'); return false;">
                            ${st.title}
                        </a>
                    `).join('')}
                </div>
            </div>
        `).join('');
    }

    // Toggle chapter expansion
    toggleChapter(unitId, chapterId) {
        const header = document.querySelector(`#chapters-${unitId} [data-chapter-id="${chapterId}"] .chapter-header`);
        const container = document.getElementById(`subtopics-${unitId}-${chapterId}`);

        if (header && container) {
            header.classList.toggle('expanded');
            container.classList.toggle('expanded');
        }
    }

    // Open unit from grid
    async openUnit(unitId) {
        // Open sidebar on mobile
        this.openSidebar();

        // Expand the unit
        await this.toggleUnit(unitId);

        // Scroll to unit in sidebar
        const unitSection = document.querySelector(`[data-unit-id="${unitId}"]`);
        if (unitSection) {
            unitSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    }

    // Load and display subtopic content
    async loadSubtopic(contentPath, unitId, chapterId, subtopicId) {
        console.log('loadSubtopic called with:', { contentPath, unitId, chapterId, subtopicId });

        try {
            // Update URL hash
            window.location.hash = `${unitId}/${chapterId}/${subtopicId}`;

            // Show loading state
            const contentDisplay = document.getElementById('contentDisplay');
            contentDisplay.innerHTML = '<div class="loading">Loading content</div>';
            contentDisplay.style.display = 'block';
            document.getElementById('welcomeScreen').style.display = 'none';

            // Fetch markdown content - try relative path first
            console.log('Attempting to fetch:', contentPath);
            let response = await fetch(contentPath);

            if (!response.ok) {
                console.log('Relative path failed, trying absolute path');
                const baseUrl = window.location.origin + window.location.pathname.replace(/\/[^\/]*$/, '/');
                const fullPath = baseUrl + contentPath;
                console.log('Fetching from absolute path:', fullPath);
                response = await fetch(fullPath);
            }

            if (!response.ok) {
                console.error('Fetch failed with status:', response.status);
                throw new Error('Content not found');
            }

            const markdown = await response.text();

            // Render markdown
            window.markdownRenderer.setBasePath(contentPath);
            const html = window.markdownRenderer.render(markdown);

            contentDisplay.innerHTML = html;

            // Highlight code blocks
            contentDisplay.querySelectorAll('pre code').forEach(block => {
                hljs.highlightElement(block);
            });

            // Update active state in sidebar
            this.setActiveSubtopic(unitId, chapterId, subtopicId);

            // Update breadcrumb
            this.updateBreadcrumb(unitId, chapterId, subtopicId);

            // Update navigation buttons
            this.updateNavigation(unitId, chapterId, subtopicId);

            // Show back button and bottom nav
            document.getElementById('backHome').style.display = 'flex';
            document.getElementById('bottomNav').classList.add('visible');
            document.getElementById('breadcrumbBar').classList.add('visible');

            // Store current content info
            this.currentContent = { unitId, chapterId, subtopicId, contentPath };

            // Close sidebar on mobile
            this.closeSidebar();

            // Scroll to top
            window.scrollTo(0, 0);

        } catch (error) {
            console.error('Failed to load content:', error);
            document.getElementById('contentDisplay').innerHTML = `
                <div class="error-message">
                    <h3>Content Not Found</h3>
                    <p>This note hasn't been created yet.</p>
                    <p><strong>To add content:</strong></p>
                    <p>Create file: <code>${contentPath}</code></p>
                    <p>Use this template:</p>
                    <pre style="background:#f1f5f9;padding:12px;border-radius:8px;font-size:12px;overflow-x:auto;">---
title: Your Topic Title
lastUpdated: ${new Date().toISOString().split('T')[0]}
---

# Your Topic Title

Your notes here...</pre>
                </div>
            `;
        }
    }

    // Set active subtopic in sidebar
    setActiveSubtopic(unitId, chapterId, subtopicId) {
        // Remove previous active states
        document.querySelectorAll('.subtopic-link.active').forEach(el => {
            el.classList.remove('active');
        });

        // Set new active state
        const activeLink = document.querySelector(
            `a[href="#${unitId}/${chapterId}/${subtopicId}"]`
        );
        if (activeLink) {
            activeLink.classList.add('active');
        }
    }

    // Update breadcrumb
    updateBreadcrumb(unitId, chapterId, subtopicId) {
        const unit = this.syllabus.units.find(u => u.id === unitId);
        const unitData = this.unitsData[unitId];
        const chapter = unitData?.chapters.find(c => c.id === chapterId);
        const subtopic = chapter?.subtopics.find(s => s.id === subtopicId);

        const breadcrumb = document.getElementById('breadcrumbBar');
        breadcrumb.innerHTML = `
            Unit ${unit?.number}
            <span>›</span>
            ${chapter?.title || ''}
            <span>›</span>
            ${subtopic?.title || ''}
        `;
    }

    // Update navigation buttons
    updateNavigation(unitId, chapterId, subtopicId) {
        const unitData = this.unitsData[unitId];
        if (!unitData) return;

        const chapter = unitData.chapters.find(c => c.id === chapterId);
        if (!chapter) return;

        const subtopicIndex = chapter.subtopics.findIndex(s => s.id === subtopicId);

        const prevBtn = document.getElementById('navPrev');
        const nextBtn = document.getElementById('navNext');

        // Previous button
        if (subtopicIndex > 0) {
            const prevSubtopic = chapter.subtopics[subtopicIndex - 1];
            prevBtn.disabled = false;
            prevBtn.onclick = () => this.loadSubtopic(
                prevSubtopic.contentPath, unitId, chapterId, prevSubtopic.id
            );
        } else {
            prevBtn.disabled = true;
            prevBtn.onclick = null;
        }

        // Next button
        if (subtopicIndex < chapter.subtopics.length - 1) {
            const nextSubtopic = chapter.subtopics[subtopicIndex + 1];
            nextBtn.disabled = false;
            nextBtn.onclick = () => this.loadSubtopic(
                nextSubtopic.contentPath, unitId, chapterId, nextSubtopic.id
            );
        } else {
            nextBtn.disabled = true;
            nextBtn.onclick = null;
        }
    }

    // Go back to home
    goHome() {
        document.getElementById('welcomeScreen').style.display = 'block';
        document.getElementById('contentDisplay').style.display = 'none';
        document.getElementById('backHome').style.display = 'none';
        document.getElementById('bottomNav').classList.remove('visible');
        document.getElementById('breadcrumbBar').classList.remove('visible');

        // Clear active state
        document.querySelectorAll('.subtopic-link.active').forEach(el => {
            el.classList.remove('active');
        });

        // Clear hash
        history.pushState('', document.title, window.location.pathname);

        this.currentContent = null;
    }

    // Handle URL routing
    handleRoute() {
        const hash = window.location.hash.slice(1);
        if (!hash) return;

        const parts = hash.split('/');
        if (parts.length === 3) {
            const [unitId, chapterId, subtopicId] = parts;

            // Need to load unit data first
            this.loadRouteContent(unitId, chapterId, subtopicId);
        }
    }

    async loadRouteContent(unitId, chapterId, subtopicId) {
        // Load unit data if not loaded
        if (!this.unitsData[unitId]) {
            const unit = this.syllabus.units.find(u => u.id === unitId);
            if (unit) {
                try {
                    this.unitsData[unitId] = await this.loadJSON(unit.chaptersFile);
                } catch (error) {
                    console.error(`Failed to load unit ${unitId}:`, error);
                    return;
                }
            }
        }

        const unitData = this.unitsData[unitId];
        if (!unitData) return;

        const chapter = unitData.chapters.find(c => c.id === chapterId);
        if (!chapter) return;

        const subtopic = chapter.subtopics.find(s => s.id === subtopicId);
        if (!subtopic) return;

        // Load the content
        this.loadSubtopic(subtopic.contentPath, unitId, chapterId, subtopicId);
    }

    // Toggle sidebar
    openSidebar() {
        document.getElementById('sidebar').classList.add('open');
        document.getElementById('sidebarOverlay').classList.add('visible');
    }

    closeSidebar() {
        document.getElementById('sidebar').classList.remove('open');
        document.getElementById('sidebarOverlay').classList.remove('visible');
    }

    toggleSidebar() {
        const sidebar = document.getElementById('sidebar');
        if (sidebar.classList.contains('open')) {
            this.closeSidebar();
        } else {
            this.openSidebar();
        }
    }

    // Toggle compact view
    toggleCompactView() {
        this.isCompactView = !this.isCompactView;
        document.body.classList.toggle('compact-view', this.isCompactView);
        document.getElementById('viewToggle').classList.toggle('active', this.isCompactView);
        localStorage.setItem('compactView', this.isCompactView);
    }

    // Collapse all units
    collapseAll() {
        document.querySelectorAll('.unit-header.expanded').forEach(header => {
            header.classList.remove('expanded');
        });
        document.querySelectorAll('.chapters-container.expanded').forEach(container => {
            container.classList.remove('expanded');
        });
        document.querySelectorAll('.chapter-header.expanded').forEach(header => {
            header.classList.remove('expanded');
        });
        document.querySelectorAll('.subtopics-container.expanded').forEach(container => {
            container.classList.remove('expanded');
        });
    }

    // Show error message
    showError(message) {
        document.getElementById('contentDisplay').innerHTML = `
            <div class="error-message">
                <h3>Error</h3>
                <p>${message}</p>
            </div>
        `;
        document.getElementById('contentDisplay').style.display = 'block';
        document.getElementById('welcomeScreen').style.display = 'none';
    }

    // Setup event listeners
    setupEventListeners() {
        // Menu toggle
        document.getElementById('menuToggle').addEventListener('click', () => {
            this.toggleSidebar();
        });

        // Sidebar overlay
        document.getElementById('sidebarOverlay').addEventListener('click', () => {
            this.closeSidebar();
        });

        // View toggle
        document.getElementById('viewToggle').addEventListener('click', () => {
            this.toggleCompactView();
        });

        // Collapse all
        document.getElementById('collapseAll').addEventListener('click', () => {
            this.collapseAll();
        });

        // Back home button
        document.getElementById('backHome').addEventListener('click', () => {
            this.goHome();
        });

        // Search input
        const searchInput = document.getElementById('searchInput');
        const searchResults = document.getElementById('searchResults');

        searchInput.addEventListener('input', (e) => {
            if (window.searchEngine) {
                window.searchEngine.search(e.target.value);
            }
        });

        searchInput.addEventListener('focus', () => {
            if (searchInput.value.length >= 2 && searchResults.children.length > 0) {
                searchResults.classList.add('active');
            }
        });

        // Close search results when clicking outside
        document.addEventListener('click', (e) => {
            if (!e.target.closest('.search-container')) {
                searchResults.classList.remove('active');
            }
        });

        // Handle hash changes
        window.addEventListener('hashchange', () => {
            this.handleRoute();
        });

        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            // Escape to close sidebar
            if (e.key === 'Escape') {
                this.closeSidebar();
                searchResults.classList.remove('active');
            }

            // Ctrl/Cmd + K to focus search
            if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
                e.preventDefault();
                searchInput.focus();
            }
        });
    }
}

// Initialize app when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    window.app = new StudyApp();
});
