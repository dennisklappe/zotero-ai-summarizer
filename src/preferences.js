Zotero.AISummarizer.Preferences = {
    init() {
        if (!Zotero.Prefs.get('extensions.zotero.extensions.zotero-ai-summarizer.openai-api-key')) {
            Zotero.Prefs.set('extensions.zotero.extensions.zotero-ai-summarizer.openai-api-key', '');
        }
    }
};

Zotero.AISummarizer.Preferences.init();