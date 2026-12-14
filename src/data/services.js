import { Palette, Globe, AppWindow, Smartphone, Wrench, Cloud } from 'lucide-react'

export const services = [
  {
    id: 'infographics-multimedia',
    title: 'Infographics & Multimedia',
    description: 'Eye-catching infographics, motion graphics and visual content that make your message stick.',
    longDescription:
      'Complex ideas land better when people can see them. We turn your data, stories and brand into clear visuals that work across social media, presentations, print and video.',
    includes: [
      'Infographics and data visualisation',
      'Social media graphics and campaigns',
      'Logo and brand identity kits',
      'Motion graphics and explainer videos',
    ],
    icon: Palette,
  },
  {
    id: 'website-building',
    title: 'Website Building',
    description: 'Fast, responsive, SEO-ready websites that represent your brand properly.',
    longDescription:
      'Your website is often the first impression. We build fast, mobile-friendly sites that look sharp, load quickly and are easy for search engines and people to find.',
    includes: [
      'Custom, responsive design',
      'SEO-ready structure and meta tags',
      'Blog and content management',
      'Contact forms and analytics setup',
    ],
    icon: Globe,
  },
  {
    id: 'web-apps',
    title: 'Web Apps',
    description: 'Custom web applications built on the MERN stack, from dashboards to full platforms.',
    longDescription:
      'When a template will not do, we build tailor-made web applications on the MERN stack: secure, scalable and shaped around how your business actually works.',
    includes: [
      'Dashboards and admin panels',
      'User accounts, roles and authentication',
      'REST APIs and database design',
      'Payments and third-party integrations',
    ],
    icon: AppWindow,
  },
  {
    id: 'mobile-apps',
    title: 'Mobile Apps',
    description: "Smooth, user-friendly mobile apps that put your product in your customers' hands.",
    longDescription:
      'We design and build mobile apps that feel natural to use, from the first prototype through to publishing on the app stores.',
    includes: [
      'Cross-platform apps for Android and iOS',
      'UI and UX design',
      'Push notifications and offline support',
      'App store submission and updates',
    ],
    icon: Smartphone,
  },
  {
    id: 'website-maintenance',
    title: 'Website Maintenance',
    description: 'Updates, fixes, backups and monitoring so your site stays secure and running.',
    longDescription:
      'Launching is only the beginning. We keep your site secure, fast and up to date, so you never have to worry about it breaking at the wrong moment.',
    includes: [
      'Security updates and monitoring',
      'Regular backups and recovery',
      'Content changes and bug fixes',
      'Performance checks and reporting',
    ],
    icon: Wrench,
  },
  {
    id: 'cloud-deployment',
    title: 'Cloud Deployment',
    description: 'Reliable, scalable hosting and deployment pipelines for your apps and sites.',
    longDescription:
      'We take your app from a laptop to the cloud with reliable hosting, automated deployments and the monitoring you need to run it confidently.',
    includes: [
      'Hosting setup and domain configuration',
      'CI/CD pipelines for automatic deploys',
      'Database hosting and backups',
      'SSL, environment and uptime management',
    ],
    icon: Cloud,
  },
]