import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './data/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        sable: '#f5f1ea',
        ivoire: '#faf8f4',
        encre: '#111111',
        bronze: '#8c6b3f'
      }
    }
  },
  plugins: []
};

export default config;
