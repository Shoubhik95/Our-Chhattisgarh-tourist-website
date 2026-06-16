// auth-helper.js
if (typeof window.firebaseConfig === 'undefined') {
  window.firebaseConfig = {
    apiKey: "YOUR_API_KEY",
    authDomain: "swach-bharat-67c39.firebaseapp.com",
    databaseURL: "https://swach-bharat-67c39-default-rtdb.firebaseio.com",
    projectId: "swach-bharat-67c39",
    storageBucket: "swach-bharat-67c39.firebasestorage.app",
    messagingSenderId: "122839020027",
    appId: "1:122839020027:web:f1f4e6ffd4a6cd2366db5e",
    measurementId: "G-KM2V2L13VP"
  };
}
const firebaseConfig = window.firebaseConfig;

// Initialize Firebase App & Database/Auth
if (typeof firebase !== 'undefined') {
  if (firebase.apps.length === 0) {
    firebase.initializeApp(firebaseConfig);
  }
}

const AppAuth = {
  signup: function(email, password, displayName, role = "tourist") {
    return firebase.auth().createUserWithEmailAndPassword(email, password)
      .then((userCredential) => {
        const user = userCredential.user;
        return user.updateProfile({ displayName: displayName })
          .then(() => {
            const userData = {
              name: displayName,
              email: email,
              role: role,
              starPoints: 0,
              createdAt: new Date().toISOString()
            };
            // Also write to local storage for local/mock fallback
            try {
              const localUsers = JSON.parse(localStorage.getItem('owner_db_users') || '[]');
              const userObj = { id: user.uid, ...userData };
              if (!localUsers.some(u => u.id === user.uid)) {
                localUsers.push(userObj);
                localStorage.setItem('owner_db_users', JSON.stringify(localUsers));
              }
            } catch(e) {
              console.error("Local storage sync error:", e);
            }
            // Write initial user data to Realtime Database
            return firebase.database().ref('users/' + user.uid).set(userData);
          })
          .then(() => userCredential);
      });
  },

  login: function(email, password) {
    return firebase.auth().signInWithEmailAndPassword(email, password);
  },

  logout: function() {
    return firebase.auth().signOut();
  },

  getUserData: function(uid) {
    return firebase.database().ref('users/' + uid).once('value').then(snap => snap.val());
  },

  onAuthStateChanged: function(callback) {
    if (typeof firebase === 'undefined') {
      callback(null, null);
      return () => {};
    }
    return firebase.auth().onAuthStateChanged((user) => {
      if (user) {
        AppAuth.getUserData(user.uid)
          .then((dbProfile) => {
            callback(user, dbProfile);
          })
          .catch((err) => {
            console.error("Error reading user DB profile:", err);
            callback(user, null);
          });
      } else {
        callback(null, null);
      }
    });
  }
};
window.AppAuth = AppAuth;
