if (!Zotero.AISummarizer) {
    Zotero.AISummarizer = {
    id: null,
    version: null,
    rootURI: null,
    initialized: false,
    addedElementIDs: [],

    init({ id, version, rootURI }) {
        if (this.initialized) return;
        this.id = id;
        this.version = version;
        this.rootURI = rootURI;
        this.initialized = true;

        Services.scriptloader.loadSubScript(rootURI + "src/ui.js");
        Services.scriptloader.loadSubScript(rootURI + "src/summarizer.js");
        Services.scriptloader.loadSubScript(rootURI + "src/preferences.js");

        this.UI.init();
    },

    shutdown() {
        this.UI.shutdown();
        this.initialized = false;
    },

    getString(name) {
        try {
            return Zotero.getString(`aiSummarizer.${name}`);
        } catch (e) {
            return Services.strings
                .createBundle("chrome://zotero-ai-summarizer/locale/ai-summarizer.properties")
                .GetStringFromName(`aiSummarizer.${name}`);
        }
    }
    };
}