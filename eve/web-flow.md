# Website & Application Flow - SynFlow

## 1. Public Marketing Website (synflow.in / synflow.com)
**Navigation (sticky, minimal):**
Home → Features → For Students → For Educators → For Parents → Pricing → Blog → Login

**Flow Map**

1. **Landing Page (/)**
   - Hero: “Your brain already works. We just remove the friction.”
   - CTA buttons:
     - “Install Free Extension” → Chrome Web Store link + one-click install flow
     - “I’m an Institution” → B2B contact modal
   - Scroll: Problem → Solution (animated before/after screenshots) → Testimonials (Kota students) → Stats

2. **Features (/features)**
   - Interactive demo carousel of Focus Mode transformations
   - Click any feature card → opens modal with 15-second video + “Try it on this page” (demo mode)

3. **For Students (/students)**
   - CTA: “Install in 30 seconds” → redirects to Chrome store or guided install

4. **For Educators (/educators)**
   - “Book Demo” → Calendly embed → post-demo → LTI integration guide

5. **Pricing (/pricing)**
   - Individual: Free / ₹299/mo Pro (unlimited AI, Focus Rooms)
   - Institutions: Contact sales (volume pricing)

6. **Login (/login)**
   - Email + magic link or Google
   - After login → Dashboard (role-based redirect)

## 2. Authenticated Flows (Web Dashboard + Extension Popup)

**Student Flow**
- Login → Personal Dashboard
  - Current Focus Score (live)
  - Today’s micro-bursts completed
  - Quick “Enter Focus Room” button
- Extension icon click → Popup:
  - Toggle Focus Mode (auto-enabled by default)
  - Settings: overlay color, font, AI model preference
  - “Start 10-min micro-burst” button

**Educator Flow**
- Login → Educator Dashboard
  - Class overview heat-map (cognitive load)
  - Click class → detailed module friction report
  - “Export LTI report” button

**Parent Flow**
- Login → Child overview (single or multiple)
  - Traffic-light weekly summary
  - IEP progress tracker

**Focus Room Flow**
- Click “Join Focus Room” → lobby → choose mode (Video/Avatar) → match with peer → timer starts → shared task declaration

**Extension → Website Interaction**
- User on any academic site (Physics Wallah, NCERT PDF viewer, etc.)
- Focus Mode triggers → floating SynFlow toolbar appears (top-right, minimal)
- Toolbar buttons: Summarize page | Reading ruler | Overlay tint | Micro-timer | Exit Focus Mode

**Logout / Session End**
- All local storage cleared except anonymized usage stats (user-controlled)

**Mobile App Flow (identical UI via Expo DOM)**
- Same navigation as web dashboard
- Deep link from extension QR code → opens mobile Focus Room

**Error & Edge Flows**
- No webcam permission → graceful fallback to tab+scroll telemetry only
- Slow connection → all AI falls back to cached simple rules