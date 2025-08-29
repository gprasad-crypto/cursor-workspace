# SLDS Quick Reference

## 🎯 Most Frequently Used Rules

### Core Design Principles
- **Progressive Disclosure**: Don't overwhelm users
- **Base-8 Grid**: All spacing values are multiples/fractions of 8
- **Semantic Styling**: Use `--slds-c-*` hooks instead of hardcoded values
- **Card Containers**: All content must be in card containers
- **WCAG 2.1**: All elements must meet color contrast standards

### Essential Utility Classes
```css
/* Spacing (base-8 grid) */
.slds-m-around_small     /* 8px margin */
.slds-m-around_medium    /* 16px margin */
.slds-p-around_small     /* 8px padding */

/* Layout */
.slds-grid              /* Flexbox grid */
.slds-col               /* Grid column */
.slds-size_1-of-2       /* 50% width */

/* Typography */
.slds-text-heading_large
.slds-text-body_regular
.slds-text-color_weak
```

### Component Checklist
- [ ] Uses SLDS utility classes
- [ ] Follows spacing scale
- [ ] Meets accessibility standards
- [ ] Uses semantic styling hooks
- [ ] Contained in card component
- [ ] Responsive design implemented

### File Quick Access
| Need | File |
|------|------|
| Form controls | `components/input.md`, `components/select.md` |
| Buttons | `components/button.md` |
| Tables | `components/table.md` |
| Navigation | `components/tabs.md`, `components/breadcrumb.md` |
| Modals/Popups | `components/modal.md`, `components/tooltip.md` |
| Layouts | `patterns/layout.md`, `components/accordion.md` |

### Common Patterns
| Pattern | Location |
|---------|----------|
| Form design | `patterns/form-design.md` |
| Data display | `patterns/data-display.md` |
| User feedback | `patterns/user-feedback.md` |
| Navigation flows | `patterns/navigation.md` |

### Accessibility Essentials
- Test with screen readers
- Keyboard navigation support
- Color contrast validation
- Focus management
- Semantic HTML structure
- ARIA labels where needed

---
*For detailed implementation, see individual component and pattern files.*