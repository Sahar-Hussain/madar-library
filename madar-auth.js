const MADAR_USERS_DB_KEY = "madar_users_accounts";
const MADAR_ACTIVE_EMAIL_KEY = "madar_active_buyer_email";

function madarGetUsers() {
    try {
        const raw = localStorage.getItem(MADAR_USERS_DB_KEY);
        return raw ? JSON.parse(raw) : [];
    } catch (err) {
        return [];
    }
}

function madarSaveUsers(users) {
    localStorage.setItem(MADAR_USERS_DB_KEY, JSON.stringify(users));
}

function madarGetCurrentUser() {
    const activeEmail = (localStorage.getItem(MADAR_ACTIVE_EMAIL_KEY) || "").trim().toLowerCase();
    if (!activeEmail) return null;
    const users = madarGetUsers();
    return users.find(u => (u.email || "").toLowerCase() === activeEmail) || null;
}

function madarSetCurrentUserEmail(email) {
    if (email) {
        localStorage.setItem(MADAR_ACTIVE_EMAIL_KEY, email.trim().toLowerCase());
    } else {
        localStorage.removeItem(MADAR_ACTIVE_EMAIL_KEY);
    }
}

function madarRegisterUser({ fullName, email, password }) {
    const cleanName = (fullName || "").trim();
    const cleanEmail = (email || "").trim().toLowerCase();
    const cleanPass = (password || "").trim();

    if (!cleanName || !cleanEmail || !cleanPass) {
        return { ok: false, message: "يرجى إدخال الاسم الكامل والبريد الإلكتروني وكلمة المرور." };
    }

    const users = madarGetUsers();
    const exists = users.some(u => (u.email || "").toLowerCase() === cleanEmail);
    if (exists) {
        return { ok: false, message: "هذا البريد الإلكتروني مسجل مسبقاً، يمكنك تسجيل الدخول مباشرة." };
    }

    const newUser = {
        id: "usr_" + Date.now(),
        fullName: cleanName,
        email: cleanEmail,
        password: cleanPass,
        cart: []
    };

    users.push(newUser);
    madarSaveUsers(users);
    madarSetCurrentUserEmail(cleanEmail);
    return { ok: true, user: newUser, message: "تم إنشاء الحساب وتسجيل الدخول بنجاح." };
}

function madarLoginUser({ email, password }) {
    const cleanEmail = (email || "").trim().toLowerCase();
    const cleanPass = (password || "").trim();

    if (!cleanEmail || !cleanPass) {
        return { ok: false, message: "يرجى إدخال البريد الإلكتروني وكلمة المرور." };
    }

    const users = madarGetUsers();
    const matched = users.find(
        u => (u.email || "").toLowerCase() === cleanEmail && u.password === cleanPass
    );

    if (!matched) {
        return { ok: false, message: "البريد الإلكتروني أو كلمة المرور غير صحيحة." };
    }

    if (!Array.isArray(matched.cart)) {
        matched.cart = [];
        madarSaveUsers(users);
    }

    madarSetCurrentUserEmail(matched.email);
    return { ok: true, user: matched, message: "تم تسجيل الدخول بنجاح." };
}

function madarLogoutUser() {
    madarSetCurrentUserEmail("");
}

function madarParsePrice(priceVal) {
    if (typeof priceVal === "number") return priceVal;
    if (!priceVal) return 15000;
    const digits = String(priceVal).replace(/[^\d]/g, "");
    return digits ? parseInt(digits, 10) : 15000;
}

function madarAddBookToAccount(book) {
    const current = madarGetCurrentUser();
    if (!current) {
        return {
            ok: false,
            requireLogin: true,
            message: "يرجى تسجيل الدخول أولاً حتى تُحفظ الكتب داخل حسابك."
        };
    }

    const users = madarGetUsers();
    const idx = users.findIndex(u => (u.email || "").toLowerCase() === current.email.toLowerCase());
    if (idx === -1) {
        return { ok: false, message: "تعذر العثور على الحساب." };
    }

    if (!Array.isArray(users[idx].cart)) {
        users[idx].cart = [];
    }

    const bookId = String(book.id || book.title || Date.now());
    const unitPrice = madarParsePrice(book.price);
    const existing = users[idx].cart.find(item => String(item.id) === bookId);

    if (existing) {
        existing.qty = (existing.qty || 1) + (book.qty || 1);
    } else {
        users[idx].cart.push({
            id: bookId,
            title: book.title || "كتاب بدون عنوان",
            author: book.author || "",
            price: unitPrice,
            image: book.image || "",
            qty: book.qty || 1
        });
    }

    madarSaveUsers(users);
    return { ok: true, cart: users[idx].cart, message: "تمت إضافة الكتاب إلى حسابك بنجاح." };
}

function madarRemoveBookFromAccount(bookId) {
    const current = madarGetCurrentUser();
    if (!current) return [];

    const users = madarGetUsers();
    const idx = users.findIndex(u => (u.email || "").toLowerCase() === current.email.toLowerCase());
    if (idx === -1) return [];

    users[idx].cart = (users[idx].cart || []).filter(item => String(item.id) !== String(bookId));
    madarSaveUsers(users);
    return users[idx].cart;
}

function madarClearAccountCart() {
    const current = madarGetCurrentUser();
    if (!current) return;

    const users = madarGetUsers();
    const idx = users.findIndex(u => (u.email || "").toLowerCase() === current.email.toLowerCase());
    if (idx === -1) return;

    users[idx].cart = [];
    madarSaveUsers(users);
}

function madarSyncNavbarAccount() {
    const authBtn = document.getElementById("authNavBtn");
    if (!authBtn) return;

    const current = madarGetCurrentUser();
    if (!current) {
        authBtn.textContent = "تسجيل الدخول";
        authBtn.href = "login.html";
        return;
    }

    const totalBooks = Array.isArray(current.cart)
        ? current.cart.reduce((sum, item) => sum + (item.qty || 1), 0)
        : 0;

    authBtn.textContent = totalBooks > 0
        ? `${current.fullName} (${totalBooks})`
        : current.fullName;
    authBtn.href = "login.html";
}

document.addEventListener("DOMContentLoaded", madarSyncNavbarAccount);