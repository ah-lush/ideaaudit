# IdeaAudit - Claude Context

## Project
AI-powered startup idea validator platform. Validates startup ideas, provides market analysis, competitive insights, tech stack recommendations, and generates 15+ page PDF reports.

**Business Model**: Freemium (Free: 3 validations/month, Pro: $29/month unlimited)

---

## Tech Stack
- **Framework**: TanStack Start (file-based routing)
- **UI**: shadcn/ui (new-york style)
- **API**: tRPC
- **Data Fetching**: TanStack Query
- **Database**: Drizzle ORM + PostgreSQL (Aiven DB)
- **Styling**: Tailwind CSS v4
- **Animations**: Framer Motion
- **Validation**: Zod + react-hook-form

---

## Folder Structure (Follow This)

```
src/
├── components/
│   ├── ui/                    # shadcn components (DON'T modify)
│   ├── layout/                # Layout: Header, Footer, MobileNav
│   ├── landing/               # Landing page sections
│   ├── pricing/               # Pricing page components
│   ├── auth/                  # Auth: SignUpForm, LoginForm, AuthLayout
│   └── shared/                # Reusable: Section, PageTransition
├── lib/
│   ├── utils.ts               # cn() helper, utilities
│   └── constants.ts           # App constants (features, pricing, FAQs)
├── hooks/                     # Custom React hooks
├── routes/                    # TanStack file-based routing
├── services/                  # Business logic (AI, PDF, email, etc.)
├── validators/                # Zod schemas
├── config/                    # Config files (pricing, AI, limits)
└── styles.css                 # Global styles, CSS variables
```

---

## Theme: Growth Green

**Primary**: `oklch(0.55 0.17 145)` - Vibrant green
**Secondary**: `oklch(0.95 0.02 145)` - Light sage
**Accent**: `oklch(0.92 0.04 145)` - Light mint
**Background**: `oklch(0.99 0.005 145)` - Very light green tint

### Color Usage Rules
- **Primary actions**: `bg-primary text-primary-foreground hover:bg-primary/90`
- **Secondary actions**: `bg-secondary text-secondary-foreground hover:bg-secondary/80`
- **Muted text**: `text-muted-foreground`
- **Borders**: `border-border`
- **NO hardcoded hex codes** - always use CSS variables

---

## Design Rules

### No Inline Styles
- All styles in Tailwind classes
- Use CSS variables for colors
- Create reusable components for repeated patterns

### Spacing
- Section padding: `py-20 md:py-32`
- Grid gaps: `gap-8` or `gap-12`
- Card padding: `p-6` or `p-8`
- Container: `container mx-auto px-4`

### Typography
- **H1**: `text-4xl md:text-5xl lg:text-6xl font-bold`
- **H2**: `text-3xl md:text-4xl font-bold`
- **H3**: `text-2xl font-bold`
- **Body**: `text-base`
- **Muted**: `text-muted-foreground`

### Components
- **Buttons**: Use `<Button />` from shadcn
- **Forms**: react-hook-form + Zod + shadcn Form components
- **Cards**: `<Card><CardContent><CardHeader>...`
- **Modals**: `<Dialog>` or `<Sheet>`
- **Accordions**: `<Accordion>` from shadcn

### Animations (Framer Motion)

#### For Tables (Use Reusable Constants)
**ALWAYS use `TABLE_ANIMATION_VARIANTS` from `@/lib/constants` for table components:**

```tsx
import { motion } from 'framer-motion'
import { TABLE_ANIMATION_VARIANTS } from '@/lib/constants'

<motion.div
  variants={TABLE_ANIMATION_VARIANTS.container}
  initial="hidden"
  animate="visible"
>
  <motion.div variants={TABLE_ANIMATION_VARIANTS.item}>
    <h1>Table Title</h1>
  </motion.div>
  <motion.div variants={TABLE_ANIMATION_VARIANTS.item}>
    <DataTable />
  </motion.div>
</motion.div>
```

**Available Variants:**
- `TABLE_ANIMATION_VARIANTS.container` - Standard container with stagger
- `TABLE_ANIMATION_VARIANTS.item` - Standard item (fade + slide up)
- `TABLE_ANIMATION_VARIANTS.containerSlow` - Slower stagger for complex tables
- `TABLE_ANIMATION_VARIANTS.itemSlow` - Slower, more dramatic entrance

#### For Other Components
```tsx
import { motion, type Variants } from 'framer-motion'

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: [0.25, 0.1, 0.25, 1] },
  },
}

<motion.div
  variants={itemVariants}
  initial="hidden"
  whileInView="visible"
  viewport={{ once: true, margin: '-100px' }}
>
  {...content}
</motion.div>
```

### Responsive
- Mobile-first approach
- Breakpoints: `md:` (768px), `lg:` (1024px)
- Grids: `grid-cols-1 md:grid-cols-2 lg:grid-cols-3`
- Test on mobile, tablet, desktop

---

## Tailwind v4 Notes

**Gradients**: Use `bg-linear-to-*` instead of `bg-gradient-to-*`
- `bg-linear-to-b` (not `bg-gradient-to-b`)
- `bg-linear-to-r` (not `bg-gradient-to-r`)
- `bg-linear-to-br` (not `bg-gradient-to-br`)

**No Arbitrary Values**: Use Tailwind's spacing scale instead of custom pixels
- `min-w-50` (not `min-w-[200px]`)
- `w-64` (not `w-[256px]`)
- `h-screen` (not `h-[100vh]`)
- Use spacing scale: 4 = 1rem, 8 = 2rem, etc.

---

## Constants Pattern

All content goes in `src/lib/constants.ts`:
- `FEATURES` - Array of features with icons
- `PRICING_TIERS` - Free/Pro plans
- `FAQS` - Q&A pairs
- `TARGET_AUDIENCES` - Who it's for
- `NAV_LINKS` - Header nav
- `FOOTER_LINKS` - Footer links
- `TABLE_ANIMATION_VARIANTS` - Reusable table animation configs (see below)

---

## Form Pattern

```tsx
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'

const schema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
})

const form = useForm({
  resolver: zodResolver(schema),
  defaultValues: { email: '', password: '' },
})

<FormField
  control={form.control}
  name="email"
  render={(props) => (
    <FormItem>
      <FormLabel>Email</FormLabel>
      <FormControl>
        <Input {...props.field} />
      </FormControl>
      <FormMessage />
    </FormItem>
  )}
/>
```

---

## Routes (File-Based)

```
routes/
├── __root.tsx              # Root layout (Header/Footer)
├── index.tsx               # Landing page (/)
├── pricing.tsx             # Pricing page
├── auth/
│   ├── signup.tsx          # Sign up
│   └── login.tsx           # Login
└── api/
    └── trpc.$.tsx          # tRPC endpoint
```

---

## Important Notes

- **No inline styles** - use Tailwind classes
- **No hardcoded colors** - use CSS variables
- **Type-safe** - always use TypeScript types
- **Mobile-first** - design for mobile, enhance for desktop
- **Accessibility** - ARIA labels, keyboard nav, color contrast
- **Performance** - Lazy load routes, optimize images
