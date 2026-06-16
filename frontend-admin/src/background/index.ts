// Background Script: Runs in the background (Service Worker)
console.log('[Demo Extension] Background service worker started.');

// Example of a background task listener
chrome.runtime.onInstalled.addListener(() => {
    console.log('[Demo Extension] Extension installed successfully.');
});

// Listen for messages from Content Script or Popup
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
    if (message.action === 'GET_DEBUG_INFO') {
        // Simulate fetching some debug info or checking browser status
        const debugInfo = {
            userAgent: navigator.userAgent,
            platform: navigator.platform,
            timestamp: new Date().toISOString()
        };
        sendResponse(debugInfo);
    }
    return true;
});
