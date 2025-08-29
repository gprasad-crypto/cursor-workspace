# Event Operations & Close-Out UX Flow

## Overview
This document outlines the user experience flow for managing events from post-approval through operations and final close-out. The system supports real-time operational dashboards, role-based views, check-in management, and post-event surveys.

---

## Screen 1: Event Operations Dashboard (Mobile-First)

### Layout & Components
```
┌─────────────────────────────────────────────────────────────────┐
│ 🎯 Annual Sales Conference                          [⚙️] [🔔]    │
│ Live Status: ACTIVE | Day 2 of 3 | 2:30 PM PST                 │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│ ## Real-Time Metrics                                            │
│                                                                 │
│ ┌──────────────────┐ ┌──────────────────┐ ┌─────────────────┐  │
│ │ 📈 ATTENDANCE    │ │ 🎮 GAMIFICATION  │ │ 📋 SURVEYS      │  │
│ │ 387/500          │ │ Top Player:      │ │ Response Rate   │  │
│ │ (77.4%)          │ │ Sarah Chen       │ │ 156/387 (40%)   │  │
│ │                  │ │ 2,840 pts        │ │                 │  │
│ │ [View Details]   │ │ [Leaderboard]    │ │ [View Results]  │  │
│ └──────────────────┘ └──────────────────┘ └─────────────────┘  │
│                                                                 │
│ ┌──────────────────┐ ┌──────────────────┐ ┌─────────────────┐  │
│ │ 🛍️ SWAG DIST.    │ │ 🍽️ CATERING      │ │ ⚡ ALERTS       │  │
│ │ T-Shirts: 45%    │ │ Lunch served:    │ │ 2 Active        │  │
│ │ Bags: 62%        │ │ 320/387          │ │ 1 Critical      │  │
│ │ Stickers: 89%    │ │ Dietary needs    │ │                 │  │
│ │                  │ │ accommodated     │ │ [View All]      │  │
│ │ [Manage Inv.]    │ │ [Kitchen View]   │ │                 │  │
│ └──────────────────┘ └──────────────────┘ └─────────────────┘  │
│                                                                 │
│ ## Session Overview                                             │
│ ┌─────────────────────────────────────────────────────────────┐ │
│ │ 🟢 LIVE: "Future of Sales Tech" - Room A                   │ │
│ │      Attendance: 127/150 | Started: 2:00 PM               │ │
│ │      Speaker: Dr. Jennifer Kim | Ends: 3:00 PM            │ │
│ │                                            [Session Ops]   │ │
│ │                                                             │ │
│ │ 🟡 STARTING SOON: "Customer Success Stories" - Room B      │ │
│ │      Expected: 85 | Starts: 3:15 PM                       │ │
│ │      Speaker: Mike Rodriguez | Setup: Ready               │ │
│ │                                            [Check Setup]   │ │
│ └─────────────────────────────────────────────────────────────┘ │
│                                                                 │
│ [📱 Check-In Station] [📊 Analytics] [🎯 Quick Actions]         │
└─────────────────────────────────────────────────────────────────┘
```

### Key Features
- **Mobile-optimized layout** with touch-friendly buttons and cards
- **Real-time metrics** updating every 30 seconds
- **Widget-based design** allowing role-specific customization
- **Session tracking** with live status and attendance
- **Quick action buttons** for common operations tasks
- **Visual indicators** for status (Green/Yellow/Red)

---

## Screen 2: Role-Specific Dashboard Customization

