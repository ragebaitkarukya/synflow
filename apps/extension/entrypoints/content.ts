
import { defineContentScript } from 'wxt/sandbox';
import './content.css';
import { createReadingRuler, createScreenTint, createBionicText } from './interventions';

export default defineContentScript({
  matches: ['<all_urls>'],
  cssInjectionMode: 'ui',

  async main(ctx) {
    const { createShadowRootUi } = await import('wxt/client');
    const { createRoot } = await import('react-dom/client');
    const React = await import('react');

    const ruler = createReadingRuler();
    const tint = createScreenTint();
    const bionic = createBionicText();

    // Listen for fatigue triggers from background worker
    chrome.runtime.onMessage.addListener((message) => {
      if (message.type === 'TRIGGER_FOCUS_MODE') {
        console.log('[SynFlow CSS] Automatically enabling interventions');
        ruler.enable();
        tint.enable();
        bionic.enable();
      }
      if (message.type === 'DISABLE_FOCUS_MODE') {
        ruler.disable();
        tint.disable();
        bionic.disable();
      }
    });

    // Detect erratic scrolling on local tab, report to background wrapper
    let scrollTimeout: NodeJS.Timeout;
    window.addEventListener('scroll', () => {
      clearTimeout(scrollTimeout);
      scrollTimeout = setTimeout(() => {
        chrome.runtime.sendMessage({ type: 'SCROLL_EVENT' });
      }, 50);
    });

    const ui = await createShadowRootUi(ctx, {
      name: 'synflow-focus-overlay',
      position: 'inline',
      anchor: 'body',
      append: 'last',
      onMount: (container) => {
        const root = createRoot(container);
        root.render(
          React.createElement(
            'div',
            { className: 'fixed top-0 right-0 z-[2147483647] p-4 pointer-events-none' },
            React.createElement(
              'div',
              { className: 'bg-white text-black p-4 rounded-xl shadow-lg pointer-events-auto border border-gray-200' },
              React.createElement('h1', { className: 'font-bold text-lg' }, 'SynFlow Focus Mode'),
              React.createElement('p', { className: 'text-sm text-gray-600' }, 'Monitoring active...')
            )
          )
        );
        return root;
      },
      onRemove: (root) => {
        root?.unmount();
        ruler.disable();
        tint.disable();
        bionic.disable();
      },
    });

    ui.mount();
  },
});
