# Tech Stack - SynFlow

## 1. Browser Extension (Primary Delivery Vehicle)
- **Framework:** WXT (Web Extension Tools) – chosen over Plasmo for Vite, superior tree-shaking, no hashcodes, faster store review  
- **Bundler:** Vite  
- **UI Library:** React 18 + TypeScript  
- **Styling:** Tailwind CSS (inside Shadow DOM)  
- **Isolation:** Shadow DOM + CSS containment (prevents host-site style bleed)  
- **State Management:** Zustand (lightweight)  
- **ML Inference:** TensorFlow.js (quantized models, fully local)  
- **Gaze Tracking:** WebGazer.js (local webcam, no video stored/transmitted)  
- **DOM Manipulation:** Custom mutation observers + React portals into host page  
- **Browser APIs:** chrome.tabs, chrome.windows, chrome.storage, WebRTC, WebGPU (future)

## 2. Mobile Application
- **Framework:** React Native 0.76+  
- **Bridge:** Expo + `use dom` directive (reuses exact same React DOM components from extension)  
- **Future path:** Gradual replacement of DOM components with native SwiftUI/UIKit & Jetpack Compose  
- **Accessibility:** Native VoiceOver + TalkBack, 48dp minimum touch targets  
- **Speech:** Native speech recognition/synthesis

## 3. AI Layer
- **MVP:** OpenAI GPT-4o-mini (secure serverless proxy, rate-limited, no user data stored)  
- **Roadmap:** Quantized Llama-3-8B or Qwen2-7B via WebGPU + Transformers.js or ONNX Runtime Web (fully local, zero API cost)

## 4. Backend (Minimal – only for auth & B2B)
- **Auth:** Supabase Auth (or Firebase) + LTI 1.3 JWT handling  
- **Database:** Supabase Postgres (only anonymized aggregate analytics)  
- **Analytics Export:** Caliper/xAPI compliant endpoints

## 5. B2B Integration Layer
- LTI 1.3 (OAuth2 + JWT)  
- OneRoster 1.2  
- IMS Global Caliper Analytics

## 6. Design & Accessibility
- Design tokens: Tailwind + custom CSS variables (sensory-friendly palette)  
- Component library: shadcn/ui + custom accessibility wrappers  
- Testing: axe-core, Lighthouse, manual screen-reader testing

## 7. DevOps & Deployment
- **Extension:** WXT build → Chrome Web Store + Firefox + Edge  
- **Mobile:** Expo EAS Build  
- **CI/CD:** GitHub Actions  
- **Monitoring:** Sentry + anonymous telemetry (opt-in only)

**Bundle Size Target:** < 1.8 MB (gzipped) for extension – non-negotiable for performance on academic sites.