### Layout & Components
```
┌─────────────────────────────────────────────────────────────────┐
│ ← Back to Dashboard | Customize Dashboard                       │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│ ## Dashboard Widgets                                            │
│ Your Role: Event Organizer | Presets: [Organizer] [Catering]   │
│                                       [Security] [Custom]       │
│                                                                 │
│ ### Available Widgets                                           │
│ ┌─────────────────────────────────────────────────────────────┐ │
│ │ [✓] Attendance Metrics        [Drag ⋮⋮]                     │ │
│ │     Real-time check-in and session attendance               │ │
│ │                                                             │ │
│ │ [✓] Gamification Leaderboard  [Drag ⋮⋮]                     │ │
│ │     Top performers and engagement tracking                  │ │
│ │                                                             │ │
│ │ [✓] Survey Response Tracker   [Drag ⋮⋮]                     │ │
│ │     Live survey completion rates and feedback              │ │
│ │                                                             │ │
│ │ [ ] Catering Management      [Drag ⋮⋮]                     │ │
│ │     Food distribution and dietary tracking                 │ │
│ │                                                             │ │
│ │ [✓] Swag Inventory           [Drag ⋮⋮]                     │ │
│ │     Merchandise distribution and stock levels              │ │
│ │                                                             │ │
│ │ [ ] Security Alerts          [Drag ⋮⋮]                     │ │
│ │     Safety incidents and emergency protocols               │ │
│ │                                                             │ │
│ │ [✓] Session Management       [Drag ⋮⋮]                     │ │
│ │     Room schedules and speaker coordination                │ │
│ │                                                             │ │
│ │ [ ] A/V Equipment Status     [Drag ⋮⋮]                     │ │
│ │     Technical setup and troubleshooting                    │ │
│ └─────────────────────────────────────────────────────────────┘ │
│                                                                 │
│ ### Widget Layout Preview                                       │
│ ┌─────────────────────────────────────────────────────────────┐ │
│ │ [📈 Attendance] [🎮 Gamification] [📋 Surveys]             │ │
│ │                                                             │ │
│ │ [🛍️ Swag Dist.] [📅 Sessions]     [⚡ Quick Actions]       │ │
│ └─────────────────────────────────────────────────────────────┘ │
│                                                                 │
│           [Save as "My Custom Layout"]    [Apply Changes]       │
└─────────────────────────────────────────────────────────────────┘
```

### Key Features
- **Drag-and-drop interface** for widget arrangement
- **Role-based presets** for common user types
- **Live preview** of dashboard layout
- **Custom layout saving** for reuse across events
- **Widget descriptions** explaining functionality

---

## Screen 3: Check-In & Badging System

### Layout & Components
```
┌─────────────────────────────────────────────────────────────────┐
│ 🎯 Check-In Station | Annual Sales Conference                   │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│ ## Attendee Check-In                                            │
│                                                                 │
│ ### Scan Badge or Enter Details                                 │
│ ┌─────────────────────────────────────────────────────────────┐ │
│ │           📱 QR CODE SCANNER                                │ │
│ │     ┌─────────────────────────────────┐                     │ │
│ │     │ [Camera View - Active Scanner]  │                     │ │
│ │     │                                 │                     │ │
│ │     │    ⬜ Position QR code here     │                     │ │
│ │     │                                 │                     │ │
│ │     └─────────────────────────────────┘                     │ │
│ │                                                             │ │
│ │     OR                                                      │ │
│ │                                                             │ │
│ │     Manual Entry:                                           │ │
│ │     [Search: Name/Email/ID  _______________] [🔍 Search]     │ │
│ └─────────────────────────────────────────────────────────────┘ │
│                                                                 │
│ ### Recent Check-Ins                                            │
│ ┌─────────────────────────────────────────────────────────────┐ │
│ │ ✅ Sarah Chen (sarah.chen@company.com)     2:28 PM          │ │
│ │    Badge: SC-2024-001 | Sessions: All Access               │ │
│ │                                                             │ │
│ │ ✅ Michael Park (m.park@company.com)       2:27 PM          │ │
│ │    Badge: MP-2024-002 | Sessions: General + VIP            │ │
│ │                                                             │ │
│ │ ✅ Jennifer Liu (jennifer.l@company.com)   2:25 PM          │ │
│ │    Badge: JL-2024-003 | Sessions: General                  │ │
│ └─────────────────────────────────────────────────────────────┘ │
│                                                                 │
│ ### Statistics                                                  │
│ Total Checked In: 387/500 (77.4%)                             │
│ Last Hour: 47 check-ins                                        │
│ VIP Attendees: 23/25 present                                   │
│                                                                 │
│ [🔧 Generate New Badge] [📊 Check-In Report] [⚙️ Settings]     │
└─────────────────────────────────────────────────────────────────┘
```

