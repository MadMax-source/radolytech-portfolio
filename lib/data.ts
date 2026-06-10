import { Mail } from 'lucide-react';
import type { ComponentType, SVGProps } from 'react';
import {
  GithubIcon,
  LinkedinIcon,
  XIcon,
  InstagramIcon,
  TelegramIcon,
} from '@/components/brand-icons';

export type Social = {
  label: string;
  href: string;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
};

export const socials: Social[] = [
  {
    label: 'GitHub',
    href: 'https://github.com/MadMax-source',
    icon: GithubIcon,
  },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/radollytech', icon: LinkedinIcon },
  { label: 'Twitter / X', href: 'https://x.com/RadolyTech', icon: XIcon },
  { label: 'Telegram', href: 'https://t.me/Sunhisong', icon: TelegramIcon },
  { label: 'Email', href: 'mailto:radoolytech212@gmail.com', icon: Mail },
];

export type Project = {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  image: string;
  images: string[];
  tags: string[];
  href: string;
  demoUrl?: string;
  sourceUrl?: string;
  features: string[];
  challenges: string[];
  results: string[];
};

export const featuredProjects: Project[] = [
  {
    id: 'nebula-analytics',
    title: 'Nebula Analytics',
    description:
      'A real-time analytics dashboard processing millions of events with streaming charts and edge caching.',
    longDescription:
      'Nebula Analytics is a sophisticated real-time analytics platform designed to process and visualize millions of data events. Built with modern streaming technologies, it provides instant insights with sub-100ms latency through edge-optimized caching strategies.',
    image: '/projects/nebula-dashboard.png',
    images: [
      '/projects/nebula-dashboard.png',
      '/projects/nebula-charts.png',
      '/projects/nebula-live.png',
    ],
    tags: ['Next.js', 'TypeScript', 'Postgres', 'Redis'],
    href: '/projects/nebula-analytics',
    demoUrl: 'https://demo.nebula-analytics.com',
    sourceUrl: 'https://github.com/radolytech/nebula-analytics',
    features: [
      'Real-time data streaming with WebSockets',
      'Sub-100ms event processing latency',
      'Custom chart and visualization builder',
      'Multi-dimensional data aggregation',
      'Edge-cached queries for instant results',
      'Team collaboration with workspace management',
    ],
    challenges: [
      'Handling millions of concurrent events without latency degradation',
      'Implementing efficient caching strategies across edge servers',
      'Designing intuitive visualization for complex datasets',
    ],
    results: [
      '50% faster data retrieval compared to competitors',
      'Successfully scaled to 10M+ events per second',
      'Enterprise adoption by 200+ companies',
    ],
  },
  {
    id: 'orbit-commerce',
    title: 'Orbit Commerce',
    description:
      'Headless storefront with sub-second navigation, AI search, and a fully custom checkout flow.',
    longDescription:
      'Orbit Commerce is a next-generation headless e-commerce platform that decouples the storefront from the backend infrastructure. It features AI-powered search, personalized product recommendations, and lightning-fast checkout experience.',
    image: '/projects/orbit-commerce.png',
    images: [
      '/projects/orbit-commerce.png',
      '/projects/orbit-checkout.png',
      '/projects/orbit-products.png',
    ],
    tags: ['React', 'GraphQL', 'Stripe', 'Tailwind'],
    href: '/projects/orbit-commerce',
    demoUrl: 'https://demo.orbit-commerce.com',
    sourceUrl: 'https://github.com/radolytech/orbit-commerce',
    features: [
      'AI-powered semantic search with natural language understanding',
      'Personalized product recommendations using machine learning',
      'One-click checkout powered by Stripe',
      'Real-time inventory management',
      'Multi-currency and multi-language support',
      'Advanced customer segmentation and targeting',
    ],
    challenges: [
      'Integrating AI search with large product catalogs',
      'Optimizing checkout for conversion while maintaining security',
      'Handling global payments and currency conversions',
    ],
    results: [
      '35% increase in conversion rates',
      'Reduced checkout abandonment by 40%',
      'Average order value increased by 25%',
    ],
  },
  {
    id: 'synapse-ai',
    title: 'Synapse AI',
    description:
      'An AI assistant platform with streaming responses, tool calling, and a multi-tenant workspace.',
    longDescription:
      'Synapse AI is a comprehensive platform for building and deploying AI-powered applications. It provides a unified interface for multiple AI models, real-time streaming responses, and powerful tool integration capabilities.',
    image: '/projects/synapse-ai.png',
    images: [
      '/projects/synapse-ai.png',
      '/projects/synapse-chat.png',
      '/projects/synapse-tools.png',
    ],
    tags: ['AI SDK', 'Next.js', 'Drizzle', 'Vercel'],
    href: '/projects/synapse-ai',
    demoUrl: 'https://synapse-ai.app',
    sourceUrl: 'https://github.com/radolytech/synapse-ai',
    features: [
      'Support for multiple AI models and providers',
      'Real-time streaming responses with token-level control',
      'Powerful tool calling and function integration',
      'Multi-tenant workspace with fine-grained permissions',
      'Advanced prompt management and versioning',
      'Comprehensive API for custom integrations',
    ],
    challenges: [
      'Managing latency across different AI providers',
      'Implementing reliable streaming with error recovery',
      'Building a flexible tool system that works across models',
    ],
    results: [
      'Used by 500+ developers and companies',
      '99.99% platform uptime',
      '2M+ API calls processed monthly',
    ],
  },
];

