
JavaScript
Categories
 · JS
const CATEGORIES_STORAGE_KEY = "madar_categories_data";
const BOOKS_STORAGE_KEY = "madar_books_data";

const defaultCategoriesData = [
    {
        id: "religion",
        title: "ديني",
        subs: [
            { name: "القرآن الكريم", desc: "القرآن" },
            { name: "قصص الأنبياء", desc: "كتب عن الأنبياء وقصصهم" },
            { name: "تفسير القرآن", desc: "كتب عن تفسير القرآن" },
            { name: "الأحاديث النبوية", desc: "كتب عن الأحاديث" },
            { name: "الفقه وأصول الفقه", desc: "كتب عن الفقه" },
            { name: "عامة", desc: "كتب دينية عامة" }
        ]
    },
    {
        id: "literature",
        title: "الأدب والروايات",
        subs: [
            { name: "الروايات الاجتماعية", desc: "كتب عن الروايات الاجتماعية" },
            { name: "الروايات التاريخية", desc: "روايات مستوحاة من الأحداث التاريخية" },
            { name: "القصص القصيرة", desc: "مجموعات قصصية مختارة" },
            { name: "الشعر والنثر", desc: "دواوين شعرية ونصوص نثرية" },
            { name: "روايات الخيال العالمي", desc: "أعمال خيالية وعالمية مترجمة" },
            { name: "عامة", desc: "كتب أدبية عامة" }
        ]
    },
    {
        id: "philosophy",
        title: "الفلسفة والعلوم الإنسانية",
        subs: [
            { name: "الفلسفة والمنطق", desc: "مباحث الفلسفة وقواعد الاستدلال والمنطق" },
            { name: "علم النفس", desc: "دراسات السلوك والعمليات الذهنية" },
            { name: "الأخلاق", desc: "القيم والمبادئ الأخلاقية" },
            { name: "التنمية البشرية", desc: "تطوير الذات والمهارات الحياتية" },
            { name: "التربية والتعليم", desc: "أساليب التعلم والمناهج التربوية" },
            { name: "عامة", desc: "كتب فلسفة عامة" }
        ]
    },
    {
        id: "history",
        title: "التأريخ",
        subs: [
            { name: "التأريخ القديم والحديث", desc: "تسلسل العصور التاريخية القديمة والحديثة" },
            { name: "تأريخ الحضارات", desc: "نشأة الحضارات الإنسانية وتطورها" },
            { name: "التأريخ السياسي والعسكري", desc: "الوقائع السياسية والتحولات العسكرية" },
            { name: "السير والقصص التاريخية", desc: "تراجم الشخصيات وسرد الوقائع" },
            { name: "الآثار", desc: "اكتشافات وشواهد الحضارات" },
            { name: "عامة", desc: "كتب تأريخية عامة" }
        ]
    },
    {
        id: "natural-sciences",
        title: "العلوم الطبيعية",
        subs: [
            { name: "علم النبات", desc: "دراسة النباتات وتصنيفها وبيئتها" },
            { name: "علم الأرض", desc: "الجيولوجيا وطبقات الأرض والظواهر الطبيعية" },
            { name: "علم الحيوان", desc: "عالم الحيوان وسلوكياته وتصنيفاته" },
            { name: "الفلك والفضاء", desc: "النجوم والكواكب والكون" },
            { name: "البيئة والطبيعة", desc: "التوازن البيئي وحماية الموارد الطبيعية" },
            { name: "عامة", desc: "كتب علوم عامة" }
        ]
    },
    {
        id: "medicine",
        title: "الطب والصحة",
        subs: [
            { name: "الطب البشري", desc: "العلوم الطبية والتخصصات السريرية" },
            { name: "الصحة والبيئة", desc: "أثر العوامل البيئية على الصحة العامة" },
            { name: "الصحة العامة والتغذية", desc: "الوقاية الصحية والأنظمة الغذائية" },
            { name: "الأدوية والعقاقير والعلاج", desc: "المستحضرات الدوائية والأساليب العلاجية" },
            { name: "الرعاية الصحية", desc: "الخدمات الصحية والعناية بالمرضى" },
            { name: "عامة", desc: "كتب طبية عامة" }
        ]
    },
    {
        id: "languages",
        title: "اللغات",
        subs: [
            { name: "اللغة الإنجليزية", desc: "قواعد ومفردات ومهارات اللغة الإنجليزية" },
            { name: "اللغة العربية", desc: "النحو والصرف والبلاغة والأدب اللغوي" },
            { name: "اللغة التركية", desc: "تعلم وممارسة اللغة التركية" },
            { name: "اللغة الألمانية", desc: "أساسيات ومستويات اللغة الألمانية" },
            { name: "اللغة اللاتينية", desc: "أصول وقواعد اللغة اللاتينية" },
            { name: "عامة", desc: "كتب لغات عامة" }
        ]
    },
    {
        id: "cooking",
        title: "فن الطبخ",
        subs: [
            { name: "الغذاء الصحي", desc: "وصفات متوازنة ومغذية" },
            { name: "المشروبات", desc: "مشروبات ساخنة وباردة وعصائر" },
            { name: "حفظ الأغذية", desc: "طرق التخزين والحفظ السليم للأطعمة" },
            { name: "طرق الطهي", desc: "تقنيات وأساليب إعداد الطعام" },
            { name: "الحلويات والمعجنات", desc: "المخبوزات والحلويات المتنوعة" },
            { name: "عامة", desc: "كتب طبخ عامة" }
        ]
    }
];

