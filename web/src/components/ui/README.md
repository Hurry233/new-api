# UI Components

This directory contains reusable UI components following the shadcn/ui pattern structure.

## Overview

The `/components/ui` folder is a standard convention in modern React projects, particularly those using:

- **shadcn/ui** component patterns
- **Tailwind CSS** for styling
- **TypeScript/JavaScript** for type safety

## Why `/components/ui`?

Having a dedicated `/components/ui` folder is important for several reasons:

1. **Separation of Concerns**: UI components are presentational and reusable, separate from business logic components
2. **Maintainability**: Easier to locate and maintain generic UI components
3. **Consistency**: Follows industry-standard project structure conventions
4. **shadcn/ui Compatibility**: Many modern component libraries expect this structure
5. **Scalability**: Makes it easier to add new UI components as the project grows

## Project Setup

This project is configured with:

### ✅ Tailwind CSS

- Configured in `tailwind.config.js`
- Includes neutral and gray color palettes for the sidebar
- Dark mode support with `darkMode: 'class'`

> **Need to re-install Tailwind from scratch?**
>
> 1. `npm install -D tailwindcss postcss autoprefixer`
> 2. `npx tailwindcss init -p`
> 3. Update `tailwind.config.js` content paths to `./index.html` and `./src/**/*.{js,jsx,ts,tsx}`
> 4. Import `tailwindcss/tailwind.css` in `src/index.jsx`

### ✅ Path Aliases

- Configured in `jsconfig.json`
- `@/` maps to `src/`
- Example: `import { Sidebar } from '@/components/ui/sidebar'`

### ✅ Required Dependencies

- `framer-motion` - For animations
- `lucide-react` - For icons
- `clsx` - For className utilities
- `react-router-dom` - For navigation
- `antd` - Required peer dependency for `@lobehub/icons`

### ⚙️ Setting up `shadcn/ui`

Even though this project uses Vite (not Next.js), you can still use the [shadcn/ui CLI](https://ui.shadcn.com) by pointing it to the `/components/ui` folder:

1. Install the CLI: `npx shadcn-ui@latest init`
2. When prompted for the components path, answer: `src/components/ui`
3. When prompted for the styles path, answer: `src/index.css`
4. Use `npx shadcn-ui@latest add button` (or any component) to scaffold new UI parts
5. Imported components will be ready under `@/components/ui`

### ⚠️ TypeScript Support (Optional)

This project currently uses JavaScript (JSX). To enable TypeScript:

1. Install typings: `npm install --save-dev typescript @types/react @types/react-dom`
2. Rename files from `.jsx` to `.tsx`
3. Create `tsconfig.json` (e.g., `npx tsc --init --jsx react-jsx`)
4. Update Vite config if necessary (`optimizeDeps.entries` etc.)
5. Gradually add interfaces/prop types for components

## Available Components

### Sidebar Component

Located in `sidebar.jsx`, this is a modern, animated sidebar component with:

- **Desktop Behavior**: Expands on hover, collapses when mouse leaves
- **Mobile Behavior**: Toggle menu with full-screen overlay
- **Animation**: Smooth transitions powered by framer-motion
- **Dark Mode**: Full dark mode support
- **Customization**: Flexible styling with Tailwind classes

#### Usage Example

```jsx
import { Sidebar, SidebarBody, SidebarLink } from '@/components/ui/sidebar';
import { Home, Settings } from 'lucide-react';
import { useState } from 'react';

function MyApp() {
  const [open, setOpen] = useState(false);

  const links = [
    {
      label: 'Dashboard',
      href: '/dashboard',
      icon: <Home className='h-5 w-5' />,
    },
    {
      label: 'Settings',
      href: '/settings',
      icon: <Settings className='h-5 w-5' />,
    },
  ];

  return (
    <Sidebar open={open} setOpen={setOpen}>
      <SidebarBody>
        <div className='flex flex-col gap-2'>
          {links.map((link, idx) => (
            <SidebarLink key={idx} link={link} />
          ))}
        </div>
      </SidebarBody>
    </Sidebar>
  );
}
```

#### Demo Component

A complete working example is available in `sidebar-demo.jsx` showing:

- Logo with expand/collapse states
- Multiple navigation links
- User profile section
- Dashboard content area

To see it in action, add a route to `App.jsx`:

```jsx
import { SidebarDemo } from '@/components/ui/sidebar-demo';

// In your routes
<Route path='/sidebar-demo' element={<SidebarDemo />} />;
```

## Utility Functions

### `cn()` - Tailwind Class Merger

Located in `@/lib/utils.js`, this utility function combines class names using `clsx`:

```jsx
import { cn } from '@/lib/utils';

// Usage
<div className={cn('base-class', isActive && 'active-class', className)} />;
```

## Customization

### Colors

The sidebar uses Tailwind's neutral and gray color scales. To customize:

1. Edit `tailwind.config.js`
2. Modify the color definitions in the theme
3. Update component classes in `sidebar.jsx`

### Animations

Animation behavior is controlled by framer-motion. To adjust:

- Modify transition duration in `sidebar.jsx`
- Change animation properties in motion components
- Disable animations by passing `animate={false}` to `<Sidebar>`

### Responsive Breakpoints

- Desktop sidebar: Visible on `md:` breakpoint (≥768px)
- Mobile menu: Visible below `md:` breakpoint (<768px)

To change breakpoints, update the `md:` classes in the component.

## Integration Checklist

✅ Created `/components/ui` directory structure  
✅ Installed `framer-motion` dependency  
✅ Created `cn()` utility in `/lib/utils.js`  
✅ Updated Tailwind config with neutral/gray colors  
✅ Enabled dark mode in Tailwind config  
✅ Adapted sidebar for React Router (vs Next.js)  
✅ Created demo component with working examples  
✅ Added proper Unsplash image URLs

## Notes

- This is a **Vite + React** project, not Next.js
- Uses **React Router DOM** for navigation, not Next.js routing
- The "use client" directive from the original code was removed (Next.js specific)
- Image component replaced with standard `<img>` tag
- Link component uses `react-router-dom` instead of `next/link`

## Future Enhancements

Consider adding:

- TypeScript type definitions
- More UI components (buttons, inputs, modals, etc.)
- Component variants and themes
- Storybook for component documentation
- Unit tests with React Testing Library
