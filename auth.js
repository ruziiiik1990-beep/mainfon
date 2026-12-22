// auth.js
// auth.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js";
    import { getAuth, onAuthStateChanged, signOut  } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-auth.js";
    import { initializeAppCheck, ReCaptchaEnterpriseProvider } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-app-check.js";
import { firebaseConfig } from "./firebase-config.js";

const app = initializeApp(firebaseConfig);
initializeAppCheck(app, {
    provider: new ReCaptchaEnterpriseProvider('6Lez3U0uAAAAAKZ6F5M7002GZ5dtyybLhDY_6DzE'),
    isTokenAutoRefreshEnabled: true
});
const auth = getAuth(app);


function updateButtons(user) {
    const guest = document.getElementById('guest-buttons');
    const userDiv = document.getElementById('user-buttons');
    
    if (!guest || !userDiv) return;

    if (user) {
        guest.style.display = 'none';
        userDiv.style.display = 'flex';
    } else {
        guest.style.display = 'flex';
        userDiv.style.display = 'none';
    }
}

onAuthStateChanged(auth, (user) => {
    updateButtons(user);
});

// Принудительная проверка
setInterval(() => {
    updateButtons(auth.currentUser);
}, 1000);

// Выход
document.addEventListener('click', function(e) {
    if (e.target.closest('#logout-btn')) {
        e.preventDefault();
        signOut(auth).then(() => window.location.reload());
    }
});

// Загрузка футера на всех страницах
fetch('footer.html')
  .then(response => response.text())
  .then(html => {
    const footerDiv = document.createElement('div');
    footerDiv.innerHTML = html;

    // ФИКСИРУЕМ ФУТЕР В САМОМ НИЗУ ЭКРАНА
    footerDiv.style.position = 'fixed';
    footerDiv.style.bottom = '0';
    footerDiv.style.left = '0';
    footerDiv.style.width = '100%';
    footerDiv.style.zIndex = '1000';

    // Добавляем отступ body снизу, чтобы футер не перекрывал контент
    document.body.style.paddingBottom = '60px';

    document.body.appendChild(footerDiv);
  })
  .catch(err => console.error('Ошибка загрузки футера:', err));
