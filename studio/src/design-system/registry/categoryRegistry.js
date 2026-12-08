export const categoryRegistry = [
  {
    id: 'foundations',
    label: 'Foundations',
    description: 'Core visual and structural building blocks.',
    order: 1,
    defaultOpen: true,
  },
  {
    id: 'components',
    label: 'Components',
    description: 'Reusable interface components.',
    order: 2,
    defaultOpen: true,
  },
  {
    id: 'layouts',
    label: 'Layouts',
    description: 'Structural layout patterns and grids.',
    order: 3,
    defaultOpen: true,
  },
  {
    id: 'navigation',
    label: 'Navigation',
    description: 'Patterns for moving through the interface.',
    order: 4,
    defaultOpen: true,
  },
]

export const categoryMap = Object.fromEntries(categoryRegistry.map((category) => [category.id, category]))