function getCategoriesData() {
    const saved = localStorage.getItem(CATEGORIES_STORAGE_KEY);
    if (!saved) {
        localStorage.setItem(CATEGORIES_STORAGE_KEY, JSON.stringify(defaultCategoriesData));
        return defaultCategoriesData;
    }
    try {
        return JSON.parse(saved);
    } catch (err) {
        return defaultCategoriesData;
    }
}

function getBooksData() {
    let books = [];
    try {
        books = JSON.parse(localStorage.getItem(BOOKS_STORAGE_KEY)) || [];
    } catch (err) {
        books = [];
    }
    if (books.length) return books;
    return typeof MADAR_DEFAULT_BOOKS !== "undefined" ? [...MADAR_DEFAULT_BOOKS] : [];
}

function renderBooksForCategory(category, subName) {
    const booksGrid = document.getElementById("categoryBooksGrid");
    if (!booksGrid) return;

    const allBooks = getBooksData();
    const matched = allBooks.filter(b => {
        const catMatch =
            (b.categoryId && b.categoryId === category.id) ||
            (b.category && b.category === category.title);
        return catMatch && (!subName || b.subcategory === subName);
    });

    booksGrid.innerHTML = "";

    if (!matched.length) {
        booksGrid.innerHTML = '<p class="empty-books-msg">لا توجد كتب مضافة في هذا القسم حالياً.</p>';
        return;
    }

    matched.forEach((book, index) => {
        const card = document.createElement("article");
        card.className = "sub-card";

        const imgHtml = book.image
            ? `<img src="${book.image}" alt="${book.title || "غلاف كتاب"}" class="book-cover-thumb">`
            : "";

        const priceText = book.price !== undefined && book.price !== null && String(book.price).trim() !== ""
            ? String(book.price)
            : "15000";

        card.innerHTML = `
            <div>
                ${imgHtml}
                <div class="sub-title">${book.title || "كتاب بدون عنوان"}</div>
                ${book.author ? `<div class="sub-desc">${book.author}</div>` : ""}
                <div class="book-price-tag">السعر: ${Number(madarParsePrice(priceText)).toLocaleString()}</div>
            </div>
            <button type="button" class="gold-category-rect add-to-account-btn" style="margin-top: 12px; min-height: 42px; font-size: 0.95rem;">
                إضافة إلى حسابي
            </button>
        `;

        const addBtn = card.querySelector(".add-to-account-btn");
        addBtn.addEventListener("click", () => {
            if (typeof madarAddBookToAccount !== "function") return;
            const res = madarAddBookToAccount({
                id: book.id || `${category.id}_${index}_${book.title || "book"}`,
                title: book.title || "كتاب بدون عنوان",
                author: book.author || "",
                price: priceText,
                image: book.image || "",
                qty: 1
            });

            if (res.requireLogin) {
                alert(res.message);
                window.location.href = "login.html";
                return;
            }

            if (typeof madarSyncNavbarAccount === "function") {
                madarSyncNavbarAccount();
            }
            alert(res.message);
        });

        booksGrid.appendChild(card);
    });
}

function openCategoryPanel(category, btnEl) {
    document.querySelectorAll(".gold-category-rect").forEach(el => {
        if (!el.classList.contains("add-to-account-btn")) {
            el.classList.remove("selected");
        }
    });
    if (btnEl) btnEl.classList.add("selected");

    const panel = document.getElementById("subcategoriesPanel");
    const titleEl = document.getElementById("selectedCategoryTitle");
    const subGrid = document.getElementById("subcategoriesGrid");

    if (!panel || !titleEl || !subGrid) return;

    titleEl.textContent = category.title;
    subGrid.innerHTML = "";

    (category.subs || []).forEach(sub => {
        const subCard = document.createElement("article");
        subCard.className = "sub-card";
        subCard.innerHTML = `
            <div class="sub-title">${sub.name}</div>
            <div class="sub-desc">${sub.desc || ""}</div>
        `;
        subCard.style.cursor = "pointer";
        subCard.tabIndex = 0;
        const showSub = () => {
            subGrid.querySelectorAll(".sub-card").forEach(c => c.style.outline = "");
            subCard.style.outline = "2px solid var(--gold-light)";
            renderBooksForCategory(category, sub.name);
            document.getElementById("categoryBooksSection").scrollIntoView({ behavior: "smooth", block: "start" });
        };
        subCard.addEventListener("click", showSub);
        subCard.addEventListener("keydown", e => { if (e.key === "Enter") showSub(); });
        subGrid.appendChild(subCard);
    });

    renderBooksForCategory(category);
    panel.classList.add("active");
    panel.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

function renderMainCategories() {
    const grid = document.getElementById("mainCategoriesGrid");
    if (!grid) return;

    const categories = getCategoriesData();
    grid.innerHTML = "";

    categories.forEach(cat => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "gold-category-rect";
        btn.textContent = cat.title;
        btn.addEventListener("click", () => openCategoryPanel(cat, btn));
        grid.appendChild(btn);
    });
}

document.addEventListener("DOMContentLoaded", () => {
    renderMainCategories();
    if (typeof madarSyncNavbarAccount === "function") {
        madarSyncNavbarAccount();
    }

    const closeBtn = document.getElementById("closePanelBtn");
    const panel = document.getElementById("subcategoriesPanel");
    if (closeBtn && panel) {
        closeBtn.addEventListener("click", () => {
            panel.classList.remove("active");
            document.querySelectorAll(".gold-category-rect.selected").forEach(el => el.classList.remove("selected"));
        });
    }
});