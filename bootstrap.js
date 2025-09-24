var Zotero;
var chromeHandle;

if (typeof Services == 'undefined') {
    try {
        Components.utils.import('resource://gre/modules/Services.jsm');
    } catch (e) {
        // Already imported
    }
}

function install(data, reason) {}

function uninstall(data, reason) {}

async function startup({ id, version, resourceURI, rootURI = resourceURI.spec }, reason) {
    try {
        await Zotero.initializationPromise;

        // Load plugin scope
        Services.scriptloader.loadSubScript(rootURI + "src/index.js");

        if (Zotero.AISummarizer && Zotero.AISummarizer.init) {
            Zotero.AISummarizer.init({ id, version, rootURI });
        }
    } catch (e) {
        Zotero.logError(e);
        dump('AI Summarizer startup error: ' + e + '\n');
    }
}

function shutdown({ id, version, resourceURI, rootURI = resourceURI.spec }, reason) {
    if (reason == APP_SHUTDOWN) {
        return;
    }
    
    Zotero.AISummarizer.shutdown();
    
    // Remove addon object
    delete Zotero.AISummarizer;
}