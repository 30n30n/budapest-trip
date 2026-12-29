# ✈️ Custom Travel Planner Web App (Built with Gemini + Firebase)

A private, mobile-first travel planning web app designed to track flights, accommodation, expenses, packing lists, and things to do—synced in real time across devices and protected by Firebase Authentication.

Built as a single `index.html` file hosted on **GitHub Pages** with zero build tools required.

---

## ✨ Features
- **Live Flight & Countdown Tracker:** Dynamic route display and countdown to departure.
- **Trip Overview & Itinerary:** Manage flights, hotel details, and day-by-day plans.
- **Expenses & Packing Lists:** Track shared trip costs and checklists in real time.
- **Live Weather Card:** City forecast right on the home screen.
- **Private & Secure:** Locked behind Firebase Email/Password authentication and Firestore security rules (`request.auth != null`).
- **iOS Home Screen Ready:** Works like a native app via Safari **Share → Add to Home Screen** with a custom app icon.

---

## 📸 Screenshots
*(Add your blurred/redacted screenshots to a `screenshots/` folder in your repo and update the filenames below.)*

| Login Screen | App Dashboard | Flight Tracker |
| :---: | :---: | :---: |
| ![Login Screen](screenshots/login.png) | ![Dashboard](screenshots/dashboard.png) | ![Flights](screenshots/flights.png) |

> **Privacy Note:** All personal booking codes, bank details, and real reservation data are stored privately inside Cloud Firestore behind login—never hardcoded in the public repository.

---

## 🛠️ Tech Stack
- **Frontend:** Single-file HTML / CSS / JavaScript (no npm or build step)
- **Hosting:** GitHub Pages
- **Backend & Auth:** Firebase Authentication (Email/Password) + Cloud Firestore (free Spark plan)

---

## 🚀 How to Duplicate This Project for Your Own Trip

### Step 1: Copy the Repository
1. Fork this repository (or click **Use this template** / download `index.html` and upload it to a new GitHub repo).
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