### Check-In Success Flow
```
┌─────────────────────────────────────────────────────────────────┐
│ ✅ CHECK-IN SUCCESSFUL                                          │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│ ## Welcome, Sarah Chen! 👋                                     │
│                                                                 │
│ ### Your Event Access                                           │
│ ┌─────────────────────────────────────────────────────────────┐ │
│ │ Badge ID: SC-2024-001                                       │ │
│ │ Access Level: All Sessions + VIP Lounge                    │ │
│ │ Checked in at: 2:28 PM PST                                 │ │
│ │                                                             │ │
│ │ 📱 Digital Badge: Added to Google Wallet                   │ │
│ │ 🎁 Swag Pickup: Station B (with this QR code)             │ │
│ │                                                             │ │
│ │         ████ ▄▄ ▄▄▄▄ ████                                 │ │
│ │         ████ ▄▄ ▄▄▄▄ ████                                 │ │
│ │                                                             │ │
│ └─────────────────────────────────────────────────────────────┘ │
│                                                                 │
│ ### Today's Schedule                                            │
│ • 3:15 PM - Customer Success Stories (Room B)                  │
│ • 4:30 PM - Networking Break (Main Lobby)                      │
│ • 5:00 PM - Closing Keynote (Main Auditorium)                  │
│                                                                 │
│               [Print Badge] [Send to Mobile] [Next Guest]      │
└─────────────────────────────────────────────────────────────────┘
```

### Key Features
- **Dual input methods** - QR scanner and manual search
- **Real-time validation** against attendee database
- **Digital badge generation** with Google Wallet integration
- **Access level tracking** for different session types
- **Live statistics** and recent activity feed
- **Instant success confirmation** with personalized welcome

---

## Screen 4: Session-Specific Operations

### Layout & Components
```
┌─────────────────────────────────────────────────────────────────┐
│ ← Back to Dashboard | Session Operations                        │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│ ## "Future of Sales Tech" - Room A                             │
│ Status: 🟢 LIVE | Duration: 2:00 PM - 3:00 PM (30 min left)    │
│                                                                 │
│ ### Real-Time Metrics                                           │
│ ┌─────────────────────────────────────────────────────────────┐ │
│ │ 👥 Attendance: 127/150 (84.7%)                             │ │
│ │ 📊 Engagement Score: 8.4/10                                │ │
│ │ 💬 Live Q&A: 12 questions submitted                        │ │
│ │ 📱 App Check-ins: 89% using event app                      │ │
│ │ 🔊 Audio Quality: Good                                      │ │
│ │ 📺 Video Feed: Stable                                       │ │
│ └─────────────────────────────────────────────────────────────┘ │
│                                                                 │
│ ### Speaker Support                                             │
│ ┌─────────────────────────────────────────────────────────────┐ │
│ │ 👤 Dr. Jennifer Kim                                         │ │
│ │ 📧 j.kim@techcorp.com | 📞 +1-555-0123                     │ │
│ │                                                             │ │
│ │ Technical Setup:                                            │ │
│ │ ✅ Microphone connected and tested                          │ │
│ │ ✅ Presentation loaded (45 slides)                          │ │
│ │ ✅ Backup laptop ready                                      │ │
│ │ ⚠️  Clicker battery low (replace during break)             │ │
│ │                                                             │ │
│ │ [🎤 Audio Test] [📱 Contact Speaker] [🔧 Tech Support]     │ │
│ └─────────────────────────────────────────────────────────────┘ │
│                                                                 │
│ ### Live Q&A Management                                         │
│ ┌─────────────────────────────────────────────────────────────┐ │
│ │ ❓ "What's the ROI timeline for AI implementation?"         │ │
│ │    From: Mike Chen | Upvotes: 8 | [Approve] [Skip]         │ │
│ │                                                             │ │
│ │ ❓ "Which tools work best for small teams?"                 │ │
│ │    From: Sarah Liu | Upvotes: 12 | [Approve] [Skip]        │ │
│ │                                                             │ │
│ │ ❓ "How to handle data privacy concerns?"                   │ │
│ │    From: David Park | Upvotes: 15 | [Approve] [Skip]       │ │
│ └─────────────────────────────────────────────────────────────┘ │
│                                                                 │
│ ### Quick Actions                                               │
│ [⏰ Extend Session] [🚨 Report Issue] [📋 Post-Session Survey]  │
│ [🔄 Switch to Next Session] [📊 Export Analytics]              │
└─────────────────────────────────────────────────────────────────┘
```

### Key Features
- **Real-time session metrics** with visual indicators
- **Speaker support tools** including technical status
- **Live Q&A moderation** with voting system
- **Technical monitoring** for audio/video quality
- **Quick issue resolution** with direct contact methods

