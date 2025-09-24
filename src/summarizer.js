Zotero.AISummarizer.Summarizer = {
    async generateSummary(style = 'default') {
        // Get item from UI context or selected items
        let item = Zotero.AISummarizer._currentItem;
        
        if (!item) {
            const items = Zotero.getActiveZoteroPane().getSelectedItems();
            if (!items || items.length === 0) {
                throw new Error('Please select an item to summarize');
            }
            item = items[0];
        }
        const text = await this.extractTextFromItem(item);
        
        if (!text) {
            throw new Error('No PDF available for this item');
        }

        const apiKey = Zotero.Prefs.get('extensions.zotero.extensions.zotero-ai-summarizer.openai-api-key');
        if (!apiKey) {
            throw new Error('Please set your OpenAI API key in preferences (Edit → Settings → Advanced → Config Editor → extensions.zotero.extensions.zotero-ai-summarizer.openai-api-key)');
        }

        const prompt = this.getPromptForStyle(style, text);
        return await this.callOpenAI(apiKey, prompt);
    },

    async extractTextFromItem(item) {
        const attachments = await item.getAttachments();
        
        for (let attachmentID of attachments) {
            const attachment = await Zotero.Items.getAsync(attachmentID);
            
            if (attachment.isPDFAttachment()) {
                const path = await attachment.getFilePathAsync();
                if (path) {
                    try {
                        const fullText = await Zotero.PDFWorker.getFullText(attachmentID);
                        // Check if it's an object with text property
                        if (typeof fullText === 'object' && fullText.text) {
                            return fullText.text;
                        } else if (typeof fullText === 'string') {
                            return fullText;
                        } else {
                            console.error('Unexpected PDF text format:', fullText);
                            return null;
                        }
                    } catch (e) {
                        console.error('Error extracting PDF text:', e);
                    }
                }
            }
        }
        
        return null;
    },

    getPromptForStyle(style, text) {
        const maxLength = 4000;
        const truncatedText = text.length > maxLength ? text.substring(0, maxLength) + '...' : text;
        
        const prompts = {
            'default': `Please provide a concise summary of the following academic article in 3-4 sentences:\n\nArticle text:\n${truncatedText}`,
            'bullets': `Please summarize the following academic article using bullet points. Format your response with each point on a new line starting with "• ". Include:\n• Main objective/research question\n• Methodology\n• Key findings\n• Conclusions\n• Implications\n\nArticle text:\n${truncatedText}`,
            'academic': `Please provide an academic abstract-style summary of the following article. Format with clear paragraph breaks between sections:\n\nBackground: Context and research question\n\nMethods: Study design and approach\n\nResults: Main findings with key data\n\nConclusions: Implications and significance\n\nArticle text:\n${truncatedText}`,
            'quotes': `Please extract 5-7 of the most significant, interesting, or impactful quotes from the following article. Each quote must be EXACTLY as it appears in the text, word-for-word. Format each quote on a new line with quotation marks.\n\nArticle text:\n${truncatedText}`
        };
        
        return prompts[style] || prompts['default'];
    },

    async callOpenAI(apiKey, prompt) {
        const url = 'https://api.openai.com/v1/chat/completions';
        
        const response = await fetch(url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${apiKey}`
            },
            body: JSON.stringify({
                model: 'gpt-5-mini',
                messages: [
                    {
                        role: 'system',
                        content: 'You are an expert at summarizing academic articles clearly and concisely.'
                    },
                    {
                        role: 'user',
                        content: prompt
                    }
                ],
                max_completion_tokens: 500
            })
        });

        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.error?.message || 'OpenAI API error');
        }

        const data = await response.json();
        return data.choices[0].message.content;
    }
};