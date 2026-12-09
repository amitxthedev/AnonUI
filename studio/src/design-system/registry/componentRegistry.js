import {
  Type,
  Square,
  BadgeCheck,
  CreditCard,
  Shapes,
  TextCursorInput,
  PanelLeft,
  PanelTop,
  ChevronRight,
  ToggleLeft,
  ChevronDownSquare,
  ChevronsDownUp,
  LayoutGrid,
  FlaskConical,
} from 'lucide-react'

import TypographyPage from '../../pages/Typography.jsx'
import ButtonsPage from '../../pages/Buttons.jsx'
import BadgesPage from '../../pages/Badges.jsx'
import IconsPage from '../../pages/Icons.jsx'
import CardsPage from '../../pages/Cards.jsx'
import InputsPage from '../../pages/Inputs.jsx'
import NavigationPage from '../../pages/Navigation.jsx'
import TabsPage from '../../pages/Tabs.jsx'
import BreadcrumbsPage from '../../pages/Breadcrumbs.jsx'
import ControlsPage from '../../pages/Controls.jsx'
import DropdownPage from '../../pages/Dropdown.jsx'
import AccordionPage from '../../pages/Accordion.jsx'
import GridsPage from '../../pages/Grids.jsx'
import ComponentTestLabPage from '../../pages/ComponentTestLab.jsx'

import buttonSource from '../../library/buttons/Button.jsx?raw'
import frameCardSource from '../../library/cards/FrameCard.jsx?raw'
import architecturalGridSource from '../../library/layouts/ArchitecturalGrid.jsx?raw'
import badgeSource from '../../library/badges/Badge.jsx?raw'
import inputSource from '../../library/inputs/Input.jsx?raw'
import accordionSource from '../../library/accordion/Accordion.jsx?raw'
import controlsSource from '../../library/controls/Controls.jsx?raw'
import dropdownSource from '../../library/dropdown/Dropdown.jsx?raw'
import tabsSource from '../../library/tabs/Tabs.jsx?raw'
import breadcrumbsSource from '../../library/navigation/Breadcrumbs.jsx?raw'
import cardSource from '../../library/cards/Card.jsx?raw'
import noteCardSource from '../../library/cards/NoteCard.jsx?raw'
import featureCardSource from '../../library/cards/FeatureCard.jsx?raw'
import actionCardSource from '../../library/cards/ActionCard.jsx?raw'
import statCardSource from '../../library/cards/StatCard.jsx?raw'
import mediaCardSource from '../../library/cards/MediaCard.jsx?raw'
import sideNavSource from '../../library/navigation/SideNav.jsx?raw'
import topNavSource from '../../library/navigation/TopNav.jsx?raw'

/**
 * Single source of truth for AnonUI component/design-system entries.
 *
 * Status: draft | experimental | approved | deprecated
 * Visibility: public | hidden
 */