---

## Screen 5: Post-Event Survey Creation & Management

### Layout & Components
```
┌─────────────────────────────────────────────────────────────────┐
│ ← Back to Dashboard | Survey Management                         │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│ ## Post-Event Surveys                                           │
│                                                                 │
│ ### Active Surveys                                              │
│ ┌─────────────────────────────────────────────────────────────┐ │
│ │ 📋 Overall Event Feedback                                   │ │
│ │     Responses: 156/387 (40.3%) | Status: 🟢 Active         │ │
│ │     Created: 2 hours ago | Auto-close: Tomorrow 6 PM       │ │
│ │     [View Results] [Edit] [Share Link] [Close Early]       │ │
│ │                                                             │ │
│ │ 📋 Session: "Future of Sales Tech"                         │ │
│ │     Responses: 89/127 (70.1%) | Status: 🟢 Active          │ │
│ │     Created: 30 min ago | Auto-close: Tomorrow 12 PM       │ │
│ │     [View Results] [Edit] [Share Link] [Close Early]       │ │
│ │                                                             │ │
│ │ 📋 Catering Feedback                                        │ │
│ │     Responses: 67/320 (20.9%) | Status: 🟡 Low Response    │ │
│ │     Created: 1 hour ago | Auto-close: Tomorrow 6 PM        │ │
│ │     [View Results] [Send Reminder] [Edit] [Boost]          │ │
│ └─────────────────────────────────────────────────────────────┘ │
│                                                                 │
│ ### Create New Survey                                           │
│ ┌─────────────────────────────────────────────────────────────┐ │
│ │ Template Library:                                           │ │
│ │ [📝 General Event] [🎤 Speaker Rating] [🍽️ Catering]       │ │
│ │ [🎯 Session Specific] [🏢 Venue] [💡 Suggestions]          │ │
│ │                                                             │ │
│ │                    [+ Create Custom Survey]                │ │
│ └─────────────────────────────────────────────────────────────┘ │
│                                                                 │
│ ### Survey Analytics Summary                                    │
│ ┌─────────────────────────────────────────────────────────────┐ │
│ │ Overall Satisfaction: ⭐⭐⭐⭐⭐ 4.2/5.0                      │ │
│ │ Response Rate: 40.3% (Industry avg: 25%)                   │ │
│ │ Top Feedback Themes:                                        │ │
│ │ • Excellent speaker quality (mentioned 89 times)           │ │
│ │ • Great networking opportunities (mentioned 67 times)      │ │
│ │ • Room temperature too cold (mentioned 34 times)           │ │
│ │                                                             │ │
│ │ [📊 Detailed Analytics] [📄 Export Report] [📧 Share]      │ │
│ └─────────────────────────────────────────────────────────────┘ │
│                                                                 │
│          [📤 Bulk Send Surveys] [⚙️ Survey Settings]           │
└─────────────────────────────────────────────────────────────────┘
```

### Survey Creation Flow
```
┌─────────────────────────────────────────────────────────────────┐
│ ← Back to Survey Management | Create Session Survey             │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│ ## New Survey: "Customer Success Stories"                      │
│                                                                 │
│ ### Basic Information                                           │
│ ┌─────────────────────────────────────────────────────────────┐ │
│ │ Survey Title: [Customer Success Stories - Session Feedback] │ │
│ │ Description: [Help us improve future sessions by sharing   │ │
│ │              your feedback on today's presentation]        │ │
│ │                                                             │ │
│ │ Target Audience: ⚪ All Attendees                          │ │
│ │                  ⚫ Session Attendees Only (85 people)     │ │
│ │                  ⚪ Custom List                             │ │
│ │                                                             │ │
│ │ Auto-Close: [Tomorrow at 6:00 PM ▼]                        │ │
│ │ Send Reminder: [✓] 2 hours before close                    │ │
│ └─────────────────────────────────────────────────────────────┘ │
│                                                                 │
│ ### Questions (Drag to reorder)                                │
│ ┌─────────────────────────────────────────────────────────────┐ │
│ │ 1. [⋮⋮] How would you rate this session overall?           │ │
│ │    Type: Star Rating (1-5) | Required: Yes                 │ │
│ │    [Edit] [Delete]                                          │ │
│ │                                                             │ │
│ │ 2. [⋮⋮] How relevant was the content to your role?         │ │
│ │    Type: Scale (1-10) | Required: Yes                      │ │
│ │    [Edit] [Delete]                                          │ │
│ │                                                             │ │
│ │ 3. [⋮⋮] What was the most valuable takeaway?              │ │
│ │    Type: Text Area | Required: No                          │ │
│ │    [Edit] [Delete]                                          │ │
│ │                                                             │ │
│ │ 4. [⋮⋮] Would you recommend this speaker for future events?│ │
│ │    Type: Yes/No/Maybe | Required: Yes                      │ │
│ │    [Edit] [Delete]                                          │ │
│ │                                                             │ │
│ │                      [+ Add Question]                      │ │
│ └─────────────────────────────────────────────────────────────┘ │
│                                                                 │
│ ### Distribution Options                                        │
│ ┌─────────────────────────────────────────────────────────────┐ │
│ │ [✓] Send immediately upon creation                          │ │
│ │ [✓] Include QR code for easy mobile access                  │ │
│ │ [ ] Add to event app notification                           │ │
│ │ [✓] Email to session attendees                              │ │
│ │ [ ] Display on session screens                              │ │
│ └─────────────────────────────────────────────────────────────┘ │
│                                                                 │
│             [Preview Survey] [Save Draft] [Create & Send]      │
└─────────────────────────────────────────────────────────────────┘
```