export const allProjects: Project[] = [
  ...featuredProjects,
  {
    id: 'quantum-notes',
    title: 'Quantum Notes',
    description:
      'Collaborative note-taking app with real-time sync, markdown support, and AI-powered organization.',
    longDescription:
      'Quantum Notes is a modern note-taking application with real-time collaboration, full Markdown support, and intelligent organization powered by AI. It allows teams to capture, organize, and share knowledge seamlessly.',
    image: '/projects/quantum-notes.png',
    images: [
      '/projects/quantum-notes.png',
      '/projects/quantum-editor.png',
      '/projects/quantum-collab.png',
    ],
    tags: ['Next.js', 'Firebase', 'Zustand', 'Tailwind'],
    href: '/projects/quantum-notes',
    demoUrl: 'https://quantum-notes.app',
    features: [
      'Real-time collaborative editing with conflict resolution',
      'Full Markdown with live preview',
      'AI-powered automatic organization and tagging',
      'Rich media support with image optimization',
      'Advanced search with full-text indexing',
      'Export to multiple formats (PDF, HTML, Markdown)',
    ],
    challenges: [
      'Implementing efficient real-time sync for large documents',
      'Building AI tagging system that learns user patterns',
      'Optimizing performance for documents with 10K+ notes',
    ],
    results: [
      '100K+ active users',
      'Average session time increased to 45 minutes',
      '95% user retention rate',
    ],
  },
  {
    id: 'velocity-ci-cd',
    title: 'Velocity CI/CD',
    description:
      'Lightning-fast CI/CD pipeline with parallel job execution, advanced caching, and GitHub integration.',
    longDescription:
      'Velocity CI/CD is a high-performance continuous integration and deployment platform optimized for speed and reliability. It features intelligent caching, parallel job execution, and seamless GitHub integration.',
    image: '/projects/velocity-ci.png',
    images: [
      '/projects/velocity-ci.png',
      '/projects/velocity-pipeline.png',
      '/projects/velocity-dashboard.png',
    ],
    tags: ['Node.js', 'Docker', 'GitHub Actions', 'PostgreSQL'],
    href: '/projects/velocity-ci-cd',
    demoUrl: 'https://velocity-ci.dev',
    features: [
      'Distributed job execution across multiple workers',
      'Intelligent caching to reduce build times by 70%',
      'Native GitHub integration with pull request checks',
      'Custom workflow builder with drag-and-drop',
      'Real-time build logs and performance analytics',
      'Automatic rollback capabilities',
    ],
    challenges: [
      'Coordinating distributed job execution reliably',
      'Implementing cache invalidation strategies',
      'Maintaining consistency across concurrent builds',
    ],
    results: [
      'Build time reduced from 20 minutes to 3 minutes average',
      'Supported by 50+ enterprise teams',
      '99.95% pipeline reliability',
    ],
  },
  {
    id: 'prism-design-system',
    title: 'Prism Design System',
    description:
      'A comprehensive design system with 50+ components, interactive documentation, and Figma integration.',
    longDescription:
      'Prism is an enterprise-grade design system featuring 50+ production-ready components, comprehensive documentation, and tight Figma integration for seamless design-to-development workflow.',
    image: '/projects/prism-design.png',
    images: [
      '/projects/prism-design.png',
      '/projects/prism-components.png',
      '/projects/prism-docs.png',
    ],
    tags: ['React', 'Storybook', 'TypeScript', 'Tailwind'],
    href: '/projects/prism-design-system',
    demoUrl: 'https://prism-design.io',
    sourceUrl: 'https://github.com/radolytech/prism',
    features: [
      '50+ pre-built, production-ready components',
      'Comprehensive interactive documentation with Storybook',
      'Two-way Figma sync for components',
      'Accessibility compliance (WCAG 2.1 AA)',
      'Dark mode support across all components',
      'Theming system with CSS variables',
    ],
    challenges: [
      'Maintaining consistency across 50+ components',
      'Keeping Figma and code synchronized',
      'Supporting multiple theme variants',
    ],
    results: [
      '15+ companies adopted Prism for their products',
      '10K+ monthly npm downloads',
      '99% accessibility compliance score',
    ],
  },
  {
    id: 'aurora-monitoring',
    title: 'Aurora Monitoring',
    description:
      'Full-stack monitoring and observability platform with real-time alerts and intelligent anomaly detection.',
    longDescription:
      'Aurora Monitoring is a comprehensive observability platform providing real-time monitoring, intelligent anomaly detection, and proactive alerting. It integrates with popular infrastructure platforms and applications.',
    image: '/projects/aurora-monitoring.png',
    images: [
      '/projects/aurora-monitoring.png',
      '/projects/aurora-alerts.png',
      '/projects/aurora-metrics.png',
    ],
    tags: ['Next.js', 'Python', 'Prometheus', 'WebSocket'],
    href: '/projects/aurora-monitoring',
    demoUrl: 'https://aurora-monitor.io',
    features: [
      'Real-time metrics collection and visualization',
      'AI-powered anomaly detection',
      'Multi-channel alerting (Email, Slack, SMS)',
      'Custom dashboards with 100+ chart types',
      'Historical data retention up to 2 years',
      'Integrations with 50+ platforms',
    ],
    challenges: [
      'Processing high-volume metrics without latency',
      'Implementing accurate anomaly detection algorithms',
      'Scaling storage for multi-year data retention',
    ],
    results: [
      'Monitors 10M+ metrics daily',
      'Average alert response time: 30 seconds',
      '25+ enterprise customers',
    ],
  },
  {
    id: 'echo-api-gateway',
    title: 'Echo API Gateway',
    description:
      'High-performance API gateway with rate limiting, request transformation, and built-in GraphQL support.',
    longDescription:
      'Echo is a cloud-native API gateway built for modern microservices architectures. It provides intelligent routing, rate limiting, request transformation, and native GraphQL support.',
    image: '/projects/echo-api.png',
    images: ['/projects/echo-api.png', '/projects/echo-routes.png', '/projects/echo-analytics.png'],
    tags: ['Go', 'Kubernetes', 'gRPC', 'Redis'],
    href: '/projects/echo-api-gateway',
    demoUrl: 'https://echo-gateway.io',
    features: [
      'Sub-millisecond request routing',
      'Advanced rate limiting with sliding window algorithm',
      'Request/response transformation with custom plugins',
      'Native GraphQL query optimization',
      'End-to-end request tracing',
      'Automatic service discovery',
    ],
    challenges: [
      'Achieving sub-millisecond latency at scale',
      'Handling 1M+ requests per second',
      'Supporting complex transformation rules efficiently',
    ],
    results: ['Handles 1.5M requests per second', 'P99 latency: 2ms', 'Used by 30+ companies'],
  },
  {
    id: 'luna-mobile-app',
    title: 'Luna Mobile App',
    description:
      'Native iOS and Android app with offline-first architecture and seamless cross-platform synchronization.',
    longDescription:
      'Luna is a native mobile application for iOS and Android featuring offline-first architecture, real-time data synchronization, and a beautiful user interface built with modern mobile development practices.',
    image: '/projects/luna-mobile.png',
    images: ['/projects/luna-mobile.png', '/projects/luna-ios.png', '/projects/luna-android.png'],
    tags: ['React Native', 'TypeScript', 'SQLite', 'Redux'],
    href: '/projects/luna-mobile-app',
    features: [
      'Offline-first architecture with SQLite',
      'Real-time sync with cloud backend',
      'Native iOS and Android performance',
      'Biometric authentication support',
      'Push notifications with deep linking',
      'App size optimized under 50MB',
    ],
    challenges: [
      'Maintaining native performance across platforms',
      'Implementing reliable offline sync',
      'Managing large SQLite databases efficiently',
    ],
    results: [
      '500K+ app downloads',
      '4.8+ star rating on both platforms',
      '50% daily active users',
    ],
  },
];

