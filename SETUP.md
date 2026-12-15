# Setup: Google sign-in, cloud sync and GitHub Pages

The site works without any setup in **guest mode**. Guest progress is saved in the browser. Follow these steps (about 15 minutes, free) so anyone can **sign in with Google** and keep private progress that syncs across devices.

## 1. Publish the site on GitHub Pages
GitHub Pages on a free account needs a **public** repository. Private repositories need a paid plan.

1. On GitHub, open **sakshee-dev/SDE_Learning_Tracker → Settings → General → Danger Zone → Change visibility → Public**. Skip this if you have a paid plan.
2. Go to **Settings → Pages**. Under **Build and deployment**, choose **Deploy from a branch**, branch **main**, folder **/ (root)**, then **Save**.
3. After a minute the site is live at **https://sakshee-dev.github.io/SDE_Learning_Tracker/**.

> Users' progress is **not** stored in the repo. It is stored in each user's Firestore document, so a public repo doesn't expose anyone's data.

## 2. Create the Firebase project (free Spark plan)
1. Go to <https://console.firebase.google.com>, choose **Create a project**, and name it (e.g. `sde-prep-tracker`). Google Analytics is optional; you can turn it off.
2. **Turn on Google sign-in:** open **Build → Authentication → Get started → Sign-in method → Google**, then **Enable**. Choose a support email and **Save**.
3. **Allow your site's domain:** open **Authentication → Settings → Authorized domains → Add domain** and add `sakshee-dev.github.io`. `localhost` is already listed.
4. **Create the database:** open **Build → Firestore Database → Create database**, pick a location (e.g. `us-central1`), and start in **production mode**.
5. **Add the security rules:** in **Firestore → Rules**, replace the contents with [`firestore.rules`](firestore.rules) from this repo and click **Publish**. These rules let each signed-in user read and write **only their own** document.
6. **Register the web app:** open **Project settings (⚙️) → General → Your apps**, click the **Web** icon `</>`, register the app (Firebase Hosting isn't needed), and copy the `firebaseConfig` values.

## 3. Add the config to the site
Edit [`js/firebase-config.js`](js/firebase-config.js) and replace `null` with your values:

```js
window.FIREBASE_CONFIG = {
  apiKey: "AIza...",
  authDomain: "sde-prep-tracker.firebaseapp.com",
  projectId: "sde-prep-tracker",
  appId: "1:1234567890:web:abc123"
};
```

Commit and push. GitHub Pages redeploys automatically, and the **Sign in with Google** button appears on the login screen.

> The Firebase web config is a public identifier, not a password. Access is controlled by the Firestore rules above. You can also restrict the API key to your domain in Google Cloud Console → APIs & Services → Credentials.

## 4. Test locally (optional)
Google sign-in doesn't work from a double-clicked `index.html` (`file://`). Serve the folder instead:

```powershell
cd SDE_Learning_Tracker
python -m http.server 8000
# open http://localhost:8000
```

## How accounts and data work
| Mode | Where progress lives | Works across devices |
|---|---|---|
| **Signed in with Google** | Firestore `users/{uid}` document plus a cache in this browser | ✅ Yes. The newest copy wins on sign-in |
| **Guest** | This browser's localStorage | ❌ No. Use Settings → Export/Import JSON |

- Each Google account sees only its own progress. Several people can share the site, or one computer, and keep separate data.
- The first time you sign in, the site offers to copy any existing guest progress into your account.
- Pending changes are saved before sign-out, so they can't reach the next user's account.
- The standalone `tools/leetcode_tracker.html` keeps its own browser storage and isn't synced. Use its CSV export.
