export type NavItem = {
  label: string
  to: string
  icon: string
}

// Only pages that already exist are listed here.
// More links are added as we build each page.
export const appNavItems: NavItem[] = [
  { label: 'Dashboard', to: '/dashboard', icon: '🏠' },
  { label: 'Map', to: '/map', icon: '🗺️' },
  { label: 'Games', to: '/games', icon: '🎮' },
]
