# AI Ad Creative Generator - Design Guidelines

## Design Approach: Clean Utility Design System
**Rationale**: As a creative productivity tool, the interface should be efficient, unobtrusive, and let the generated creatives take center stage. Drawing inspiration from professional creative tools like Figma, Canva, and Linear's clean interfaces.

## Core Design Elements

### A. Color Palette

**Light Mode:**
- Background: 0 0% 98% (near white)
- Surface: 0 0% 100% (pure white)
- Primary: 262 83% 58% (vibrant purple - creative/AI theme)
- Text Primary: 220 13% 13% (near black)
- Text Secondary: 220 9% 46% (medium gray)
- Border: 220 13% 91% (light gray)
- Success: 142 71% 45% (green for completed states)

**Dark Mode:**
- Background: 222 47% 11% (deep navy)
- Surface: 217 33% 17% (elevated navy)
- Primary: 262 83% 65% (lighter purple for dark bg)
- Text Primary: 210 40% 98% (near white)
- Text Secondary: 215 20% 65% (light gray)
- Border: 217 33% 24% (subtle border)
- Success: 142 71% 55% (lighter green)

### B. Typography
- **Primary Font**: Inter (Google Fonts) - clean, modern, highly legible
- **Headings**: 
  - H1: 2.5rem/2.75rem, font-semibold (page title)
  - H2: 1.5rem/2rem, font-semibold (section headers)
  - H3: 1.125rem/1.5rem, font-medium (component labels)
- **Body**: 0.875rem/1.25rem, font-normal
- **Captions**: 0.75rem/1rem, font-normal (helper text)

### C. Layout System
**Spacing Primitives**: Use Tailwind units of **4, 6, 8, 12, 16** for consistent rhythm
- Component padding: p-6 or p-8
- Section gaps: gap-8 or gap-12
- Container margins: mx-auto with max-w-7xl
- Card spacing: space-y-6

### D. Component Library

**Upload Interface:**
- Large drag-and-drop zones (min-h-48) with dashed borders (border-2 border-dashed)
- Icon placeholders (upload icon, 48px size)
- Clear labeling: "Model Image" and "Product Image"
- File type/size indicators below each zone
- Hover state: subtle background lift (bg-opacity change)
- Uploaded preview: 200px thumbnail with remove button overlay

**Prompt Input:**
- Textarea with min-h-32 for multi-line prompts
- Character counter (0/500)
- Placeholder text: "Describe your ad creative vision... (e.g., 'Lifestyle shot with urban background, vibrant colors')"
- Rounded corners (rounded-lg)

**Generate Button:**
- Large, prominent CTA (px-8 py-4, text-lg)
- Primary purple background
- Loading state with spinner + "Generating..." text
- Disabled state when images not uploaded
- Positioned prominently below all inputs

**Results Gallery:**
- Grid layout: grid-cols-1 md:grid-cols-2 lg:grid-cols-3
- Each creative in a card with subtle shadow
- Download button overlay on hover (blurred background)
- Aspect ratio maintained at 1:1 (1080x1080)
- Loading skeletons during generation

**Navigation/Header:**
- Top bar with logo/title on left
- Minimal, clean design (py-4)
- Sticky position for accessibility

### E. Page Layout Structure

**Single-Page Workflow:**
1. **Header Section** (py-6): Logo + title "AI Ad Creative Generator"
2. **Upload Section** (py-12): Two-column grid for model/product uploads
3. **Prompt Section** (py-8): Full-width textarea with helper text
4. **Action Section** (py-6): Centered generate button
5. **Results Section** (py-16): Gallery grid appearing after generation

### F. Interaction Patterns
- Smooth transitions: transition-all duration-200
- Focus states: ring-2 ring-primary ring-offset-2
- Hover elevations: subtle transform scale-105 on cards
- Error states: Red border (border-red-500) with error text below
- Success feedback: Green checkmark icons for uploaded files

### G. Responsive Behavior
- Mobile (< 768px): Single column stacked layout, full-width uploads
- Tablet (768px - 1024px): 2-column grid for uploads and results
- Desktop (> 1024px): Optimized 3-column results grid

### H. Images & Visual Elements
**No Hero Image** - This is a utility app focused on immediate functionality.

**Icons Needed:**
- Upload cloud icon (upload zones)
- Image preview icons (model/product indicators)
- Download icon (result cards)
- Remove/close icon (uploaded file removal)
- Loading spinner (generation state)
Use **Heroicons** via CDN for all icons

**Visual Accents:**
- Subtle gradient overlay on upload zones (from primary/5 to transparent)
- Soft shadows on cards (shadow-lg)
- Minimal decorative elements - function over form

### I. States & Feedback
- **Empty State**: Upload zones with clear instructions
- **Loading State**: Skeleton loaders for result cards, button spinner
- **Error State**: Red borders + error message text below fields
- **Success State**: Generated creatives displayed with download options
- **File Validation**: Real-time size/type validation with helpful messaging