Zotero.AISummarizer.UI = {
    itemPaneID: null,
    _buttonAdded: false,

    init() {
        // Wait for Zotero to be ready
        if (typeof Zotero !== 'undefined' && Zotero.uiReadyPromise) {
            Zotero.uiReadyPromise.then(() => {
                this.registerItemPaneSection();
            });
        } else {
            setTimeout(() => this.init(), 1000);
        }
    },

    shutdown() {
        if (this.itemPaneID && Zotero.ItemPaneManager) {
            Zotero.ItemPaneManager.unregisterSection(this.itemPaneID);
        }
    },

    registerItemPaneSection() {
        if (!Zotero.ItemPaneManager) {
            console.log('AI Summarizer: ItemPaneManager not available');
            return;
        }

        try {
            this.itemPaneID = Zotero.ItemPaneManager.registerSection({
                paneID: 'zotero-ai-summary',
                pluginID: Zotero.AISummarizer.id,
                header: {
                    l10nID: 'zotero-ai-summary-header',
                    label: 'AI Summary',
                    icon: 'chrome://zotero-ai-summarizer/content/sparkle-icon.svg'
                },
                sidenav: {
                    l10nID: 'zotero-ai-summary-sidenav',
                    label: 'AI Summary',
                    icon: 'chrome://zotero-ai-summarizer/content/sparkle-icon.svg'
                },
                onRender: ({ body, item, setSectionSummary }) => {
                    const doc = body.ownerDocument;
                    
                    // Clear existing content
                    body.innerHTML = '';
                    
                    // Create container
                    const container = doc.createElement('div');
                    container.style.cssText = 'padding: 10px;';
                    
                    // Add summary style selector
                    const styleLabel = doc.createElement('label');
                    styleLabel.textContent = 'Summary Style:';
                    styleLabel.style.cssText = 'display: block; margin-bottom: 5px; font-weight: bold;';
                    container.appendChild(styleLabel);
                    
                    const select = doc.createElement('select');
                    select.id = 'ai-summary-style';
                    select.style.cssText = 'width: 100%; margin-bottom: 10px; padding: 5px;';
                    
                    const styles = [
                        { value: 'default', label: 'Default Summary' },
                        { value: 'bullets', label: 'Bullet Points' },
                        { value: 'academic', label: 'Academic Abstract' },
                        { value: 'quotes', label: 'Key Quotes' }
                    ];
                    
                    styles.forEach(style => {
                        const option = doc.createElement('option');
                        option.value = style.value;
                        option.textContent = style.label;
                        select.appendChild(option);
                    });
                    
                    container.appendChild(select);
                    
                    // Add generate button
                    const button = doc.createElement('button');
                    button.textContent = 'Generate Summary';
                    button.style.cssText = `
                        width: 100%;
                        background: #007acc;
                        color: white;
                        border: none;
                        padding: 10px;
                        border-radius: 4px;
                        cursor: pointer;
                        margin-bottom: 10px;
                        text-align: center;
                        display: block;
                        font-size: 14px;
                    `;
                    
                    button.onclick = async () => {
                        await this.generateSummary(doc, container, item, select.value);
                    };
                    
                    container.appendChild(button);
                    
                    // Add result area
                    const resultContainer = doc.createElement('div');
                    resultContainer.id = 'ai-summary-result';
                    resultContainer.style.display = 'none';
                    container.appendChild(resultContainer);
                    
                    body.appendChild(container);
                }
            });
            
            console.log('AI Summarizer: Section registered successfully');
        } catch (e) {
            console.error('AI Summarizer: Failed to register section:', e);
        }
    },

    async generateSummary(doc, container, item, style) {
        const button = container.querySelector('button');
        const resultContainer = container.querySelector('#ai-summary-result');
        
        button.disabled = true;
        button.textContent = 'Generating...';
        button.style.cursor = 'not-allowed';
        button.style.opacity = '0.7';
        
        // Clear previous result
        resultContainer.innerHTML = '';
        resultContainer.style.display = 'block';
        
        try {
            // Store current item for the summarizer
            Zotero.AISummarizer._currentItem = item;
            
            const summary = await Zotero.AISummarizer.Summarizer.generateSummary(style);
            
            const resultLabel = doc.createElement('label');
            resultLabel.textContent = 'Generated Summary:';
            resultLabel.style.cssText = 'display: block; margin-bottom: 5px; font-weight: bold;';
            resultContainer.appendChild(resultLabel);
            
            const textarea = doc.createElement('textarea');
            textarea.value = summary;
            textarea.style.cssText = `
                width: 100%;
                height: 400px;
                border: 1px solid #ddd;
                border-radius: 4px;
                padding: 8px;
                resize: vertical;
                font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
                font-size: 13px;
                line-height: 1.5;
                white-space: pre-wrap;
            `;
            textarea.readOnly = true;
            resultContainer.appendChild(textarea);
            
        } catch (error) {
            const errorDiv = doc.createElement('div');
            errorDiv.style.cssText = 'color: red; padding: 10px;';
            errorDiv.textContent = `Error: ${error.message}`;
            resultContainer.appendChild(errorDiv);
        } finally {
            button.disabled = false;
            button.textContent = 'Generate Summary';
            button.style.cursor = 'pointer';
            button.style.opacity = '1';
        }
    }
};