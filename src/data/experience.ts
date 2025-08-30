import type { Experience } from '../types';

export const experiences: Experience[] = [
  {
    id: 'windfall',
    company: 'windfall research',
    role: 'fullstack engineer intern',
    period: '2025 - present',
    year: '2025',
    description: [
      'developed 17,400+ loc typescript trading backend with redis caching',
      'built voice-first trading agent for natural language crypto trades',
      'abstracted blockchain complexities for web2 users'
    ],
    technologies: ['typescript', 'redis', 'websocket', 'ai/ml']
  },
  {
    id: 'eddy',
    company: 'eddy finance',
    role: 'fullstack engineer intern',
    period: '2023 - 2024',
    year: '2024',
    description: [
      'designed uniswap v2 liquidity pools architecture for zetachain',
      'implemented merkle trees in solidity for low-gas claiming',
      'led development of raize club prediction market on starknet'
    ],
    technologies: ['solidity', 'web3', 'cairo', 'defi']
  },
  {
    id: 'peakflo',
    company: 'peakflo (yc w22)',
    role: 'sde intern',
    period: '2023',
    year: '2023',
    description: [
      'optimized landing page performance by 40%',
      'upgraded client-specific features using next.js',
      'migrated blog from wordpress to astro'
    ],
    technologies: ['next.js', 'firebase', 'performance', 'seo']
  }
];