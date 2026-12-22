import { initializeApp } from "https://gstatic.com";
import { initializeAppCheck, ReCaptchaEnterpriseProvider } from "https://gstatic.com";
import { getAuth } from "https://gstatic.com";
import { getDatabase } from "https://gstatic.com";

export const firebaseConfig = {
    apiKey: "AIzaSyDQMXKc1q4SQYIKlhqzPmB9-h0rCV90Itk",
    authDomain: "https://firebaseapp.com",
    databaseURL: "https://firebasedatabase.app",
    projectId: "ak4ak-8be45",
    storageBucket: "https://appspot.com",
    messagingSenderId: "408070680295",
    appId: "1:408070680295:web:77b9656094e330b803bc42"
};

export const app = initializeApp(firebaseConfig);
export const appCheck = initializeAppCheck(app, {
    provider: new ReCaptchaEnterpriseProvider('6Lez3U0uAAAAAKZ6F5M7002GZ5dtyybLhDY_6DzE'),
    isTokenAutoRefreshEnabled: true
});
export const auth = getAuth(app);
export const db = getDatabase(app);
