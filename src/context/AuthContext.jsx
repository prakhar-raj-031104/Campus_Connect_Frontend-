import { createContext, useContext, useEffect, useState } from 'react';
import { auth } from '../firebase';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged(async (user) => {
      if (user) {
        // Get Firebase ID token
        const idToken = await user.getIdToken();
        setToken(idToken);
        localStorage.setItem('token', idToken);
        localStorage.setItem('user', JSON.stringify({
          uid: user.uid,
          email: user.email,
          displayName: user.displayName
        }));
      } else {
        setToken(null);
        localStorage.removeItem('token');
        localStorage.removeItem('user');
      }
      setCurrentUser(user);
      setLoading(false);
    });

    return unsubscribe;
  }, []);

 const login = async (userOrToken, userData = null) => {
  // Case 1: Firebase user (Google login)
  if (userOrToken && typeof userOrToken.getIdToken === 'function') {
    const idToken = await userOrToken.getIdToken();
    setToken(idToken);
    setCurrentUser(userOrToken);
    localStorage.setItem('token', idToken);
    localStorage.setItem('user', JSON.stringify({
      uid: userOrToken.uid,
      email: userOrToken.email,
      displayName: userOrToken.displayName,
    }));
  }

  // Case 2: Custom backend user login
  else if (typeof userOrToken === 'string' && userData) {
    setToken(userOrToken);
    setCurrentUser(userData);
    localStorage.setItem('token', userOrToken);
    localStorage.setItem('user', JSON.stringify(userData));
  }

  else {
    console.error('Invalid login parameters');
  }
};


  const logout = async () => {
    await auth.signOut();
    setToken(null);
    setCurrentUser(null);
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  };

  const value = {
    currentUser,
    token,
    loading,
    login,
    logout,
    isAuthenticated: !!currentUser,  // Added this line
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}