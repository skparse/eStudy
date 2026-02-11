// UGC-NET CS Study App - Markdown Renderer

class MarkdownRenderer {
    constructor() {
        this.basePath = '';
        this.configureMarked();
    }

    configureMarked() {
        // Configure marked.js with custom renderer
        const renderer = {
            // Custom heading - add anchor links
            heading({ tokens, depth }) {
                const text = this.parser.parseInline(tokens);
                const id = text.toLowerCase().replace(/[^\w]+/g, '-');
                return `<h${depth} id="${id}">${text}</h${depth}>\n`;
            },

            // Custom image - handle relative paths
            image({ href, title, text }) {
                const resolvedHref = window.markdownRenderer.resolveImagePath(href);
                const titleAttr = title ? ` title="${title}"` : '';
                return `<img src="${resolvedHref}" alt="${text}"${titleAttr} loading="lazy">`;
            },

            // Custom link - external links open in new tab
            link({ href, title, tokens }) {
                const text = this.parser.parseInline(tokens);
                const isExternal = href && (href.startsWith('http://') || href.startsWith('https://'));
                const titleAttr = title ? ` title="${title}"` : '';
                const targetAttr = isExternal ? ' target="_blank" rel="noopener noreferrer"' : '';
                return `<a href="${href}"${titleAttr}${targetAttr}>${text}</a>`;
            },

            // Custom code block
            code({ text, lang }) {
                const langClass = lang ? ` class="language-${lang}"` : '';
                const escaped = text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
                return `<pre><code${langClass}>${escaped}</code></pre>\n`;
            }
        };

        marked.use({ renderer });
    }

    setBasePath(contentPath) {
        const lastSlash = contentPath.lastIndexOf('/');
        this.basePath = lastSlash > 0 ? contentPath.substring(0, lastSlash) : '';
    }

    resolveImagePath(href) {
        if (!href) return href;
        if (href.startsWith('http://') ||
            href.startsWith('https://') ||
            href.startsWith('/') ||
            href.startsWith('data:')) {
            return href;
        }
        if (this.basePath) {
            return `${this.basePath}/${href}`;
        }
        return href;
    }

    parseFrontmatter(markdown) {
        const frontmatterRegex = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?/;
        const match = markdown.match(frontmatterRegex);

        if (match) {
            const frontmatter = match[1];
            const content = markdown.slice(match[0].length);
            const metadata = {};

            frontmatter.split('\n').forEach(line => {
                const colonIndex = line.indexOf(':');
                if (colonIndex > 0) {
                    const key = line.substring(0, colonIndex).trim();
                    const value = line.substring(colonIndex + 1).trim();
                    metadata[key] = value;
                }
            });

            return { content, metadata };
        }

        return { content: markdown, metadata: {} };
    }

    render(markdown) {
        // Parse frontmatter
        const { content, metadata } = this.parseFrontmatter(markdown);

        // Render markdown to HTML
        const html = marked.parse(content);

        // Build article structure
        let headerHtml = '';
        if (metadata.title) {
            headerHtml = `
                <header class="content-header">
                    <h1>${metadata.title}</h1>
                    ${metadata.lastUpdated ? `<time>Last updated: ${metadata.lastUpdated}</time>` : ''}
                </header>
            `;
        }

        return `
            <article class="markdown-content">
                ${headerHtml}
                <div class="content-body">
                    ${html}
                </div>
            </article>
        `;
    }
}

// Create global instance
window.markdownRenderer = new MarkdownRenderer();
