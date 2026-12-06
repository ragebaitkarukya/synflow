import { defineConfig } from 'wxt';

export default defineConfig({
  modules: ['@wxt-dev/module-react'],
  manifest: {
    name: 'SynFlow',
    description: 'Calms the page when your focus slips: reading ruler, bionic text, read aloud, soft tints and focus bursts. Runs on your device.',
    permissions: ['storage', 'tabs', 'contextMenus'],
    host_permissions: ['<all_urls>'],
    action: { default_title: 'SynFlow' },
    commands: {
      'toggle-focus': { suggested_key: { default: 'Alt+Shift+F' }, description: 'Turn Focus Mode on or off' },
      'read-aloud': { suggested_key: { default: 'Alt+Shift+R' }, description: 'Read the page aloud from where you are' },
    },
  },
});
