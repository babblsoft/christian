import React, { createContext, useContext, useState, useEffect } from 'react';

const ROUTE_MAP = {
  KRACK: { to: '/krack', avatar: '👦', label: 'Krack (Kelechi)', color: 'emerald' },
  KRAYZ: { to: '/krayz', avatar: '👦', label: 'Krayz (Tochi)', color: 'cobalt' },
  SOMMA: { to: '/somma', avatar: '👧', label: 'Somma (Nmesoma)', color: 'pink' },
  OSTAR: { to: '/ostar', avatar: '👦', label: 'Ostar (Osinachi)', color: 'gold' },
  MICHAEL: { to: '/michael', avatar: '🧒', label: 'Michael (Chiemerie)', color: 'red' },
  ZAZI: { to: '/zazi', avatar: '👶', label: 'Zazi (Chizaram)', color: 'lavender' },
  DAD: { to: '/parents', avatar: '👨', label: 'Dad', color: 'slate' },
  MUM: { to: '/parents', avatar: '👩', label: 'Mum', color: 'amber' },
};

const INITIAL_STARS = {
  krack: 0,
  krayz: 0,
  somma: 0,
  ostar: 0,
  michael: 0,
  zazi: 0,
};

const CHILD_PROFILES = {
  krack: { id: 'krack', name: 'Kelechi Godspower Okereke', age: 16, gender: 'Male', color: 'emerald', avatar: '👦' },
  krayz: { id: 'krayz', name: 'Tochi Godknows Okereke', age: 16, gender: 'Male', color: 'cobalt', avatar: '👦' },
  somma: { id: 'somma', name: 'Nmesoma Favor', age: 11, gender: 'Female', color: 'pink', avatar: '👧' },
  ostar: { id: 'ostar', name: 'Osinachi Samuel Onyebuchi Christian', age: 9, gender: 'Male', color: 'gold', avatar: '👦' },
  michael: { id: 'michael', name: 'Chiemerie Michael', age: 6, gender: 'Male', color: 'red', avatar: '🧒' },
  zazi: { id: 'zazi', name: 'Chizaram Olivia', age: 4, gender: 'Female', color: 'lavender', avatar: '👶' },
};

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [pinVerified, setPinVerified] = useState(false);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    setIsReady(true);
  }, []);

  const login = (routeKey) => {
    const route = ROUTE_MAP[routeKey];
    if (!route) return false;
    if (route.to === '/parents') {
      setPinVerified(true);
      return true;
    }
    setUser(CHILD_PROFILES[routeKey.toLowerCase()] || null);
    return true;
  };

  const logout = () => {
    setUser(null);
    setPinVerified(false);
  };

  const verifyPin = async (pin) => {
    const stored = '1234';
    return pin === stored ? (setPinVerified(true), true) : false;
  };

  const value = {
    user,
    isReady,
    login,
    logout,
    pinVerified,
    verifyPin,
    routes: ROUTE_MAP,
    profiles: CHILD_PROFILES,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