### Key Features
- **Template-based creation** for common survey types
- **Real-time response tracking** with industry benchmarks
- **Automatic sentiment analysis** of open-ended responses
- **Drag-and-drop question builder** with multiple question types
- **Smart distribution** to targeted attendee segments
- **Response rate optimization** with reminders and incentives

---

## Screen 6: Event Close-Out Dashboard

### Layout & Components
```
┌─────────────────────────────────────────────────────────────────┐
│ 🎯 Annual Sales Conference | Event Close-Out                    │
│ Status: 🔴 ENDED | Final Day Complete | Started Close-Out       │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│ ## Event Completion Summary                                     │
│                                                                 │
│ ### Final Metrics                                               │
│ ┌─────────────────────────────────────────────────────────────┐ │
│ │ 📊 ATTENDANCE SUMMARY                                       │ │
│ │ Total Registered: 500 | Total Attended: 421 (84.2%)        │ │
│ │ Day 1: 398 attendees | Day 2: 387 attendees                │ │
│ │ Day 3: 356 attendees | VIP Events: 23/25                   │ │
│ │                                                             │ │
│ │ 🎮 ENGAGEMENT METRICS                                       │ │
│ │ Gamification: 67% participation | Avg Score: 1,847 pts     │ │
│ │ Session Attendance: 89% average across all sessions        │ │
│ │ Q&A Participation: 234 questions submitted                 │ │
│ │ Networking: 156 new connections made via app               │ │
│ └─────────────────────────────────────────────────────────────┘ │
│                                                                 │
│ ### Close-Out Checklist                                         │
│ ┌─────────────────────────────────────────────────────────────┐ │
│ │ Equipment & Logistics                                       │ │
│ │ ✅ A/V equipment returned to vendor                         │ │
│ │ ✅ Venue cleaned and checked out                            │ │
│ │ ✅ Signage collected and stored                             │ │
│ │ ⏳ Catering final invoicing (Due: Tomorrow)                 │ │
│ │ ⏳ Swag inventory count completed (Due: 2 days)             │ │
│ │                                                             │ │
│ │ Data & Analytics                                            │ │
│ │ ✅ Attendance data exported                                 │ │
│ │ ✅ Survey responses collected (78% response rate)           │ │
│ │ ⏳ Final analytics report generation (Due: 3 days)          │ │
│ │ ⏳ ROI calculation and budget reconciliation                │ │
│ │                                                             │ │
│ │ Communication                                               │ │
│ │ ✅ Thank you emails sent to attendees                       │ │
│ │ ⏳ Speaker appreciation and payment processing              │ │
│ │ ⏳ Sponsor follow-up and fulfillment report                 │ │
│ │ ⏳ Stakeholder summary report (Due: 1 week)                 │ │
│ └─────────────────────────────────────────────────────────────┘ │
│                                                                 │
│ ### Survey Results Preview                                      │
│ ┌─────────────────────────────────────────────────────────────┐ │
│ │ Overall Event Rating: ⭐⭐⭐⭐⭐ 4.3/5.0 (328 responses)     │ │
│ │                                                             │ │
│ │ Top Positive Feedback:                                      │ │
│ │ • "Excellent speaker lineup and content quality"           │ │
│ │ • "Great networking opportunities and app integration"     │ │
│ │ • "Well-organized logistics and smooth check-in"          │ │
│ │                                                             │ │
│ │ Areas for Improvement:                                      │ │
│ │ • "Room temperature control in Room B"                     │ │
│ │ • "More time for Q&A sessions"                             │ │
│ │ • "Better food options for dietary restrictions"           │ │
│ │                                                             │ │
│ │ [📊 Full Survey Report] [📈 Analytics Dashboard]           │ │
│ └─────────────────────────────────────────────────────────────┘ │
│                                                                 │
│ [📄 Generate Final Report] [💰 Budget Reconciliation]          │
│ [📧 Send Stakeholder Update] [🎯 Plan Next Event]              │
└─────────────────────────────────────────────────────────────────┘
```

