# WasteSmart App - Code Structure Guide

## 📋 Overview
This document describes the clean, formatted code structure for the WasteSmart mobile waste management application.

## 🗂️ File Information
- **Main File**: `/App_formatted.tsx` (Well-formatted version)
- **Original File**: `/App.tsx` (Working version with bin monitoring)
- **Mobile Viewport**: 390px × 844px

## 🎨 Design System
- **Primary Color**: #1B8A5A (Green)
- **Font Family**: Poppins, sans-serif
- **Input Height**: 52px
- **Button Height**: 54px
- **Border Radius**: 12px (inputs), 14px (buttons), 16px (cards)

## 📊 Bin Capacity Color Coding
The app uses intelligent color-coding for waste bin monitoring:

### Color Thresholds
- **Green** (≤50%): `#1B8A5A` - Bin is in good condition
- **Yellow** (51-94%): `#F59E0B` - Plan pickup soon
- **Red** (≥95%): `#DC2626` - Critical! Empty immediately

### Status Messages
- **0-49%**: "Low - Good"
- **50-74%**: "Moderate"
- **75-94%**: "High - Plan Pickup"
- **95-100%**: "Critical - Empty Soon!"

## 🏗️ Code Structure

### 1. State Management
```javascript
- screen: Controls which screen is displayed
- activeTab: Bottom navigation active tab
- isListening: Voice command listening state
- bins: Array of bin objects with percentage data
```

### 2. Utility Functions
```javascript
- getColorByPercentage(percentage): Returns color scheme object
- getStatusText(percentage): Returns status text based on percentage
```

### 3. Reusable Components
```javascript
- BinCapacityCard: Displays individual bin with progress bar
- AIVoiceAlert: Shows AI-powered notifications
- AIAnnouncementCards: Displays AI feature cards
- VoiceButton: Floating voice assistant button (68×68px)
- BottomNav: Bottom navigation bar
```

### 4. Screens (8 Total)
1. **Splash Screen** - App loading with logo
2. **Login Screen** - User authentication
3. **Signup Screen** - New user registration
4. **Home Screen** - Dashboard with bin preview
5. **Request Pickup Screen** - Create new pickup request
6. **Pickup Status Screen** - Track pickup progress
7. **Bin Monitor Screen** - Full bin capacity monitoring
8. **Voice Commands Screen** - Voice assistant interface
9. **Profile Screen** - User information (Name: Nithish, Location: Chennai)

## 🔧 Key Features

### Bin Monitoring System
- Real-time capacity tracking
- Color-coded progress bars
- Location and capacity information
- Status alerts and recommendations

### Bin Data Structure
```javascript
{
  id: number,
  name: string,
  type: string,
  percentage: number,
  capacity: string,
  location: string
}
```

### Sample Bins
1. General Waste Bin - 45% (Front Gate, 120L) - GREEN
2. Recyclable Waste Bin - 78% (Side Yard, 100L) - YELLOW
3. Organic Waste Bin - 96% (Back Yard, 80L) - RED
4. Hazardous Waste Bin - 30% (Storage, 50L) - GREEN

## 🎯 VS Code Benefits of Formatted Version

### Clean Code Features
✅ Organized with comment sections
✅ Consistent 2-space indentation
✅ Proper line breaks for readability
✅ Each style property on separate line
✅ Descriptive comments for each section
✅ Component grouping for easy navigation

### Section Headers
```
// ========== STATE MANAGEMENT ==========
// ========== UTILITY FUNCTIONS ==========
// ========== EFFECTS ==========
// ========== REUSABLE COMPONENTS ==========
// ========== SCREEN RENDERS ==========
```

## 🚀 How to Use in VS Code

### Option 1: Use Formatted Version
1. Open `/App_formatted.tsx`
2. Copy all content
3. Paste into `/App.tsx`
4. Save file

### Option 2: Direct Copy
The formatted file (`App_formatted.tsx`) is ready to use with:
- Better readability
- Clear component boundaries
- Easy-to-find sections
- Professional formatting

## 💡 Code Navigation Tips

### In VS Code:
1. **Collapse Sections**: Use code folding (Ctrl+K, Ctrl+0)
2. **Jump to Component**: Search for component name
3. **Find Screen**: Search for `// SCREEN_NAME SCREEN`
4. **Quick Edit**: Use minimap for navigation

### Component Location
- Lines 84-164: BinCapacityCard
- Lines 167-204: AIVoiceAlert
- Lines 207-299: AIAnnouncementCards
- Lines 302-337: VoiceButton
- Lines 340-509: BottomNav
- Lines 514+: Screen Renders

## 📱 Navigation Flow
```
Splash (2s) → Login → Home
                ↓
         Request Pickup
         Pickup Status
         Bin Monitor ← Focus Feature
         Voice Commands
         Profile
```

## 🛠️ Customization Guide

### To Change Bin Percentage:
Find `bins` state (Line 17-50) and modify `percentage` value

### To Add New Bin:
Add new object to `bins` array with required properties

### To Modify Color Thresholds:
Edit `getColorByPercentage()` function (Line 55-63)

### To Change Status Text:
Edit `getStatusText()` function (Line 66-71)

## 📝 Notes
- All styling is inline (no external CSS needed)
- Zero dependencies (standalone implementation)
- Mobile-first design (390×844px)
- Fully functional with sample data
- Ready for VS Code with syntax highlighting

## ✨ Benefits of This Format
1. **Easy to Read**: Clear structure with comments
2. **Easy to Maintain**: Organized sections
3. **Easy to Debug**: Quick component location
4. **Easy to Extend**: Clear patterns to follow
5. **Professional**: Industry-standard formatting

---

**Created for**: WasteSmart Municipal Waste Management App
**Version**: 2.0 (With Bin Capacity Monitoring)
**Last Updated**: November 2025
