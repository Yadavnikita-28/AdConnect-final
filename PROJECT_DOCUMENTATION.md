# AdConnect - Professional Landing Page

A modern, professional landing page for AdConnect built with React, TypeScript, Vite, and Material-UI (MUI).

## 🎨 Tech Stack

- **React 19** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool
- **Material-UI (MUI) v7** - Component library
- **React Router** - Navigation
- **Emotion** - CSS-in-JS (MUI dependency)

## 📁 Project Structure

```
src/
├── components/
│   └── home/
│       ├── CallToActionCard.tsx      # CTA cards (List/Advertise)
│       ├── FeaturedAdCard.tsx        # Featured ad space cards
│       ├── MemberLoginCard.tsx       # Login form card
│       └── SearchBar.tsx             # Main search component
├── pages/
│   ├── Home.tsx                      # Landing page
│   └── Home.css                      # Minimal page styles
├── theme/
│   └── theme.ts                      # MUI theme configuration
├── assets/
│   └── images/                       # Image assets
├── main.tsx                          # App entry with ThemeProvider
└── App.tsx                           # Main app component
```

## 🎯 Component Architecture

### 1. **SearchBar** (`components/home/SearchBar.tsx`)
- Material-UI TextField and Select components
- Integrated icons (LocationOn, Search)
- Responsive grid layout
- Clean white background with proper borders

**Props:**
```typescript
{
  onSearch?: (values: SearchFormValues) => void
}
```

### 2. **CallToActionCard** (`components/home/CallToActionCard.tsx`)
- MUI Card with gradient backgrounds
- Two variants: `primary` (orange) and `secondary` (blue)
- Hover effects and shadows

**Props:**
```typescript
{
  title: string
  subtitle: string
  buttonText: string
  variant: 'primary' | 'secondary'
  onClick?: () => void
}
```

### 3. **MemberLoginCard** (`components/home/MemberLoginCard.tsx`)
- Complete login form with MUI components
- Username/password fields with proper labels
- Remember me checkbox
- Social login buttons (Facebook, Google)
- Link to registration page

**Props:**
```typescript
{
  onLogin?: () => void
}
```

### 4. **FeaturedAdCard** (`components/home/FeaturedAdCard.tsx`)
- MUI Card with CardMedia
- Hover animation (lift effect)
- Gradient overlay on title

**Props:**
```typescript
{
  title: string
  imageSrc: string
  imageAlt: string
  onClick?: () => void
}
```

## 🎨 Theme Configuration

The MUI theme (`src/theme/theme.ts`) provides:

- **Dark mode** with custom background colors
- **Primary color**: Blue (#0056b3)
- **Secondary color**: Orange (#ff9900)
- **Custom accent colors** for gradients
- **Typography** with system font stack
- **Component overrides** for Button, TextField, Card

## 🚀 Running the Project

### Development
```bash
npm run dev
```

### Build
```bash
npm run build
```

### Preview Production Build
```bash
npm run preview
```

## 📝 Naming Conventions

### Components
- Use PascalCase for component names
- Descriptive, domain-specific names
- Examples: `SearchBar`, `CallToActionCard`, `MemberLoginCard`

### Props
- Use descriptive prop names
- Boolean props: `isLoading`, `hasError`
- Callback props: `onSearch`, `onClick`, `onSubmit`

### CSS Classes (when needed)
- Use camelCase for class names
- Examples: `landingPage`, `heroSection`, `heroOverlay`

## 🎯 Key Features

1. **Material-UI Integration**
   - Professional, consistent UI components
   - Built-in accessibility features
   - Responsive design out of the box

2. **Type Safety**
   - Full TypeScript coverage
   - Proper prop type definitions
   - Type-safe theme configuration

3. **Performance**
   - Lazy loading images
   - Optimized MUI imports
   - Vite for fast builds

4. **Maintainability**
   - Clear component separation
   - Minimal custom CSS
   - Theme-based styling

## 🔧 Customization

### Changing Colors
Edit `src/theme/theme.ts`:
```typescript
palette: {
  primary: { main: '#yourColor' },
  secondary: { main: '#yourColor' },
}
```

### Adding New Components
1. Create component in appropriate folder
2. Use MUI components where possible
3. Export with proper TypeScript types
4. Import into parent components

### Modifying Layout
The Home page uses MUI Grid for responsive layout:
- Grid container with spacing
- Grid items with breakpoints (xs, sm, md, lg)
- Container with maxWidth for content width

## 📱 Responsive Design

The layout adapts to different screen sizes:
- **Desktop (md+)**: 2-column CTA layout, 4-column featured grid
- **Tablet (sm)**: 2-column featured grid
- **Mobile (xs)**: Single column layout

## 🎨 Design System

### Spacing
MUI uses 8px base unit:
- `spacing={1}` = 8px
- `spacing={2}` = 16px
- `spacing={3}` = 24px

### Typography
- `variant="h1"` - Main headings
- `variant="h2"` - Section titles
- `variant="h3"` - Card titles
- `variant="body1"` - Regular text
- `variant="body2"` - Secondary text

## 🚧 Future Enhancements

- [ ] Add form validation with React Hook Form
- [ ] Implement actual search functionality
- [ ] Add loading states
- [ ] Implement error handling
- [ ] Add unit tests
- [ ] Add E2E tests with Playwright
- [ ] Add animation library (Framer Motion)
- [ ] Implement dark/light theme toggle

## 📄 License

This project is private and proprietary.