export type SkillGroup = {
  title: string;
  skills: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    title: 'Web Development',
    skills: [
      'HTML',
      'CSS',
      'JavaScript',
      'TypeScript',
      'React',
      'Next.js',
      'Tailwind CSS',
      'Framer Motion',
    ],
  },

  {
    title: 'Backend Development',
    skills: [
      'Node.js',
      'Express.js',
      'Python',
      'Flask',
      'MongoDB',
      'PostgreSQL',
      'REST API',
      'JWT Authentication',
    ],
  },

  {
    title: 'Web3 Development',
    skills: [
      'Solana',
      'Web3.js',
      'Metaplex',
      'Jupiter API',
      'Raydium',
      'Smart Contracts',
      'Token Launches',
      'DeFi Development',
    ],
  },

  {
    title: 'Mobile Development',
    skills: [
      'React Native',
      'Expo',
      'Android Development',
      'Mobile UI Design',
      'API Integration',
      'Push Notifications',
    ],
  },

  {
    title: 'Design & Branding',
    skills: [
      'Figma',
      'Adobe Photoshop',
      'Canva',
      'Graphic Design',
      'UI Design',
      'UX Design',
      'Brand Identity',
      'Social Media Design',
    ],
  },

  {
    title: 'Marketing & Growth',
    skills: [
      'Web3 Marketing',
      'Community Growth',
      'Telegram Marketing',
      'Social Media Strategy',
      'Content Creation',
      'Project Promotion',
    ],
  },
];

export const techStack: string[] = [
  'Next.js',
  'React',
  'TypeScript',
  'JavaScript',
  'Node.js',
  'Express.js',
  'Python',
  'Flask',
  'MongoDB',
  'PostgreSQL',
  'Tailwind CSS',
  'Framer Motion',
  'React Native',
  'Expo',
  'Solana',
  'Web3.js',
  'Metaplex',
  'Jupiter API',
  'Raydium',
  'Telegram Bot API',
  'Docker',
  'AWS',
  'Vercel',
  'Figma',
];

export function getProjectById(id: string): Project | undefined {
  return allProjects.find((project) => project.id === id);
}
