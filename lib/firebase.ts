import {initializeApp,getApps,getApp} from "firebase/app";
import {getAuth,connectAuthEmulator} from "firebase/auth";
import {getFirestore,connectFirestoreEmulator} from "firebase/firestore";
const config={apiKey:process.env.NEXT_PUBLIC_FIREBASE_API_KEY,authDomain:process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,projectId:process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,storageBucket:process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,messagingSenderId:process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,appId:process.env.NEXT_PUBLIC_FIREBASE_APP_ID};
export const firebaseConfigured=Boolean(config.apiKey&&config.authDomain&&config.projectId&&config.appId);
const app=firebaseConfigured?(getApps().length?getApp():initializeApp(config)):null;
export const auth=app?getAuth(app):null;
export const db=app?getFirestore(app):null;
if(typeof window!=="undefined"&&app&&auth&&db&&process.env.NEXT_PUBLIC_USE_EMULATORS==="true"){
 const host=window.location.hostname;
 const g=globalThis as typeof globalThis&{__capEmulatorsConnected?:boolean};
 if(!g.__capEmulatorsConnected){connectAuthEmulator(auth,`http://${host}:9099`,{disableWarnings:true});connectFirestoreEmulator(db,host,8080);g.__capEmulatorsConnected=true;}
}
