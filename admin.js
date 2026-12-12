const ADMIN_AUTH_KEY = "madar_admin_logged_in";
const CATEGORIES_STORAGE_KEY = "madar_categories_data";
const BOOKS_STORAGE_KEY = "madar_books_data";
const HERO_COVERS_STORAGE_KEY = "madar_hero_covers";
const GIFTS_IMAGES_STORAGE_KEY = "madar_gifts_images";
const HERO_VIDEO_STORAGE_KEY = "madar_hero_video";

const fallbackCategories = [
    {
        id: "religion",
        title: "ديني",
        subs: [
            { name: "القرآن الكريم" },
            { name: "قصص الأنبياء" },
            { name: "تفسير القرآن" },
            { name: "الأحاديث النبوية" },
            { name: "الفقه وأصول الفقه" },
            { name: "عامة" }
        ]
    },
    {
        id: "literature",
        title: "الأدب والروايات",
        subs: [
            { name: "الروايات الاجتماعية" },
            { name: "الروايات التاريخية" },
            { name: "القصص القصيرة" },
            { name: "الشعر والنثر" },
            { name: "روايات الخيال العالمي" },
            { name: "عامة" }
        ]
    },
    {
        id: "philosophy",
        title: "الفلسفة والعلوم الإنسانية",
        subs: [
            { name: "الفلسفة والمنطق" },
            { name: "علم النفس" },
            { name: "الأخلاق" },
            { name: "التنمية البشرية" },
            { name: "التربية والتعليم" },
            { name: "عامة" }
        ]
    },
    {
        id: "history",
        title: "التأريخ",
        subs: [
            { name: "التأريخ القديم والحديث" },
            { name: "تأريخ الحضارات" },
            { name: "التأريخ السياسي والعسكري" },
            { name: "السير والقصص التاريخية" },
            { name: "الآثار" },
            { name: "عامة" }
        ]
    },
    {
        id: "natural-sciences",
        title: "العلوم الطبيعية",
        subs: [
            { name: "علم النبات" },
            { name: "علم الأرض" },
            { name: "علم الحيوان" },
            { name: "الفلك والفضاء" },
            { name: "البيئة والطبيعة" },
            { name: "عامة" }
        ]
    },
    {
        id: "medicine",
        title: "الطب والصحة",
        subs: [
            { name: "الطب البشري" },
            { name: "الصحة والبيئة" },
            { name: "الصحة العامة والتغذية" },
            { name: "الأدوية والعقاقير والعلاج" },
            { name: "الرعاية الصحية" },
            { name: "عامة" }
        ]
    },
    {
        id: "languages",
        title: "اللغات",
        subs: [
            { name: "اللغة الإنجليزية" },
            { name: "اللغة العربية" },
            { name: "اللغة التركية" },
            { name: "اللغة الألمانية" },
            { name: "اللغة اللاتينية" },
            { name: "عامة" }
        ]
    },
    {
        id: "cooking",
        title: "فن الطبخ",
        subs: [
            { name: "الغذاء الصحي" },
            { name: "المشروبات" },
            { name: "حفظ الأغذية" },
            { name: "طرق الطهي" },
            { name: "الحلويات والمعجنات" },
            { name: "عامة" }
        ]
    }
];

const defaultGiftsList = [
    { id: "gift-1", title: "فاصل كتاب معدني مدار" },
    { id: "gift-2", title: "دفتر ملاحظات فلكي" },
    { id: "gift-3", title: "قلم حبر أنيق" },
    { id: "gift-4", title: "مصباح قراءة مكتبي" },
    { id: "gift-5", title: "حقيبة قماشية للقراءة" }
];

function isAdminLoginPage() {
    return window.location.pathname.toLowerCase().endsWith("admin-login.html");
}

function checkAdminAuth() {
    if (isAdminLoginPage()) return;
    if (sessionStorage.getItem(ADMIN_AUTH_KEY) !== "true") {
        window.location.replace("admin-login.html");
    }
}

function getCategories() {
    const raw = localStorage.getItem(CATEGORIES_STORAGE_KEY);
    return raw ? JSON.parse(raw) : fallbackCategories;
}

function getBooks() {
    let books = [];
    try {
        books = JSON.parse(localStorage.getItem(BOOKS_STORAGE_KEY)) || [];
    } catch (err) {
        books = [];
    }
    if (books.length) return books;
    return typeof MADAR_DEFAULT_BOOKS !== "undefined" ? [...MADAR_DEFAULT_BOOKS] : [];
}

