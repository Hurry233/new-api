# Sidebar Integration Guide

## ✅ Setup Complete

The new sidebar component has been successfully integrated into this project with full support for:

- ✅ **shadcn/ui** compatible structure (`/components/ui`)
- ✅ **Tailwind CSS** with neutral/gray colors and dark mode
- ✅ **TypeScript** compatible (JavaScript implementation ready for TypeScript migration)
- ✅ **framer-motion** animations installed and configured
- ✅ **React Router** navigation (adapted from Next.js)

## 📁 What Was Added

### New Files Created

1. **`/src/components/ui/sidebar.jsx`** - Main sidebar component with:

   - Desktop sidebar with hover expand/collapse
   - Mobile sidebar with full-screen overlay
   - Animated transitions
   - Dark mode support

2. **`/src/components/ui/sidebar-demo.jsx`** - Complete demo implementation showing:

   - Navigation links
   - Logo with responsive states
   - User profile section
   - Dashboard content placeholder

3. **`/src/lib/utils.js`** - Utility functions:

   - `cn()` - Tailwind class name merger using `clsx`

4. **`/src/components/ui/README.md`** - Full documentation for the UI components

### Modified Files

1. **`tailwind.config.js`**

   - Added import for Tailwind's default colors
   - Added `gray` and `neutral` color palettes
   - Enabled `darkMode: 'class'`
   - Added `transparent` and `current` color utilities

2. **`package.json`**
   - Added `framer-motion` dependency (v12.23.24)
   - Added `antd` dependency (v5.23.0) - required peer dependency for `@lobehub/icons`

## 🚀 Quick Start

### View the Demo

Add this route to your `src/App.jsx`:

```jsx
import { SidebarDemo } from '@/components/ui/sidebar-demo';

// Inside your <Routes> component:
<Route path='/sidebar-demo' element={<SidebarDemo />} />;
```

Then navigate to `http://localhost:5173/sidebar-demo` (or your dev server URL).

### Basic Usage

```jsx
import { Sidebar, SidebarBody, SidebarLink } from '@/components/ui/sidebar';
import { Home, Settings, LogOut } from 'lucide-react';
import { useState } from 'react';

function MyLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const links = [
    {
      label: 'Dashboard',
      href: '/console',
      icon: <Home className='h-5 w-5' />,
    },
    {
      label: 'Settings',
      href: '/console/setting',
      icon: <Settings className='h-5 w-5' />,
    },
  ];

  return (
    <div className='flex h-screen'>
      <Sidebar open={sidebarOpen} setOpen={setSidebarOpen}>
        <SidebarBody>
          <div className='flex flex-col gap-2'>
            {links.map((link, idx) => (
              <SidebarLink key={idx} link={link} />
            ))}
          </div>
        </SidebarBody>
      </Sidebar>

      {/* Your main content */}
      <div className='flex-1'>{/* Page content goes here */}</div>
    </div>
  );
}
```

## 🎨 Customization

### Colors

The sidebar uses Tailwind's `neutral` and `gray` color scales:

- Light mode: `bg-neutral-100`, `text-neutral-700`
- Dark mode: `bg-neutral-800`, `text-neutral-200`

To customize colors, edit the classes in `src/components/ui/sidebar.jsx`.

### Animation

Animations are controlled by framer-motion. To disable animations:

```jsx
<Sidebar open={open} setOpen={setOpen} animate={false}>
```

### Responsive Behavior

- **Desktop (`md:` and up)**: Sidebar collapses to 60px, expands to 300px on hover
- **Mobile (below `md:`)**: Hamburger menu with full-screen overlay

To change the breakpoint, update the `md:` classes in the component.

## 🔧 Advanced Configuration

### Using with Existing Layout Components

If you already have layout components, you can integrate the sidebar by:

1. Import the sidebar components
2. Wrap your existing layout structure
3. Pass navigation links as props
4. Handle open/close state with your existing state management

### TypeScript Migration

To convert to TypeScript:

1. Rename files:

   - `sidebar.jsx` → `sidebar.tsx`
   - `sidebar-demo.jsx` → `sidebar-demo.tsx`
   - `utils.js` → `utils.ts`

2. Add type definitions:

```typescript
// types.ts
export interface SidebarLink {
  label: string;
  href: string;
  icon: React.ReactNode;
}

export interface SidebarProps {
  children: React.ReactNode;
  open?: boolean;
  setOpen?: React.Dispatch<React.SetStateAction<boolean>>;
  animate?: boolean;
}
```

