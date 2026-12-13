
function switchListingTab(type, el) {
  document.querySelectorAll('.tab-btn').forEach((btn) => {
    btn.classList.remove('active');
  });

  if (el) {
    el.classList.add('active');
  } else {
    const targetBtn = document.querySelector(`.tab-btn[data-listing="${type}"]`);
    if (targetBtn) targetBtn.classList.add('active');
  }

  if (typeof renderAds === 'function') {
    renderAds();
  }
}

const AUTH_STORAGE_KEY = 'wastex_userData';

function initAuthGate() {
  const overlay = document.getElementById('auth-overlay');
  const registerBox = document.getElementById('register-box');
  const loginBox = document.getElementById('login-box');
  if (!overlay || !registerBox || !loginBox) return;

  const savedUser = localStorage.getItem(AUTH_STORAGE_KEY);
  overlay.style.display = 'flex';
  registerBox.style.display = savedUser ? 'none' : 'block';
  loginBox.style.display = savedUser ? 'block' : 'none';
}

function registerUser() {
  const fullname = document.getElementById('reg-fullname')?.value.trim() || '';
  const email = document.getElementById('reg-email')?.value.trim() || '';
  const nationalId = document.getElementById('reg-national-id')?.value.trim() || '';
  const commercialReg = document.getElementById('reg-commercial-reg')?.value.trim() || '';
  const username = document.getElementById('reg-username')?.value.trim() || '';
  const password = document.getElementById('reg-password')?.value || '';

  if (!fullname || !email || !nationalId || !username || !password) {
    alert('من فضلك املأ جميع البيانات المطلوبة');
    return;
  }

  if (!/^\d{14}$/.test(nationalId)) {
    alert('الرقم القومي يجب أن يتكون من 14 رقماً');
    return;
  }

  localStorage.setItem(
    AUTH_STORAGE_KEY,
    JSON.stringify({ fullname, email, nationalId, commercialReg, username, password })
  );

  const overlay = document.getElementById('auth-overlay');
  if (overlay) overlay.style.display = 'none';
}

function loginUser() {
  const username = document.getElementById('login-username')?.value.trim() || '';
  const password = document.getElementById('login-password')?.value || '';
  const savedUser = JSON.parse(localStorage.getItem(AUTH_STORAGE_KEY) || 'null');

  if (savedUser && username === savedUser.username && password === savedUser.password) {
    const overlay = document.getElementById('auth-overlay');
    if (overlay) overlay.style.display = 'none';
  } else {
    alert('اسم المستخدم أو كلمة المرور غير صحيحة!');
  }
}

function resetData() {
  localStorage.removeItem(AUTH_STORAGE_KEY);
  location.reload();
}

document.addEventListener('DOMContentLoaded', initAuthGate);