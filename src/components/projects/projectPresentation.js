import { projectCategories } from '../../data/projectsData'

export const FEATURED_PROJECT_ID = 'gamers-tech-republic'

export const BLUEPRINT_PROJECT_IDS = new Set([
  'database-management',
  'cloud-infrastructure',
])

export const MOBILE_PROJECT_IDS = new Set(['stylish', 'music-app'])

export const categoryLabelMap = Object.fromEntries(
  projectCategories.map((category) => [category.id, category.label])
)

export function getCategoryLabel(categoryId) {
  return categoryLabelMap[categoryId] || categoryId
}

export function isBlueprintProject(project) {
  return BLUEPRINT_PROJECT_IDS.has(project.id)
}

export function isMobileProject(project) {
  return MOBILE_PROJECT_IDS.has(project.id)
}

export function getProjectVariant(project) {
  if (isBlueprintProject(project)) return 'blueprint'
  if (isMobileProject(project)) return 'portrait'
  if (project.id === 'netwealth-india' || project.id === 'aarohan' || project.id === 'student-dashboard') {
    return 'wide'
  }
  return 'compact'
}

// Explicit 12-column editorial ordering for the "All" portfolio view
export const ALL_VIEW_ORDER = [
  'netwealth-india',
  'emergent-os',
  'bayside-sports-redesign',
  'blingxbeyond',
  'gym-website',
  'aarohan',
  'student-dashboard',
  'stylish',
  'music-app',
  'dreamstack',
  'database-management',
  'cloud-infrastructure',
]

export const ALL_VIEW_SPAN_MAP = {
  'netwealth-india': 'lg:col-span-7',
  'emergent-os': 'lg:col-span-5',
  'bayside-sports-redesign': 'lg:col-span-4',
  blingxbeyond: 'lg:col-span-4',
  'gym-website': 'lg:col-span-4',
  aarohan: 'lg:col-span-6',
  'student-dashboard': 'lg:col-span-6',
  stylish: 'lg:col-span-4',
  'music-app': 'lg:col-span-4',
  dreamstack: 'lg:col-span-4',
  'database-management': 'lg:col-span-6',
  'cloud-infrastructure': 'lg:col-span-6',
}

// Subtle restrained backdrop tints so cards avoid looking identical
export const PROJECT_MAT_CLASS = {
  'netwealth-india': 'bg-[#E6E8EC]',
  'gamers-tech-republic': 'bg-[#1D1B24]',
  'emergent-os': 'bg-[#E8E6E1]',
  'bayside-sports-redesign': 'bg-[#E5E9E7]',
  blingxbeyond: 'bg-[#ECE7E2]',
  'gym-website': 'bg-[#E2E2E5]',
  aarohan: 'bg-[#E8E7EC]',
  'student-dashboard': 'bg-[#E5EAEB]',
  stylish: 'bg-[#ECE7E6]',
  'music-app': 'bg-[#E6E4EE]',
  dreamstack: 'bg-[#E4E7EC]',
}