3. Update function signatures:

```typescript
export const SidebarLink = ({
  link,
  className,
  ...props
}: {
  link: SidebarLink;
  className?: string;
}) => {
  // ...
};
```

### Dark Mode Implementation

The sidebar supports dark mode out of the box. To enable dark mode in your app:

```jsx
// Add dark class to root element
document.documentElement.classList.add('dark');

// Or use a state-based approach
const [darkMode, setDarkMode] = useState(false);

useEffect(() => {
  if (darkMode) {
    document.documentElement.classList.add('dark');
  } else {
    document.documentElement.classList.remove('dark');
  }
}, [darkMode]);
```

## 📦 Dependencies

All required dependencies have been installed:

- ✅ `framer-motion@^12.23.24` - Animations
- ✅ `lucide-react@^0.511.0` - Icons (already installed)
- ✅ `clsx@^2.1.1` - Class name utilities (already installed)
- ✅ `react-router-dom@^6.3.0` - Navigation (already installed)

## 🔍 Project Structure Explanation

### Why `/components/ui`?

The `/components/ui` folder is a standard convention because:

1. **Industry Standard**: Widely adopted by shadcn/ui and modern React projects
2. **Clear Separation**: UI components are presentational, separate from business logic
3. **Easy to Find**: Developers know exactly where to look for reusable UI components
4. **Scalability**: Easy to add more components as the project grows
5. **Compatibility**: Works seamlessly with shadcn/ui CLI if you want to add more components

### Why `/lib`?

The `/lib` folder contains utility functions and helpers that are used across the application:

- `utils.js` - Generic utilities like the `cn()` function
- Can be expanded with more utilities as needed (e.g., formatting, validation, etc.)

## 🎯 Next Steps

### Recommended Actions

1. **Test the Demo**: Navigate to `/sidebar-demo` to see the sidebar in action
2. **Integrate into Layout**: Replace your existing sidebar/navigation with this new component
3. **Customize Links**: Update the links in your implementation to match your routes
4. **Style Adjustments**: Modify colors and styling to match your brand
5. **Add More Components**: Consider adding other shadcn/ui components to `/components/ui`

### Suggested Improvements

1. **Add More UI Components**:

   ```bash
   # If using shadcn CLI (configure it to use src/components/ui)
   npx shadcn-ui@latest add button
   npx shadcn-ui@latest add dropdown-menu
   npx shadcn-ui@latest add dialog
   ```

2. **TypeScript Migration**: Convert to `.tsx` for better type safety

3. **State Management**: Integrate with your existing state management (Redux, Zustand, Context, etc.)

4. **User Profile Integration**: Connect the bottom user section to real user data

5. **Active Link Highlighting**: Add active state to indicate current route

6. **Permissions**: Add role-based rendering for admin/user-specific links

## 📚 Additional Resources

- [shadcn/ui Documentation](https://ui.shadcn.com)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Framer Motion Documentation](https://www.framer.com/motion/)
- [Lucide Icons](https://lucide.dev)
- [React Router Documentation](https://reactrouter.com)

## 🐛 Troubleshooting

### Sidebar Not Animating

- Check that `framer-motion` is installed: `npm list framer-motion`
- Verify animations are not disabled: `<Sidebar animate={true}>`

### Colors Not Showing

- Ensure Tailwind is processing the new files
- Check that `tailwind.config.js` includes `'./src/**/*.{js,jsx,ts,tsx}'`
- Restart the dev server: `npm run dev`

### Import Errors

- Verify path aliases are configured in `jsconfig.json`
- Check that `@/` maps to `src/`
- Restart your IDE/editor to pick up config changes

### Mobile Menu Not Working

- Check viewport meta tag in `index.html`
- Verify responsive classes are being applied (`md:` prefix)
- Test on actual mobile device or browser dev tools

## ✨ Features

- ✅ Hover to expand (desktop)
- ✅ Smooth animations
- ✅ Mobile-responsive with hamburger menu
- ✅ Dark mode support
- ✅ Customizable icons (Lucide React)
- ✅ React Router integration
- ✅ Accessible navigation
- ✅ Tailwind CSS styling
- ✅ Production-ready

---

**Need Help?** Check the README in `/src/components/ui/README.md` for more detailed component documentation.
