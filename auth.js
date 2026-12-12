const USERS_DB_KEY = "madar_users_accounts";
const ACTIVE_SESSION_KEY = "madar_active_buyer_email";

// إزالة أي مفاتيح قديمة إن وجدت
localStorage.removeItem("madar_current_user");
localStorage.removeItem("madar_buyer_account");

async function hashPassword(password) {
    const encoder = new TextEncoder();
    const data = encoder.encode(password);
    const hashBuffer = await crypto.subtle.digest("SHA-256", data);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    return hashArray.map(b => b.toString(16).padStart(2, "0")).join("");
}

function getAllUsers() {
    const raw = localStorage.getItem(USERS_DB_KEY);
    return raw ? JSON.parse(raw) : [];
}

function saveAllUsers(users) {
    localStorage.setItem(USERS_DB_KEY, JSON.stringify(users));
}

function getActiveBuyerEmail() {
    return localStorage.getItem(ACTIVE_SESSION_KEY) || "";
}

function getCurrentBuyer() {
    const email = getActiveBuyerEmail();
    if (!email) return null;
    const users = getAllUsers();
    return users.find(u => u.email.toLowerCase() === email.toLowerCase()) || null;
}

function getBuyerCartKey(email) {
    return `madar_cart_${String(email || "guest").toLowerCase()}`;
}

function getBuyerOrdersKey(email) {
    return `madar_orders_${String(email || "guest").toLowerCase()}`;
}

function updateNavbarAuthButton() {
    const authBtn = document.getElementById("authNavBtn");
    if (!authBtn) return;

    const buyer = getCurrentBuyer();
    if (buyer && buyer.fullName) {
        authBtn.textContent = `حسابي (${buyer.fullName})`;
        authBtn.href = "login.html";
    } else {
        authBtn.textContent = "تسجيل الدخول";
        authBtn.href = "login.html";
    }
}

function renderBuyerProfile() {
    const profileBox = document.getElementById("buyerProfileBox");
    const detailsEl = document.getElementById("profileDetailsText");
    const authCard = document.getElementById("authFormsContainer");
    if (!profileBox || !detailsEl) return;

    const buyer = getCurrentBuyer();
    if (buyer && buyer.fullName) {
        profileBox.style.display = "block";
        if (authCard) authCard.style.display = "none";
        detailsEl.innerHTML = `
            <strong>الاسم:</strong> ${buyer.fullName}<br>
            <strong>البريد الإلكتروني:</strong> ${buyer.email}<br>
            <strong>الهاتف / العنوان:</strong> ${buyer.phoneAddress}
        `;
    } else {
        profileBox.style.display = "none";
        if (authCard) authCard.style.display = "block";
    }
}

document.addEventListener("DOMContentLoaded", () => {
    updateNavbarAuthButton();
    renderBuyerProfile();

    // نموذج تسجيل الدخول لحساب موجود
    const loginForm = document.getElementById("loginForm");
    if (loginForm) {
        loginForm.addEventListener("submit", async (e) => {
            e.preventDefault();
            const email = document.getElementById("loginEmail").value.trim();
            const password = document.getElementById("loginPassword").value;
            const msgEl = document.getElementById("loginMessage");

            const users = getAllUsers();
            const foundUser = users.find(u => u.email.toLowerCase() === email.toLowerCase());

            if (!foundUser) {
                msgEl.style.color = "#fca5a5";
                msgEl.textContent = "هذا البريد الإلكتروني غير مسجل. أنشئ حساباً جديداً أولاً.";
                return;
            }

            const hashedInput = await hashPassword(password);
            if (hashedInput !== foundUser.passwordHash) {
                msgEl.style.color = "#fca5a5";
                msgEl.textContent = "كلمة المرور غير صحيحة.";
                return;
            }

            localStorage.setItem(ACTIVE_SESSION_KEY, foundUser.email);
            updateNavbarAuthButton();
            renderBuyerProfile();
            if (typeof renderCartUI === "function") renderCartUI();

            msgEl.style.color = "#86efac";
            msgEl.textContent = `تم تسجيل الدخول بنجاح! أهلاً بك يا ${foundUser.fullName}.`;
        });
    }

    // نموذج إنشاء حساب جديد
    const registerForm = document.getElementById("registerForm");
    if (registerForm) {
        registerForm.addEventListener("submit", async (e) => {
            e.preventDefault();
            const fullName = document.getElementById("regFullName").value.trim();
            const email = document.getElementById("regEmail").value.trim();
            const phoneAddress = document.getElementById("regPhoneAddress").value.trim();
            const password = document.getElementById("regPassword").value;
            const msgEl = document.getElementById("registerMessage");

            if (password.length < 4) {
                msgEl.style.color = "#fca5a5";
                msgEl.textContent = "اختر كلمة مرور من 4 أحرف أو أرقام على الأقل.";
                return;
            }

            const users = getAllUsers();
            const exists = users.some(u => u.email.toLowerCase() === email.toLowerCase());
            if (exists) {
                msgEl.style.color = "#fca5a5";
                msgEl.textContent = "هذا البريد الإلكتروني مسجل مسبقاً. انتقل إلى تبويب تسجيل الدخول.";
                return;
            }

            const passwordHash = await hashPassword(password);
            const newUser = {
                id: Date.now(),
                fullName,
                email,
                phoneAddress,
                passwordHash
            };

            users.push(newUser);
            saveAllUsers(users);
            localStorage.setItem(ACTIVE_SESSION_KEY, newUser.email);

            updateNavbarAuthButton();
            renderBuyerProfile();
            if (typeof renderCartUI === "function") renderCartUI();

            msgEl.style.color = "#86efac";
            msgEl.textContent = `تم إنشاء حسابك وتسجيل دخولك بنجاح يا ${fullName}!`;
        });
    }

    // زر تسجيل الخروج من حساب المشتري
    const logoutBtn = document.getElementById("logoutBuyerBtn");
    if (logoutBtn) {
        logoutBtn.addEventListener("click", () => {
            localStorage.removeItem(ACTIVE_SESSION_KEY);
            updateNavbarAuthButton();
            renderBuyerProfile();
            if (typeof renderCartUI === "function") renderCartUI();
        });
    }
});