import type { Preview } from '@storybook/react';
import '../packages/ui/src/styles/globals.css';

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    backgrounds: {
      default: 'parchment',
      values: [
        { name: 'parchment', value: '#f4ecd9' },
        { name: 'ink', value: '#17140f' },
      ],
    },
  },
};

export default preview;
