// UGC-NET CS Study App - Search Engine

class SearchEngine {
    constructor(syllabus) {
        this.syllabus = syllabus;
        this.index = [];
        this.isBuilding = false;
        this.isReady = false;

        // Build index asynchronously
        this.buildIndex();
    }

    async buildIndex() {
        if (this.isBuilding) return;
        this.isBuilding = true;

        try {
            for (const unit of this.syllabus.units) {
                try {
                    const response = await fetch(unit.chaptersFile);
                    if (!response.ok) continue;

                    const unitData = await response.json();

                    // Index unit
                    this.index.push({
                        type: 'unit',
                        unitId: unit.id,
                        unitNumber: unit.number,
                        unitTitle: unit.title,
                        shortTitle: unit.shortTitle,
                        searchText: this.normalizeText(unit.title + ' ' + unit.shortTitle)
                    });

                    for (const chapter of unitData.chapters) {
                        // Index chapter
                        this.index.push({
                            type: 'chapter',
                            unitId: unit.id,
                            unitNumber: unit.number,
                            unitTitle: unit.shortTitle,
                            chapterId: chapter.id,
                            chapterNumber: chapter.number,
                            chapterTitle: chapter.title,
                            searchText: this.normalizeText(chapter.title)
                        });

                        for (const subtopic of chapter.subtopics) {
                            // Index subtopic
                            this.index.push({
                                type: 'subtopic',
                                unitId: unit.id,
                                unitNumber: unit.number,
                                unitTitle: unit.shortTitle,
                                chapterId: chapter.id,
                                chapterNumber: chapter.number,
                                chapterTitle: chapter.title,
                                subtopicId: subtopic.id,
                                subtopicTitle: subtopic.title,
                                contentPath: subtopic.contentPath,
                                keywords: subtopic.keywords || [],
                                searchText: this.normalizeText([
                                    subtopic.title,
                                    ...(subtopic.keywords || [])
                                ].join(' '))
                            });
                        }
                    }
                } catch (error) {
                    console.warn(`Failed to index unit ${unit.id}:`, error);
                }
            }

            this.isReady = true;
            console.log(`Search index built with ${this.index.length} entries`);

        } catch (error) {
            console.error('Failed to build search index:', error);
        }

        this.isBuilding = false;
    }

    normalizeText(text) {
        return text
            .toLowerCase()
            .replace(/[^\w\s]/g, ' ')
            .replace(/\s+/g, ' ')
            .trim();
    }

    search(query) {
        const resultsContainer = document.getElementById('searchResults');

        if (!query || query.length < 2) {
            resultsContainer.classList.remove('active');
            resultsContainer.innerHTML = '';
            return [];
        }

        if (!this.isReady) {
            resultsContainer.innerHTML = '<div class="no-results">Building search index...</div>';
            resultsContainer.classList.add('active');
            return [];
        }

        const normalizedQuery = this.normalizeText(query);
        const queryTerms = normalizedQuery.split(' ').filter(t => t.length >= 2);

        if (queryTerms.length === 0) {
            resultsContainer.classList.remove('active');
            return [];
        }

        const results = this.index
            .map(item => {
                let score = 0;

                for (const term of queryTerms) {
                    // Exact title match (highest priority)
                    if (item.type === 'subtopic' &&
                        item.subtopicTitle.toLowerCase().includes(term)) {
                        score += 20;
                    }

                    if (item.type === 'chapter' &&
                        item.chapterTitle.toLowerCase().includes(term)) {
                        score += 15;
                    }

                    if (item.type === 'unit' &&
                        (item.unitTitle.toLowerCase().includes(term) ||
                         item.shortTitle.toLowerCase().includes(term))) {
                        score += 10;
                    }

                    // Keyword match
                    if (item.keywords &&
                        item.keywords.some(k => k.toLowerCase().includes(term))) {
                        score += 15;
                    }

                    // General search text match
                    if (item.searchText.includes(term)) {
                        score += 5;
                    }

                    // Starts with bonus
                    if (item.searchText.startsWith(term)) {
                        score += 10;
                    }
                }

                return { ...item, score };
            })
            .filter(item => item.score > 0)
            .sort((a, b) => {
                // Sort by score, then by type priority
                if (b.score !== a.score) return b.score - a.score;

                const typePriority = { subtopic: 3, chapter: 2, unit: 1 };
                return typePriority[b.type] - typePriority[a.type];
            })
            .slice(0, 20);

        this.displayResults(results, resultsContainer);
        return results;
    }

    displayResults(results, container) {
        if (results.length === 0) {
            container.innerHTML = '<div class="no-results">No results found</div>';
            container.classList.add('active');
            return;
        }

        container.innerHTML = results.map(r => {
            if (r.type === 'subtopic') {
                return `
                    <a class="search-result-item"
                       href="#${r.unitId}/${r.chapterId}/${r.subtopicId}"
                       onclick="app.loadSubtopic('${r.contentPath}', '${r.unitId}', '${r.chapterId}', '${r.subtopicId}'); document.getElementById('searchResults').classList.remove('active'); document.getElementById('searchInput').value = ''; return false;">
                        <div class="result-title">${this.highlightMatch(r.subtopicTitle)}</div>
                        <div class="result-path">
                            Unit ${r.unitNumber} › ${r.chapterTitle}
                        </div>
                    </a>
                `;
            } else if (r.type === 'chapter') {
                return `
                    <a class="search-result-item"
                       href="#"
                       onclick="app.openUnit('${r.unitId}'); document.getElementById('searchResults').classList.remove('active'); document.getElementById('searchInput').value = ''; return false;">
                        <div class="result-title">${this.highlightMatch(r.chapterTitle)}</div>
                        <div class="result-path">
                            Unit ${r.unitNumber} › Chapter ${r.chapterNumber}
                        </div>
                    </a>
                `;
            } else {
                return `
                    <a class="search-result-item"
                       href="#"
                       onclick="app.openUnit('${r.unitId}'); document.getElementById('searchResults').classList.remove('active'); document.getElementById('searchInput').value = ''; return false;">
                        <div class="result-title">${this.highlightMatch(r.unitTitle)}</div>
                        <div class="result-path">
                            Unit ${r.unitNumber}
                        </div>
                    </a>
                `;
            }
        }).join('');

        container.classList.add('active');
    }

    highlightMatch(text) {
        // For now, just return the text without highlighting
        // Could add highlighting based on query terms if needed
        return text;
    }
}

// Export for use
window.SearchEngine = SearchEngine;