function saveBooks(books) {
    localStorage.setItem(BOOKS_STORAGE_KEY, JSON.stringify(books));
}

function readFileAsDataUrl(fileInput) {
    return new Promise((resolve) => {
        const file = fileInput && fileInput.files && fileInput.files[0];
        if (!file) {
            resolve("");
            return;
        }
        const reader = new FileReader();
        reader.onload = () => resolve(String(reader.result || ""));
        reader.onerror = () => resolve("");
        reader.readAsDataURL(file);
    });
}

function populateCategorySelects() {
    const catSelect = document.getElementById("bookCategorySelect");
    const subSelect = document.getElementById("bookSubcategorySelect");
    if (!catSelect || !subSelect) return;

    const categories = getCategories();
    catSelect.innerHTML = "";
    categories.forEach(cat => {
        const opt = document.createElement("option");
        opt.value = cat.id;
        opt.textContent = cat.title;
        catSelect.appendChild(opt);
    });

    const syncSubs = () => {
        const selectedCat = categories.find(c => c.id === catSelect.value) || categories[0];
        subSelect.innerHTML = "";
        (selectedCat ? selectedCat.subs : []).forEach(sub => {
            const opt = document.createElement("option");
            opt.value = sub.name;
            opt.textContent = sub.name;
            subSelect.appendChild(opt);
        });
    };

    catSelect.addEventListener("change", syncSubs);
    syncSubs();
}

function populateGiftsSelect() {
    const giftSelect = document.getElementById("giftSelect");
    if (!giftSelect) return;
    giftSelect.innerHTML = "";
    defaultGiftsList.forEach(g => {
        const opt = document.createElement("option");
        opt.value = g.id;
        opt.textContent = g.title;
        giftSelect.appendChild(opt);
    });
}

function renderBooksList() {
    const listEl = document.getElementById("adminBooksList");
    if (!listEl) return;

    const books = getBooks();
    const categories = getCategories();
    listEl.innerHTML = "";

    if (books.length === 0) {
        listEl.innerHTML = `<p class="empty-msg">لا توجد كتب مضافة حتى الآن.</p>`;
        return;
    }

    books.forEach(book => {
        const catObj = categories.find(c => c.id === book.categoryId);
        const catTitle = catObj ? catObj.title : book.categoryId;

        const card = document.createElement("div");
        card.className = "admin-book-item";
        card.innerHTML = `
            ${book.image ? `<img src="${book.image}" alt="${book.title}" class="admin-book-thumb">` : ""}
            <div class="admin-book-info">
                <h3>${book.title}</h3>
                <p>المؤلف: ${book.author || "—"}</p>
                <p>القسم: ${catTitle} — ${book.subcategory || "—"}</p>
                <p>السعر: ${book.price || "—"}</p>
            </div>
            <button type="button" class="admin-btn danger-btn delete-book-btn" data-id="${book.id}">حذف</button>
        `;

        card.querySelector(".delete-book-btn").addEventListener("click", () => {
            const updated = getBooks().filter(item => String(item.id) !== String(book.id));
            saveBooks(updated);
            renderBooksList();
        });

        listEl.appendChild(card);
    });
}

