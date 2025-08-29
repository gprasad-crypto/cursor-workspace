# SLDS Rules Integration Guide

## Quick Reference for Development

This guide helps you effectively use the SLDS rules in your development workflow with Cursor and other IDEs.

## 🚀 Getting Started

### 1. Core Principles First
Always start by reviewing `core-principles.md` for foundational SLDS guidelines:
- UX principles and accessibility requirements
- Visual design standards using SLDS utility classes
- Form design patterns and validation
- Testing requirements

### 2. Component-Specific Rules
When building UI components, reference the appropriate files:
- **Forms**: `components/input.md`, `components/select.md`, `components/checkbox.md`
- **Navigation**: `components/tabs.md`, `components/breadcrumb.md`
- **Feedback**: `components/toast.md`, `components/modal.md`
- **Data Display**: `components/table.md`, `components/card.md`
- **Actions**: `components/button.md`, `components/button-group.md`

### 3. Pattern-Based Development
For complex features, check `patterns/` directory:
- Data management patterns
- User experience flows
- Navigation patterns
- Layout strategies

## 🔧 IDE Integration

### Cursor Integration
1. **Reference in prompts**: "Following SLDS rules in `slds-rules/`, create a..."
2. **Context loading**: Include relevant rule files in your context when asking for help
3. **Component validation**: Ask Cursor to validate your components against SLDS rules

### Example Prompts
```
"Using the SLDS rules in slds-rules/components/button.md, create a primary button component"

"Following the form patterns in slds-rules/patterns/form-design.md, build a user registration form"

"Validate this component against SLDS accessibility requirements from slds-rules/core-principles.md"
```

## 📁 Directory Structure

```
slds-rules/
├── core-principles.md          # Essential SLDS guidelines
├── index.md                   # Overview and quick reference
├── README.md                  # Original documentation
├── components/                # Individual component rules
│   ├── button.md
│   ├── input.md
│   ├── table.md
│   └── ...
├── patterns/                  # Design pattern rules
│   ├── form-design.md
│   ├── data-display.md
│   └── ...
└── categories/               # Pre-organized rule groups
    ├── form-controls.md
    ├── navigation.md
    └── ...
```

## 🎯 Best Practices

### Before Starting Development
1. Review relevant component rules
2. Check pattern guidelines for your use case
3. Validate accessibility requirements
4. Plan your styling hook usage

### During Development
1. Reference utility classes from rules
2. Follow spacing guidelines (base-8 grid)
3. Use semantic styling hooks
4. Implement progressive disclosure

### After Development
1. Test against accessibility standards
2. Validate component patterns
3. Review visual consistency
4. Test with assistive technologies

## 🔍 Quick Command Reference

### Find Specific Rules
```bash
# Search for button-related rules
grep -r "button" slds-rules/

# Find accessibility guidelines
grep -r "accessibility\|a11y\|WCAG" slds-rules/

# Look for specific components
find slds-rules/ -name "*input*" -o -name "*form*"
```

### Validate Your Code
When working on components, always cross-reference with:
1. Core principles for foundational requirements
2. Specific component rules for implementation details
3. Pattern guidelines for overall user experience

## 💡 Tips for Effective Usage

1. **Start broad, then narrow**: Begin with core principles, then dive into specific components
2. **Use categories for grouping**: The `categories/` folder groups related rules together
3. **Reference multiple sources**: Combine component rules with pattern guidelines
4. **Keep accessibility central**: Every rule emphasizes WCAG 2.1 compliance
5. **Test iteratively**: Use rules to validate at each development stage

---

*This guide is designed to maximize the value of SLDS rules in your generative IDE workflow.*