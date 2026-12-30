# ✈️ Custom Travel Planner Web App (Built with Gemini + Firebase)

A private, mobile-first, bilingual (**English / فارسی**) multi-trip travel planner web app designed to track flights, accommodation, daily plans, bookings with scannable QR codes, expenses, packing lists, notes, and things to do—synced in real time across devices and protected by Firebase Authentication.

Built with a clean **3-file structure** (`index.html`, `style.css`, `app.js`) hosted on **GitHub Pages** with no build tools required.

---

## ✨ Features
- **Multi-Trip Switcher:** Switch between trips or create a brand-new empty travel plan right from the sidebar.
- **Bilingual (EN / فارسی) & RTL Support:** One-click language toggle with automatic LTR ↔ RTL layout mirroring and the modern **Vazirmatn** Persian font.
- **Live Flight & Countdown Tracker:** Dynamic route display and countdown to departure.
- **Daily Plan & Trip Overview:** Organize day-by-day activities, flights, and accommodation details.
- **Bookings & QR Codes:** Store event tickets with dates, addresses, and dynamically generated scannable QR codes.
- **Expenses & Packing Lists:** Track shared trip costs (with interactive Chart.js breakdown) and checklists in real time.
- **Notes & Wishlist:** Keep short memos and organize places, activities, and food ideas with full RTL/LTR (`dir="auto"`) support.
- **Live Weather Card:** City forecast right on the home screen (powered by Open-Meteo).
- **Private & Secure:** Locked behind Firebase Email/Password authentication and Firestore security rules (`request.auth != null`).
- **iOS Home Screen Ready:** Works like a native app via Safari **Share → Add to Home Screen** with a custom app icon.

---

## 📁 Project Structure
```text
budapest-trip/
├── index.html   # App layout, sidebar, modals & CDN imports
├── style.css    # Frosted-glass UI, pastel themes, RTL & Vazirmatn font styles
├── app.js       # Multi-trip logic, EN/FA translations, Firebase sync & QR codes
└── icon.png     # Custom iPhone home screen icon
```

---

## 🛠️ Tech Stack
- **Frontend:** Vanilla HTML, CSS (Tailwind CDN + custom `style.css`), JavaScript (no npm or build step)
- **Libraries:** Lucide Icons, Chart.js, QRCode.js
- **Hosting:** GitHub Pages
- **Backend & Auth:** Firebase Authentication (Email/Password) + Cloud Firestore (free Spark plan)

---

## 🚀 How to Duplicate This Project for Your Own Trip

### Step 1: Copy the Repository
1. Fork this repository (or download `index.html`, `style.css`, `app.js`, and `icon.png` and upload them to a new GitHub repo).
2. Go to **Settings → Pages** in your new repo.
3. Under **Source**, choose **Deploy from a branch** → select `main` and `/ (root)` → click **Save**.
4. Your app will be live at `https://<your-username>.github.io/<your-repo-name>/`.

### Step 2: Set Up Firebase (Free Spark Plan)
1. Go to the [Firebase Console](https://console.firebase.google.com/) and create a new project.
2. Click **`+ Add app`** → choose **Web (`</>`)** → register the app → copy the `firebaseConfig` block.
3. **Enable Login:** Go to **Security → Authentication → Get started** → enable **Email/Password** → go to the **Users** tab and click **Add user** for yourself (and your travel partner).
4. **Create Database:** Go to **Databases & Storage → Firestore Database → Create database** → choose **Standard edition** and your closest region → start in **Production mode**.
5. **Set Security Rules:** Open the **Rules** tab and paste:
   ```javascript
   rules_version = '2';
   service cloud.firestore {
     match /databases/{database}/documents {
       match /{document=**} {
         allow read, write: if request.auth != null;
       }
     }
   }
   ```
   Click **Publish**.

### Step 3: Connect Your App to Firebase
1. Open `app.js` in your GitHub repo and click the **Edit (pencil)** icon.
2. Find `const firebaseConfig = { ... };` and replace the values with the keys from Step 2.
3. Commit your changes and wait ~1–2 minutes for GitHub Pages to redeploy.

### Step 4: (Optional) Restrict Your API Key
1. Open [Google Cloud Console → APIs & Services → Credentials](https://console.cloud.google.com/apis/credentials) and select your Firebase project.
2. Click your **Browser key (auto created by Firebase)**.
3. Under **Application restrictions**, choose **Websites** and add:
   ```text
   https://<your-username>.github.io/*
   ```
4. Click **Save**. *(Note: GitHub may send an automated "Google API Key detected" email—this is normal for public Firebase web keys. Your data is protected by Authentication and Firestore rules.)*

### Step 5: Add a Custom iPhone Home Screen Icon
1. Upload a square `icon.png` (180×180 or 512×512 px) to the root folder next to `index.html`.
2. Make sure these tags are inside `<head>` in `index.html`:
   ```html
   <link rel="apple-touch-icon" href="icon.png">
   <link rel="icon" type="image/png" href="icon.png">
   <meta name="apple-mobile-web-app-title" content="My Trip">
   <meta name="apple-mobile-web-app-capable" content="yes">
   ```
3. On iPhone Safari, open your live URL and tap **Share → Add to Home Screen**.

---

## 🔒 Privacy & Security
- **Live Site:** Visitors can only see the Sign In screen. They cannot view or edit any trip data without a valid Firebase login.
- **Public Repo:** Never hardcode personal booking codes, PINs, card details, or private reservation data directly inside `app.js` or `index.html`—keep all real trip details inside Cloud Firestore behind authentication.

---

## 🤖 Recreate It for Another Destination with Gemini AI
You can add a new trip directly inside the app using the **+ New Travel** button in the sidebar, or customize the theme/defaults by sharing `index.html`, `style.css`, and `app.js` with Gemini:

> *"I want to adapt this travel planner web app for a trip to **[City/Country]** from **[Start Date]** to **[End Date]** for **[Traveler Names]**. Update the default theme, weather coordinates, and placeholders. Keep the existing Firebase Authentication, Firestore sync, multi-trip switcher, and EN/FA RTL support intact, and do not hardcode any personal booking codes or sensitive data."*

---

## 📄 License
Free to fork, customize, and reuse for your own travels.
