import type { Project } from '../types';

export const projects: Project[] = [
  {
    id: 'windfall-trading',
    title: 'voice trading agent',
    description: 'ai-powered voice-first crypto trading platform',
    longDescription: 'developed 17,400+ loc typescript trading backend with redis caching. built voice-first trading agent for natural language crypto trades, abstracting blockchain complexities for web2 users.',
    technologies: ['typescript', 'redis', 'websocket', 'ai/ml'],
    featured: true,
    category: 'ai',
    year: '2025',
    metrics: {
      'lines of code': '17,400+',
      'api reduction': '90%',
      'processing time': '<3 seconds'
    }
  },
  {
    id: 'eddy-finance',
    title: 'eddy finance',
    description: 'uniswap v2 defi pools - $3m tvl',
    longDescription: 'designed uniswap v2 liquidity pools architecture for zetachain. implemented merkle trees in solidity for low-gas claiming. led development of raize club prediction market on starknet.',
    technologies: ['solidity', 'web3', 'cairo', 'defi'],
    featured: true,
    category: 'blockchain',
    year: '2024',
    metrics: {
      'total value locked': '$3m',
      'gas optimization': '40%',
      'smart contracts': '12'
    }
  },
  {
    id: 'peakflo',
    title: 'peakflo optimization',
    description: '40% performance improvement',
    longDescription: 'optimized landing page performance by 40%. upgraded client-specific features using next.js. migrated blog from wordpress to astro for better seo and performance.',
    technologies: ['next.js', 'firebase', 'performance', 'seo'],
    featured: true,
    category: 'web',
    year: '2023',
    metrics: {
      'performance gain': '40%',
      'load time reduction': '2.3s',
      'seo score': '95+'
    }
  }
];