### Key Features
- **Comprehensive completion tracking** with automated checklists
- **Final metrics dashboard** showing overall event success
- **Survey results integration** with sentiment analysis
- **Action item tracking** with deadlines and ownership
- **Financial reconciliation** tools for budget closing
- **Stakeholder reporting** with automated summaries

---

## Screen 7: Catering Vendor Dashboard (Role-Specific View)

### Layout & Components
```
┌─────────────────────────────────────────────────────────────────┐
│ 🍽️ Annual Sales Conference - Catering Operations               │
│ Vendor: Premium Events Catering | Day 2 of 3                   │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│ ## Meal Service Status                                          │
│                                                                 │
│ ### Current Service: Lunch (12:00 PM - 1:30 PM)                │
│ ┌─────────────────────────────────────────────────────────────┐ │
│ │ 🍽️ MEALS SERVED: 320/387 attendees (82.7%)                │ │
│ │                                                             │ │
│ │ Regular Menu: 267 served                                    │ │
│ │ ├─ Chicken Caesar Wrap: 156                                 │ │
│ │ ├─ Mediterranean Quinoa Bowl: 87                            │ │
│ │ └─ Turkey & Swiss Sandwich: 24                              │ │
│ │                                                             │ │
│ │ Dietary Restrictions: 53 served                             │ │
│ │ ├─ Vegetarian: 31                                           │ │
│ │ ├─ Vegan: 14                                                │ │
│ │ ├─ Gluten-Free: 6                                           │ │
│ │ └─ Kosher: 2                                                │ │
│ │                                                             │ │
│ │ ⚠️ Running Low: Vegan options (2 remaining)                 │ │
│ │ ✅ Well Stocked: All other options                          │ │
│ └─────────────────────────────────────────────────────────────┘ │
│                                                                 │
│ ### Kitchen Operations                                          │
│ ┌─────────────────────────────────────────────────────────────┐ │
│ │ Temperature Monitoring:                                     │ │
│ │ ├─ Hot Foods: 165°F ✅ | Cold Foods: 38°F ✅               │ │
│ │ ├─ Service Line: 145°F ✅ | Refrigeration: 35°F ✅         │ │
│ │                                                             │ │
│ │ Staff Status:                                               │ │
│ │ ├─ Service Line: 4/4 staff present ✅                      │ │
│ │ ├─ Kitchen Prep: 3/3 staff present ✅                      │ │
│ │ ├─ Cleanup Crew: 2/2 staff present ✅                      │ │
│ │                                                             │ │
│ │ Next Service: Afternoon Break (3:30 PM)                    │ │
│ │ ├─ Setup Status: 75% complete                               │ │
│ │ ├─ Items Ready: Coffee, pastries, fruit                    │ │
│ │ └─ ETA: Setup complete by 3:15 PM ✅                       │ │
│ └─────────────────────────────────────────────────────────────┘ │
│                                                                 │
│ ### Consumption Analytics                                       │
│ ┌─────────────────────────────────────────────────────────────┐ │
│ │ Predicted vs Actual Consumption:                            │ │
│ │                                                             │ │
│ │ Lunch Service:        ████████████ 82% (320/387)           │ │
│ │ Breakfast:           ███████████░ 78% (301/387)           │ │
│ │ Morning Break:       ██████████░░ 71% (275/387)           │ │
│ │                                                             │ │
│ │ Dietary Breakdown:                                          │ │
│ │ Regular: 84% | Vegetarian: 12% | Vegan: 3% | GF: 1%       │ │
│ │                                                             │ │
│ │ Waste Tracking:                                             │ │
│ │ ├─ Food Waste: 8% (below 10% target) ✅                    │ │
│ │ ├─ Packaging: Compostable options 95% used ✅              │ │
│ │ └─ Leftover Redistribution: 23 meals to local shelter     │ │
│ └─────────────────────────────────────────────────────────────┘ │
│                                                                 │
│ [🚨 Report Issue] [📊 Service Report] [📞 Contact Organizer]   │
│ [🍱 Update Menu] [📈 Consumption Forecast] [♻️ Waste Log]      │
└─────────────────────────────────────────────────────────────────┘
```

