import { defineBackground } from 'wxt/sandbox';
import { tracker } from '@synflow/core'; // Assumes alias/workspace resolution is setup

export default defineBackground(() => {
  console.log('Synflow Background Service Worker started.', { id: chrome.runtime.id });

  // Listen for tab changes globally across the browser
  chrome.tabs.onActivated.addListener(async (activeInfo) => {
    // Calculate new fatigue score based on tab velocity
    const newScore = tracker.onTabSwitch();
    console.log(`[SynFlow] Tab changed to ${activeInfo.tabId}. New Fatigue Score: ${newScore}`);

    // Future: If score crosses threshold, send message to active tab to trigger interventions
    if (newScore > 50) {
      console.log('[SynFlow] Fatigue threshold breached! Triggering interventions.');
      // chrome.tabs.sendMessage(activeInfo.tabId, { type: 'TRIGGER_FOCUS_MODE' });
    }
  });

  // Listen for focus updates coming from content scripts (e.g. erratic scrolling)
  chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
    if (message.type === 'SCROLL_EVENT') {
      const newScore = tracker.onScroll();
      sendResponse({ score: newScore });

      if (newScore > 50) {
        // Tell the specific tab that reported the erratic scrolling to turn on focus mode
        chrome.tabs.sendMessage(sender.tab!.id!, { type: 'TRIGGER_FOCUS_MODE' });
      }
    }
  });
});