document.addEventListener("DOMContentLoaded", () => {
    checkAdminAuth();
    if (isAdminLoginPage()) return;

    populateCategorySelects();
    populateGiftsSelect();
    renderBooksList();

    const logoutBtn = document.getElementById("adminLogoutBtn");
    if (logoutBtn) {
        logoutBtn.addEventListener("click", () => {
            sessionStorage.removeItem(ADMIN_AUTH_KEY);
            window.location.replace("admin-login.html");
        });
    }

    const addBookForm = document.getElementById("addBookForm");
    if (addBookForm) {
        addBookForm.addEventListener("submit", async (e) => {
            e.preventDefault();
            const title = document.getElementById("bookTitleInput").value.trim();
            const author = document.getElementById("bookAuthorInput").value.trim();
            const categoryId = document.getElementById("bookCategorySelect").value;
            const subcategory = document.getElementById("bookSubcategorySelect").value;
            const pages = document.getElementById("bookPagesInput").value.trim();
            const price = document.getElementById("bookPriceInput").value.trim();
            const details = document.getElementById("bookDetailsInput").value.trim();
            const textImg = document.getElementById("bookImageInput").value.trim();
            const fileImg = await readFileAsDataUrl(document.getElementById("bookImageFile"));
            const image = fileImg || textImg || "";

            if (!title || !author || !price) return;

            const books = getBooks();
            books.push({
                id: `book_${Date.now()}`,
                title,
                author,
                categoryId,
                subcategory,
                pages,
                price,
                details,
                image
            });

            saveBooks(books);
            renderBooksList();
            addBookForm.reset();
            populateCategorySelects();

            const msgEl = document.getElementById("addBookMsg");
            if (msgEl) msgEl.textContent = `تمت إضافة الكتاب "${title}" بنجاح.`;
        });
    }

    const heroCoverForm = document.getElementById("heroCoverForm");
    if (heroCoverForm) {
        heroCoverForm.addEventListener("submit", async (e) => {
            e.preventDefault();
            const id = document.getElementById("heroBookSelect").value;
            const customTitle = document.getElementById("heroCustomTitleInput").value.trim();
            const textUrl = document.getElementById("heroCoverUrlInput").value.trim();
            const fileUrl = await readFileAsDataUrl(document.getElementById("heroCoverFile"));
            const imageUrl = fileUrl || textUrl || "";

            const saved = JSON.parse(localStorage.getItem(HERO_COVERS_STORAGE_KEY) || "[]");
            const idx = saved.findIndex(item => item.id === id);
            const entry = {
                id,
                title: customTitle || (idx >= 0 ? saved[idx].title : ""),
                imageUrl: imageUrl || (idx >= 0 ? saved[idx].imageUrl : "")
            };

            if (idx >= 0) saved[idx] = entry;
            else saved.push(entry);

            localStorage.setItem(HERO_COVERS_STORAGE_KEY, JSON.stringify(saved));
            const msgEl = document.getElementById("heroCoverMsg");
            if (msgEl) msgEl.textContent = "تم تحديث غلاف الواجهة الرئيسية بنجاح.";
        });
    }

    const giftImageForm = document.getElementById("giftImageForm");
    if (giftImageForm) {
        giftImageForm.addEventListener("submit", async (e) => {
            e.preventDefault();
            const giftId = document.getElementById("giftSelect").value;
            const textUrl = document.getElementById("giftImageUrlInput").value.trim();
            const fileUrl = await readFileAsDataUrl(document.getElementById("giftImageFile"));
            const imageUrl = fileUrl || textUrl || "";

            const saved = JSON.parse(localStorage.getItem(GIFTS_IMAGES_STORAGE_KEY) || "{}");
            if (imageUrl) {
                saved[giftId] = imageUrl;
                localStorage.setItem(GIFTS_IMAGES_STORAGE_KEY, JSON.stringify(saved));
            }

            const msgEl = document.getElementById("giftImageMsg");
            if (msgEl) msgEl.textContent = "تم تحديث صورة الهدية بنجاح.";
        });
    }

    const heroVideoForm = document.getElementById("heroVideoForm");
    const clearHeroVideoBtn = document.getElementById("clearHeroVideoBtn");

    if (heroVideoForm) {
        const savedVideo = JSON.parse(localStorage.getItem(HERO_VIDEO_STORAGE_KEY) || "null");
        if (savedVideo) {
            const titleInput = document.getElementById("heroVideoTitleInput");
            const urlInput = document.getElementById("heroVideoUrlInput");
            if (titleInput) titleInput.value = savedVideo.title || "";
            if (urlInput) urlInput.value = savedVideo.url || "";
        }

        heroVideoForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const title = document.getElementById("heroVideoTitleInput").value.trim();
            const url = document.getElementById("heroVideoUrlInput").value.trim();
            const msgEl = document.getElementById("heroVideoMsg");

            if (!url) return;

            localStorage.setItem(HERO_VIDEO_STORAGE_KEY, JSON.stringify({ title, url }));
            if (msgEl) msgEl.textContent = "تم حفظ فيديو الواجهة الرئيسية بنجاح.";
        });
    }

    if (clearHeroVideoBtn) {
        clearHeroVideoBtn.addEventListener("click", () => {
            localStorage.removeItem(HERO_VIDEO_STORAGE_KEY);
            if (heroVideoForm) heroVideoForm.reset();
            const msgEl = document.getElementById("heroVideoMsg");
            if (msgEl) msgEl.textContent = "تمت إزالة الفيديو من الواجهة الرئيسية.";
        });
    }
});