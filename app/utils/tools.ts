export interface Tool {
  name: string
  logo: string
  /** A single-colour logo is drawn in black: it needs inverting on a dark page. */
  isMonochrome?: boolean
}

/** Tools and skills of the scrolling band. Their names are the same in every language. */
export const tools: Tool[] = [
  { name: 'Vue.js', logo: '/logos/vue.svg' },
  { name: 'Nuxt.js', logo: '/logos/nuxt.svg' },
  { name: 'React', logo: '/logos/react.svg' },
  { name: 'TypeScript', logo: '/logos/typescript.svg' },
  { name: 'JavaScript', logo: '/logos/javascript.svg' },
  { name: 'HTML', logo: '/logos/html.svg' },
  { name: 'CSS', logo: '/logos/css.svg' },
  { name: 'Tailwind CSS', logo: '/logos/tailwind.svg' },
  { name: 'Node.js', logo: '/logos/node.svg' },
  { name: 'Express', logo: '/logos/express.svg', isMonochrome: true },
  { name: 'REST API', logo: '/logos/rest.svg', isMonochrome: true },
  { name: 'MongoDB', logo: '/logos/mongodb.svg' },
  { name: 'Firebase', logo: '/logos/firebase.svg' },
  { name: 'Docker', logo: '/logos/docker.svg' },
  { name: 'Linux', logo: '/logos/linux.svg' },
  { name: 'Git', logo: '/logos/git.svg' },
  { name: 'GitHub', logo: '/logos/github.svg', isMonochrome: true },
  { name: 'Git Flow', logo: '/logos/git-flow.svg', isMonochrome: true },
  { name: 'Blockchain', logo: '/logos/blockchain.svg', isMonochrome: true },
  { name: 'Solidity', logo: '/logos/solidity.svg', isMonochrome: true },
  { name: 'Hardhat', logo: '/logos/hardhat.svg' },
  { name: 'Smart contracts', logo: '/logos/smart-contracts.svg', isMonochrome: true },
  { name: 'Figma', logo: '/logos/figma.svg' },
  { name: 'UI/UX', logo: '/logos/ui-ux.svg', isMonochrome: true }
]