export const componentRegistry = [
  {
    name: 'Typography',
    slug: 'typography',
    category: 'foundations',
    description: 'Type roles, hierarchy, and text styles.',
    icon: Type,
    page: TypographyPage,
    status: 'approved',
    visibility: 'public',
    order: 1,
    keywords: ['type', 'font', 'heading', 'text', 'scale'],
    docs: { path: '/design-system/typography' },
    docsPath: '/components/typography',
    install: { installable: false, package: null, registryId: null, dependencies: [] },
    preview: { featured: false },
    sourceFiles: [],
  },
  {
    name: 'Icons',
    slug: 'icons',
    category: 'foundations',
    description: 'SVG icon set and usage rules.',
    icon: Shapes,
    page: IconsPage,
    status: 'approved',
    visibility: 'public',
    order: 2,
    keywords: ['svg', 'icon', 'symbols'],
    docs: { path: '/design-system/icons' },
    docsPath: '/components/icons',
    install: { installable: false, package: null, registryId: null, dependencies: [] },
    preview: { featured: false },
    sourceFiles: [],
  },
  {
    name: 'Grids',
    slug: 'grids',
    category: 'foundations',
    description: 'Layout grids and structural patterns.',
    icon: LayoutGrid,
    page: GridsPage,
    status: 'approved',
    visibility: 'public',
    order: 3,
    keywords: ['layout', 'grid', 'columns', 'structure'],
    docs: { path: '/design-system/grids' },
    docsPath: '/components/grids',
    install: { installable: false, package: null, registryId: null, dependencies: [] },
    preview: { featured: false },
    sourceFiles: [],
  },

  {
    name: 'Buttons',
    slug: 'buttons',
    category: 'components',
    description: 'Actions and links.',
    icon: Square,
    page: ButtonsPage,
    status: 'approved',
    visibility: 'public',
    order: 1,
    keywords: ['button', 'action', 'cta', 'click'],
    docs: { path: '/design-system/buttons', usage: "import { Button, IconButton } from './library/buttons/Button.jsx'\n\n<Button variant=\"primary\">Save</Button>\n<IconButton aria-label=\"Add\"><PlusIcon /></IconButton>", props: [
      {name:'variant',type:"'primary'|'secondary'|'soft'|'ghost'|'dark'",default:"'primary'",description:'Visual style.'},
      {name:'size',type:"'sm'|'md'|'lg'",default:"'md'",description:'Button size.'},
      {name:'disabled',type:'boolean',default:'false',description:'Disables interaction.'},
      {name:'type',type:'string',default:"'button'",description:'Native button type.'},
    ], notes:['Use clear action labels.','Icon-only buttons need aria-label.','Focus/keyboard behavior is native.'] },
    docsPath: '/components/buttons',
    install: { installable: false, package: null, registryId: 'button', dependencies: ['motion'] },
    dependencies: ['motion'],
    preview: { featured: true, featuredOrder: 3, previewKey: 'buttons' },
    sourceFiles: [
      { name: 'Button.jsx', path: 'studio/src/library/buttons/Button.jsx', content: buttonSource },
    ],
  },
  {
    name: 'Badges',
    slug: 'badges',
    category: 'components',
    description: 'Small labels.',
    icon: BadgeCheck,
    page: BadgesPage,
    status: 'approved',
    visibility: 'public',
    order: 2,
    keywords: ['badge', 'label', 'status', 'tag'],
    docs: { path: '/design-system/badges', usage: "import Badge from './library/badges/Badge.jsx'\n\n<Badge variant=\"success\">Active</Badge>", props: [
      {name:'variant',type:"'default'|'success'|'warning'|'danger'|'info'|'outline'|'solid'|'muted'",default:"'default'",description:'Visual style.'},
      {name:'dot',type:"boolean|'success'|...",default:'-',description:'Optional status dot.'},
      {name:'className',type:'string',default:"''",description:'Optional style extension.'},
    ], notes:['Keep labels short.','Do not rely on color alone for meaning.'] },
    docsPath: '/components/badges',
    install: { installable: false, package: null, registryId: 'badge', dependencies: [] },
    dependencies: [],
    preview: { featured: true, featuredOrder: 4, previewKey: 'badges' },
    sourceFiles: [
      { name: 'Badge.jsx', path: 'studio/src/library/badges/Badge.jsx', content: badgeSource },
    ],
  },
  {
    name: 'Cards',
    slug: 'cards',
    category: 'components',
    description: 'Content blocks.',
    icon: CreditCard,
    page: CardsPage,
    status: 'approved',
    visibility: 'public',
    order: 3,
    keywords: ['card', 'container', 'surface'],
    docs: {
      path: '/design-system/cards',
      usage: "import NoteCard from './library/cards/NoteCard.jsx'\n\n<NoteCard title=\"Project notes\" description=\"Keep decisions small.\" tag=\"Draft\" />",
      props: [
        { name: 'title', type: 'string', default: '-', description: 'Card heading.' },
        { name: 'description', type: 'string', default: '-', description: 'Supporting text.' },
        { name: 'icon / image', type: 'component|string', default: '-', description: 'Visual anchor (depends on card type).' },
        { name: 'meta / tag / items', type: 'varies', default: '-', description: 'Small supporting details; keep content short.' },
        { name: 'className', type: 'string', default: "''", description: 'Optional layout/style extension.' },
      ],
      notes: ['Use one clear action area.', 'Long text wraps; avoid very long unbroken strings.', 'ActionCard uses motion for hover/tap feedback.'],
    },
    docsPath: '/components/cards',
    install: { installable: false, package: null, registryId: 'card', dependencies: ['motion', 'lucide-react'] },
    dependencies: ['motion', 'lucide-react'],
    preview: { featured: true, featuredOrder: 1, previewKey: 'cards' },
    sourceFiles: [
      { name: 'Card.jsx', path: 'studio/src/library/cards/Card.jsx', content: cardSource },
      { name: 'NoteCard.jsx', path: 'studio/src/library/cards/NoteCard.jsx', content: noteCardSource },
      { name: 'FeatureCard.jsx', path: 'studio/src/library/cards/FeatureCard.jsx', content: featureCardSource },
      { name: 'ActionCard.jsx', path: 'studio/src/library/cards/ActionCard.jsx', content: actionCardSource },
      { name: 'StatCard.jsx', path: 'studio/src/library/cards/StatCard.jsx', content: statCardSource },
      { name: 'MediaCard.jsx', path: 'studio/src/library/cards/MediaCard.jsx', content: mediaCardSource },
    ],
  },
  {
    name: 'Inputs',
    slug: 'inputs',
    category: 'components',
    description: 'Fields and forms.',
    icon: TextCursorInput,
    page: InputsPage,
    status: 'approved',
    visibility: 'public',
    order: 4,
    keywords: ['input', 'field', 'form', 'text'],
    docs: {
      path: '/design-system/inputs',
      usage: "import { Field, Input } from './library/inputs/Input.jsx'\n\n<Field label=\"Email\" htmlFor=\"email\" hint=\"We’ll never share your email.\">\n  <Input id=\"email\" type=\"email\" placeholder=\"name@company.com\" />\n</Field>",
      props: [
        { name: 'label', type: 'string', default: '-', description: 'Visible field label (Field).' },
        { name: 'hint', type: 'string', default: '-', description: 'Helper text (Field).' },
        { name: 'error', type: 'string', default: '-', description: 'Error message; sets invalid styles/aria (Field/Input).' },
        { name: 'id / htmlFor', type: 'string', default: '-', description: 'Connect label and control for accessibility.' },
        { name: 'disabled / placeholder / type', type: 'native', default: '-', description: 'Standard input attributes passed through.' },
      ],
      notes: ['Always provide a label.', 'Use hint/error text for clarity, not color alone.', 'Native keyboard/focus behavior is preserved.'],
    },
    docsPath: '/components/inputs',
    install: { installable: false, package: null, registryId: 'input', dependencies: [] },
    dependencies: [],
    preview: { featured: true, featuredOrder: 2, previewKey: 'inputs' },
    sourceFiles: [
      { name: 'Input.jsx', path: 'studio/src/library/inputs/Input.jsx', content: inputSource },
    ],
  },
  {
    name: 'Controls',
    slug: 'controls',
    category: 'components',
    description: 'Toggles and checks.',
    icon: ToggleLeft,
    page: ControlsPage,
    status: 'approved',
    visibility: 'public',
    order: 5,
    keywords: ['toggle', 'switch', 'checkbox', 'control'],
    docs: { path: '/design-system/controls', usage: "import { Checkbox, Radio, Switch } from './library/controls/Controls.jsx'\n\n<Checkbox label=\"Email updates\" checked={on} onChange={...} />", props: [
      {name:'label',type:'string',default:'-',description:'Visible label.'},
      {name:'description',type:'string',default:'-',description:'Optional helper text.'},
      {name:'checked / defaultChecked',type:'boolean',default:'-',description:'Controlled/uncontrolled state.'},
      {name:'disabled',type:'boolean',default:'false',description:'Disables interaction.'},
      {name:'name/value',type:'string',default:'-',description:'Radio grouping/value.'},
    ], notes:['Labels are clickable.','Keyboard/focus uses native inputs.','Use Switch for immediate settings.'] },
    docsPath: '/components/controls',
    install: { installable: false, package: null, registryId: 'control', dependencies: [] },
    dependencies: [],
    preview: { featured: true, featuredOrder: 6, previewKey: 'controls' },
    sourceFiles: [
      { name: 'Controls.jsx', path: 'studio/src/library/controls/Controls.jsx', content: controlsSource },
    ],
  },
  {
    name: 'Dropdown',
    slug: 'dropdown',
    category: 'components',
    description: 'Simple menus.',
    icon: ChevronDownSquare,
    page: DropdownPage,
    status: 'approved',
    visibility: 'public',
    order: 6,
    keywords: ['dropdown', 'menu', 'select', 'popover'],
    docs: { path: '/design-system/dropdown', usage: "import { DropdownMenu, DropdownItem } from './library/dropdown/Dropdown.jsx'\n\n<DropdownMenu trigger=\"Options\">{({close}) => <DropdownItem label=\"Edit\" onClick={close} />}</DropdownMenu>", props: [
      {name:'trigger',type:'string|function',default:'-',description:'Button label or render function.'},
      {name:'align',type:"'left'|'right'",default:"'left'",description:'Menu alignment.'},
      {name:'width',type:'string',default:"'w-[220px]'",description:'Menu width class.'},
      {name:'label',type:'string',default:'-',description:'Dropdown item label.'},
      {name:'danger',type:'boolean',default:'false',description:'Destructive item style.'},
    ], notes:['Closes on outside click and Escape.','Menu items are keyboard-focusable buttons.'] },
    docsPath: '/components/dropdown',
    install: { installable: false, package: null, registryId: 'dropdown', dependencies: ['motion', 'lucide-react'] },
    dependencies: ['motion', 'lucide-react'],
    preview: { featured: false },
    sourceFiles: [
      { name: 'Dropdown.jsx', path: 'studio/src/library/dropdown/Dropdown.jsx', content: dropdownSource },
    ],
  },
  {
    name: 'Accordion',
    slug: 'accordion',
    category: 'components',
    description: 'Show and hide.',
    icon: ChevronsDownUp,
    page: AccordionPage,
    status: 'approved',
    visibility: 'public',
    order: 7,
    keywords: ['accordion', 'collapse', 'expand', 'disclosure'],
    docs: { path: '/design-system/accordion', usage: "import Accordion from './library/accordion/Accordion.jsx'\n\n<Accordion items={[{id:'a',question:'Question',answer:'Answer'}]} defaultOpenId=\"a\" />", props: [
      {name:'items',type:'array',default:'[]',description:'Items with id/question/answer.'},
      {name:'defaultOpenId',type:'string',default:"''",description:'Initially open item.'},
      {name:'allowMultiple',type:'boolean',default:'false',description:'Allow multiple open panels.'},
    ], notes:['Uses button + aria-expanded/controls.','Content wraps for long answers.'] },
    docsPath: '/components/accordion',
    install: { installable: false, package: null, registryId: 'accordion', dependencies: ['motion', 'lucide-react'] },
    dependencies: ['motion', 'lucide-react'],
    preview: { featured: false },
    sourceFiles: [
      { name: 'Accordion.jsx', path: 'studio/src/library/accordion/Accordion.jsx', content: accordionSource },
    ],
  },

  {
    name: 'Navigation',
    slug: 'navigation',
    category: 'navigation',
    description: 'Menus and sidebars.',
    icon: PanelLeft,
    page: NavigationPage,
    status: 'approved',
    visibility: 'public',
    order: 1,
    keywords: ['navigation', 'menu', 'sidebar', 'nav', 'topnav', 'sidenav'],
    docs: {
      path: '/design-system/navigation',
      usage: "import TopNav from './library/navigation/TopNav.jsx'\nimport SideNav from './library/navigation/SideNav.jsx'\n\n<TopNav brand={{ name: 'AnonUI', href: '/' }} links={[{ label: 'Docs', href: '/docs' }]} />",
      props: [
        { name: 'brand', type: 'object', default: '{name:"AnonUI"}', description: 'Brand name/icon/href/to (TopNav/SideNav).' },
        { name: 'links / groups', type: 'array', default: '[]', description: 'Navigation items. Groups contain items for SideNav.' },
        { name: 'active / onSelect', type: 'string|fn', default: '-', description: 'Current active item and selection callback (SideNav).' },
        { name: 'search', type: 'object', default: '-', description: 'Optional search config: placeholder, getResults, onSelect (TopNav).' },
        { name: 'renderLink', type: 'component', default: '<a>', description: 'Optional link renderer for React Router/custom routing (TopNav).' },
      ],
      notes: ['Pass real labels; long labels truncate in SideNav.', 'TopNav collapses to a mobile menu on narrow widths.', 'Keyboard: links/buttons are native focusable; Escape closes the mobile menu.'],
    },
    docsPath: '/components/navigation',
    install: { installable: false, package: null, registryId: 'navigation', dependencies: ['motion', 'lucide-react'] },
    dependencies: ['motion', 'lucide-react'],
    preview: { featured: false },
    sourceFiles: [
      { name: 'TopNav.jsx', path: 'studio/src/library/navigation/TopNav.jsx', content: topNavSource },
      { name: 'SideNav.jsx', path: 'studio/src/library/navigation/SideNav.jsx', content: sideNavSource },
    ],
  },
  {
    name: 'Tabs',
    slug: 'tabs',
    category: 'navigation',
    description: 'Switch views.',
    icon: PanelTop,
    page: TabsPage,
    status: 'approved',
    visibility: 'public',
    order: 2,
    keywords: ['tabs', 'switch', 'views'],
    docs: { path: '/design-system/tabs', usage: "import { Tabs } from './library/tabs/Tabs.jsx'\n\n<Tabs tabs={[{id:'one',label:'One',content:<div>...</div>}]} />", props: [
      {name:'tabs',type:'array',default:'[]',description:'Tabs with id/label/content/icon.'},
      {name:'defaultTab',type:'string',default:'first tab',description:'Initially active tab id.'},
      {name:'variant',type:"'underline'|'soft'",default:"'underline'",description:'Visual style.'},
    ], notes:['Tab buttons are keyboard-focusable.','Keep labels short and clear.'] },
    docsPath: '/components/tabs',
    install: { installable: false, package: null, registryId: 'tabs', dependencies: ['motion'] },
    dependencies: ['motion'],
    preview: { featured: true, featuredOrder: 5, previewKey: 'tabs' },
    sourceFiles: [
      { name: 'Tabs.jsx', path: 'studio/src/library/tabs/Tabs.jsx', content: tabsSource },
    ],
  },
  {
    name: 'Breadcrumbs',
    slug: 'breadcrumbs',
    category: 'navigation',
    description: 'Page paths.',
    icon: ChevronRight,
    page: BreadcrumbsPage,
    status: 'approved',
    visibility: 'public',
    order: 3,
    keywords: ['breadcrumb', 'path', 'trail'],
    docs: { path: '/design-system/breadcrumbs', usage: "import { Breadcrumbs } from './library/navigation/Breadcrumbs.jsx'\n\n<Breadcrumbs items={[{label:'Home',href:'/'},{label:'Library'}]} />", props: [
      {name:'items',type:'array',default:'[]',description:'Breadcrumb items with label/href/icon.'},
      {name:'separator',type:'node',default:'chevron',description:'Custom separator.'},
    ], notes:['Last item is marked as current page.','Links are native and keyboard-focusable.'] },
    docsPath: '/components/breadcrumbs',
    install: { installable: false, package: null, registryId: 'breadcrumbs', dependencies: ['lucide-react'] },
    dependencies: ['lucide-react'],
    preview: { featured: false },
    sourceFiles: [
      { name: 'Breadcrumbs.jsx', path: 'studio/src/library/navigation/Breadcrumbs.jsx', content: breadcrumbsSource },
    ],
  },

  {
    name: 'Frame Card',
    slug: 'frame-card',
    category: 'components',
    description: 'A nested frame card with a calm editorial layout.',
    icon: CreditCard,
    page: CardsPage,
    status: 'approved',
    visibility: 'public',
    order: 8,
    keywords: ['card', 'frame', 'nested', 'editorial'],
    docs: { path: '/design-system/frame-card', usage: "import FrameCard from './library/cards/FrameCard.jsx'\n\n<FrameCard heading=\"A quieter card\" description=\"...\" actionLabel=\"Read more\" />", props: [
      {name:'eyebrow',type:'string',default:'FRAME / 01',description:'Small top label.'},
      {name:'heading',type:'string',default:'-',description:'Main heading.'},
      {name:'description',type:'string',default:'-',description:'Supporting copy.'},
      {name:'actionLabel',type:'string',default:'Read more',description:'Action text.'},
      {name:'onAction',type:'function',default:'-',description:'Optional action handler.'},
    ], notes:['Designed as a calm editorial card.','Long text wraps.'] },
    docsPath: '/components/frame-card',
    install: { installable: false, package: null, registryId: 'frame-card', dependencies: [] },
    dependencies: [],
    preview: { featured: false },
    sourceFiles: [
      { name: 'FrameCard.jsx', path: 'studio/src/library/cards/FrameCard.jsx', content: frameCardSource },
    ],
  },
  {
    name: 'Architectural Grid',
    slug: 'architectural-grid',
    category: 'layouts',
    description: 'A structural grid with dashed lines and nested frames.',
    icon: LayoutGrid,
    page: GridsPage,
    status: 'approved',
    visibility: 'public',
    order: 1,
    keywords: ['grid', 'layout', 'architecture', 'frames'],
    docs: { path: '/design-system/architectural-grid', usage: "import ArchitecturalGrid from './library/layouts/ArchitecturalGrid.jsx'\n\n<ArchitecturalGrid columns={[...]} />", props: [
      {name:'columns',type:'array',default:'[]',description:'Column/frame layout data.'},
      {name:'showOuterFrame',type:'boolean',default:'true',description:'Shows outer frame corners.'},
    ], notes:['Uses motion for entry animation.','Best used as a visual layout pattern, not dense data UI.'] },
    docsPath: '/components/architectural-grid',
    install: { installable: false, package: null, registryId: 'architectural-grid', dependencies: ['motion'] },
    dependencies: ['motion'],
    preview: { featured: false },
    sourceFiles: [
      { name: 'ArchitecturalGrid.jsx', path: 'studio/src/library/layouts/ArchitecturalGrid.jsx', content: architecturalGridSource },
    ],
  },

  {
    name: 'Test Lab',
    slug: 'test-lab',
    category: 'components',
    description: 'Registry test component (experimental).',
    icon: FlaskConical,
    page: ComponentTestLabPage,
    status: 'experimental',
    visibility: 'public',
    order: 99,
    keywords: ['test', 'lab', 'experimental', 'registry'],
    docs: { path: '/design-system/test-lab' },
    docsPath: '/components/test-lab',
    install: { installable: false, package: null, registryId: null, dependencies: [] },
    dependencies: [],
    preview: { featured: false },
    sourceFiles: [],
  },
]

