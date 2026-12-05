import { initializeApp } from 'firebase/app';
import { initializeAuth } from 'firebase/auth';
import { getDatabase } from 'firebase/database';
import { persistence } from './authPersistence';

const firebaseConfig = {
  apiKey: 'AIzaSyBtSpYBDYk3rIckqT8jO_VAEjM6Chjia94',
  authDomain: 'iwamad-chat-2265e.firebaseapp.com',
  databaseURL: 'https://iwamad-chat-2265e-default-rtdb.europe-west1.firebasedatabase.app',
  projectId: 'iwamad-chat-2265e',
  storageBucket: 'iwamad-chat-2265e.firebasestorage.app',
  messagingSenderId: '508491988123',
  appId: '1:508491988123:web:83e2214260e46691341a3e',
};

export const app = initializeApp(firebaseConfig);
export const db = getDatabase(app);
export const auth = initializeAuth(app, { persistence });
