// Google sign-in (Firebase Auth) and per-user cloud storage (Firestore: users/{uid}).
window.Auth = (function () {
  const cfg = window.FIREBASE_CONFIG;
  const sdkLoaded = typeof window.firebase !== 'undefined';
  const configured = !!(cfg && cfg.apiKey && cfg.projectId);
  const httpOk = /^https?:$/.test(location.protocol);
  let auth = null, db = null, user = null, timer = null, pending = null;
  let status = 'local';
  const listeners = [];

  function setStatus(s) { status = s; listeners.forEach(function (f) { f(s); }); }

  function unavailableReason() {
    if (!configured) return 'Google sign-in is not configured yet (see SETUP.md). You can continue as a guest.';
    if (!httpOk) return 'Google sign-in needs the site to be opened from a web address (https:// or http://localhost), not a local file.';
    if (!sdkLoaded) return 'Could not load Google sign-in (offline or blocked). You can continue as a guest.';
    return '';
  }

  function init(onUser) {
    if (unavailableReason()) { onUser(null); return; }
    firebase.initializeApp(cfg);
    auth = firebase.auth();
    db = firebase.firestore();
    auth.getRedirectResult().catch(function (e) { console.error(e); });
    auth.onAuthStateChanged(function (u) { user = u; onUser(u); });
    window.addEventListener('online', function () { if (pending) push(pending); });
  }

  function signIn() {
    const provider = new firebase.auth.GoogleAuthProvider();
    provider.setCustomParameters({ prompt: 'select_account' });
    return auth.signInWithPopup(provider).catch(function (e) {
      if (e.code === 'auth/popup-blocked' || e.code === 'auth/operation-not-supported-in-this-environment') return auth.signInWithRedirect(provider);
      throw e;
    });
  }

  // Finish any pending write before the account changes, so it can't land in another user's document.
  function flush() {
    clearTimeout(timer);
    if (!pending || !user) { pending = null; return Promise.resolve(); }
    return write(user, pending);
  }

  function signOut() {
    return flush().catch(function () {}).then(function () {
      user = null; pending = null; setStatus('local');
      return auth ? auth.signOut() : null;
    });
  }

  function ref(uid) { return db.collection('users').doc(uid); }

  function pull() {
    return ref(user.uid).get().then(function (snap) {
      if (!snap.exists) return null;
      const d = snap.data();
      return { state: JSON.parse(d.data), updatedAt: d.updatedAt || 0 };
    });
  }

  function write(u, snapshot) {
    return ref(u.uid).set({ data: JSON.stringify(snapshot), updatedAt: snapshot.updatedAt || Date.now(), email: u.email || '', name: u.displayName || '' })
      .then(function () { if (pending === snapshot) { pending = null; setStatus('synced'); } })
      .catch(function (e) { console.error('Cloud save failed', e); setStatus('error'); throw e; });
  }

  // Debounced write of the whole state document, bound to the user who made the change.
  function push(state) {
    if (!user) return;
    const owner = user;
    pending = state;
    clearTimeout(timer);
    setStatus('saving');
    timer = setTimeout(function () {
      if (user !== owner || !pending) return;
      write(owner, pending).catch(function () {});
    }, 1200);
  }

  return {
    init: init, signIn: signIn, signOut: signOut, pull: pull, push: push,
    available: function () { return !unavailableReason(); }, unavailableReason: unavailableReason,
    user: function () { return user; }, status: function () { return status; },
    onStatus: function (f) { listeners.push(f); }
  };
})();
