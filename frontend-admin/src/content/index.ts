// Content Script: Runs in the context of the web page
console.log('[Demo Extension] Content script loaded.');

// Listen for messages from the Popup
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.action === 'TRAVERSE_DOM') {
        try {
            const result = traverseDOM();
            sendResponse({ success: true, data: result });
        } catch (error: any) {
            sendResponse({ success: false, error: error.message });
        }
    }
    return true; // Keep the messaging channel open for asynchronous response
});

function traverseDOM(): string[] {
    // Example: Collect all H1, H2, and H3 tags
    const headings = document.querySelectorAll('h1, h2, h3');
    const texts: string[] = [];

    headings.forEach((el) => {
        const text = (el as HTMLElement).innerText.trim();
        if (text) {
            texts.push(`[${el.tagName}] ${text}`);
        }
    });

    if (texts.length === 0) {
        return ['No headings (h1-h3) found on this page.'];
    }

    return texts;
}
