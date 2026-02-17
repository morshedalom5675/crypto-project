import React, { useEffect, useState } from "react";
import { AuthContext } from "./AuthContext";
import {
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
} from "firebase/auth";
import { auth } from "../Firebase/firebase.config";

const provider = new GoogleAuthProvider();

const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // google login - 1
  const googleLogin = () => {
    return signInWithPopup(auth, provider);
  };

  // login - 2
  const signIn = (email, password) => {
    setLoading(true);
    return signInWithEmailAndPassword(auth, email, password);
  };

  // email login - 3
  const createUser = (email, password) => {
    setLoading(true);
    return createUserWithEmailAndPassword(auth, email, password);
  };

  // update - 4
  const updateUser = (name, photo) => {
    setLoading(true); // লোডিং শুরু
    return updateProfile(auth.currentUser, {
      displayName: name,
      photoURL: photo,
    })
      .then(() => {
        // প্রোফাইল আপডেট হওয়ার পর ম্যানুয়ালি স্টেট আপডেট করতে হবে
        // যাতে রিফ্রেশ ছাড়াই নাম ও ছবি দেখা যায়
        setUser((prevUser) => {
          return { ...prevUser, displayName: name, photoURL: photo };
        });
        setLoading(false); // কাজ শেষ, লোডিং বন্ধ
      })
      .catch((error) => {
        setLoading(false); // এরর হলেও লোডিং বন্ধ
        throw error;
      });
  };

  // log out - 5
  const logout = () => {
    return signOut(auth);
  };

  //   save information - 6
  useEffect(() => {
    const unSubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
      // console.log(currentUser)
    });
    return () => {
      unSubscribe();
    };
  }, []);

  const authInfo = {
    user,
    loading,
    googleLogin,
    createUser,
    signIn,
    updateUser,
    logout,
  };
  return <AuthContext value={authInfo}>{children}</AuthContext>;
};

export default AuthProvider;