### Key Features
- **Real-time meal tracking** with dietary accommodation monitoring
- **Food safety compliance** with temperature logs
- **Staff coordination** with presence and task tracking
- **Predictive analytics** for consumption patterns
- **Waste reduction** tracking and sustainability metrics
- **Direct communication** channels with event organizers

---

## Mobile App Integration

### QR Code Check-In Flow
```
┌─────────────────────────────┐
│ 📱 Event Companion App      │
├─────────────────────────────┤
│                             │
│ ## Quick Check-In           │
│                             │
│ Your Badge:                 │
│ ┌─────────────────────────┐ │
│ │ ████ ▄▄ ▄▄▄▄ ████     │ │
│ │ ████ ▄▄ ▄▄▄▄ ████     │ │
│ │                         │ │
│ │ Sarah Chen              │ │
│ │ SC-2024-001             │ │
│ │ All Access Pass         │ │
│ └─────────────────────────┘ │
│                             │
│ ## Session Check-In         │
│ 📍 Current: Room A          │
│                             │
│ [🎯 Check into Session]     │
│ [📋 Rate Previous Session]  │
│ [🍽️ Lunch Feedback]        │
│                             │
│ ## Quick Actions            │
│ [🗺️ Event Map]             │
│ [📅 My Schedule]            │
│ [🎮 Leaderboard]            │
│ [💬 Q&A]                    │
│                             │
└─────────────────────────────┘
```

### Key Features
- **Digital badge storage** in Google Wallet/Apple Wallet
- **Session-specific check-ins** for accurate tracking
- **Instant survey access** for quick feedback
- **Gamification integration** with real-time scoring
- **Offline capability** for areas with poor connectivity

---

## API Integration Points

### Check-In System APIs
```json
{
  "checkIn": {
    "endpoint": "/api/v1/events/{eventId}/check-in",
    "method": "POST",
    "payload": {
      "attendeeId": "string",
      "badgeId": "string", 
      "timestamp": "ISO8601",
      "location": "string",
      "sessionId": "string (optional)"
    }
  },
  "batchCheckIn": {
    "endpoint": "/api/v1/events/{eventId}/check-in/batch",
    "method": "POST",
    "payload": {
      "checkIns": ["array of check-in objects"],
      "source": "mobile_app|kiosk|manual"
    }
  }
}
```

### Survey Integration APIs
```json
{
  "createSurvey": {
    "endpoint": "/api/v1/events/{eventId}/surveys",
    "method": "POST",
    "payload": {
      "title": "string",
      "type": "session|event|feedback",
      "questions": ["array of question objects"],
      "targetAudience": "all|attendees|session_specific",
      "autoClose": "ISO8601"
    }
  },
  "submitResponse": {
    "endpoint": "/api/v1/surveys/{surveyId}/responses",
    "method": "POST", 
    "payload": {
      "attendeeId": "string",
      "responses": ["array of answer objects"],
      "timestamp": "ISO8601"
    }
  }
}
```

---

## Conclusion

This comprehensive UX flow provides a complete solution for event operations from post-approval through close-out, featuring:

- **Mobile-first operational dashboards** with real-time metrics
- **Role-specific customizable interfaces** for different stakeholders
- **Integrated check-in system** with QR codes and digital badges
- **Dynamic survey creation and management** with templates
- **Session-level operational control** with live monitoring
- **Comprehensive close-out processes** with automated checklists

The design prioritizes usability, real-time information, and role-based access while maintaining the high standards established in the approval workflow system.