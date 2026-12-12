const USERS_DB_STORAGE_KEY = "madar_users_accounts";
const ACTIVE_SESSION_STORAGE_KEY = "madar_active_buyer_email";

// إعدادات الفيديو المثبتة من الكود مباشرة (بدون نص الوصف)
const HERO_VIDEO_CONFIG = {
    enabled: true,
    title: "جولة في مدارات مَدار",
    desc: "",
    src: "assets/videos/vedeeeeeo.mp4"
};

// الكتب الرئيسية في المدار الكبير — صور غلاف نظيفة بدون عناوين أو تفاصيل
const heroBooksData = [
    {
        id: "hb-right",
        positionClass: "hb-right",
        coverClass: "cover-dark",
        image: "assets/image/nn33.jfif"
    },
    {
        id: "hb-center",
        positionClass: "hb-center",
        coverClass: "cover-red",
        image: "assets/image/kk9.jfif"
    },
    {
        id: "hb-left",
        positionClass: "hb-left",
        coverClass: "cover-space",
        image: "assets/image/im44.jfif"
    }
];

// صور الكتب المصغّرة — مخصصة للأكثر طلباً (المدار الأول)
const miniOrbitImages = {
    "mb-1": "assets/image/jja.jpeg",
    "mb-2": "assets/image/lkm.jpeg",
    "mb-3": "assets/image/ngm.jpeg"
};

// بطاقات المدار الأوسط (هدايا) بدون صور — بطابع بوكسات الهدايا وعلاماتها
const giftsOrbitCards = [
    {
        icon: "🎁",
        title: "هدايا",
        tag: "بوكس",
        bg: "linear-gradient(160deg, #172540 0%, #0b1324 100%)",
        border: "1px solid rgba(245, 196, 81, 0.5)",
        accentColor: "#f5c451",
        textColor: "#f8fafc",
        ribbonColor: "rgba(245, 196, 81, 0.22)"
    },
    {
        icon: "🎀",
        title: "هدايا",
        tag: "مميز",
        bg: "linear-gradient(155deg, #f7d06b 0%, #d49622 100%)",
        border: "1px solid rgba(255, 240, 190, 0.9)",
        accentColor: "#0c1426",
        textColor: "#0c1426",
        ribbonColor: "rgba(12, 20, 38, 0.14)"
    },
    {
        icon: "🎁",
        title: "هدايا",
        tag: "مختارة",
        bg: "linear-gradient(160deg, #1d2e4e 0%, #0d1629 100%)",
        border: "1px solid rgba(245, 196, 81, 0.65)",
        accentColor: "#ffd56b",
        textColor: "#ffffff",
        ribbonColor: "rgba(255, 213, 107, 0.2)"
    }
];

// بطاقات الخصومات المرتبة بدون صور (10%، 20%، 30%) بدل أغلفة الكتب
const discountOrbitCards = [
    {
        discount: "10%",
        label: "خصم",
        bg: "linear-gradient(160deg, #16233d 0%, #0c1426 100%)",
        border: "1px solid rgba(245, 196, 81, 0.45)",
        accentColor: "#f5c451",
        textColor: "#f8fafc"
    },
    {
        discount: "20%",
        label: "خصم",
        bg: "linear-gradient(155deg, #f7d06b 0%, #d99b26 100%)",
        border: "1px solid rgba(255, 236, 179, 0.85)",
        accentColor: "#0c1426",
        textColor: "#0c1426"
    },
    {
        discount: "30%",
        label: "خصم",
        bg: "linear-gradient(160deg, #1b2b4b 0%, #0d1629 100%)",
        border: "1px solid rgba(245, 196, 81, 0.65)",
        accentColor: "#ffd466",
        textColor: "#ffffff"
    }
];

function updateAuthButton() {
    const authBtn = document.getElementById("authNavBtn");
    if (!authBtn) return;

    const activeEmail = localStorage.getItem(ACTIVE_SESSION_STORAGE_KEY) || "";
    const users = JSON.parse(localStorage.getItem(USERS_DB_STORAGE_KEY) || "[]");
    const buyer = activeEmail
        ? users.find(u => u.email.toLowerCase() === activeEmail.toLowerCase())
        : null;

    if (buyer && buyer.fullName) {
        authBtn.textContent = `حسابي (${buyer.fullName})`;
        authBtn.href = "login.html";
    } else {
        authBtn.textContent = "تسجيل الدخول";
        authBtn.href = "login.html";
    }
}

function makeDisplayOnly(el) {
    if (!el) return;
    if (el.tagName === "A") {
        el.removeAttribute("href");
        el.removeAttribute("target");
    }
    el.style.setProperty("cursor", "default", "important");
    el.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
    });
}

function renderHeroOrbitBooks() {
    const orbitContainer =
        document.getElementById("heroBooksContainer") ||
        document.getElementById("heroOrbitBooks");
    if (!orbitContainer) return;

    orbitContainer.innerHTML = "";
    makeDisplayOnly(orbitContainer);

    // أبعاد متناسقة لكل بطاقة حتى تبقى داخل المدار وتظهر الحلقات الذهبية حولها
    const sizeByPosition = {
        "hb-left": { width: "92px", height: "132px" },
        "hb-center": { width: "106px", height: "152px" },
        "hb-right": { width: "92px", height: "132px" }
    };

    heroBooksData.forEach((book, index) => {
        const bookEl = document.createElement("div");
        bookEl.className = `hero-book ${book.positionClass}`;
        bookEl.setAttribute("aria-label", `غلاف كتاب ${index + 1}`);
        makeDisplayOnly(bookEl);

        const dims = sizeByPosition[book.positionClass] || { width: "98px", height: "140px" };
        bookEl.style.setProperty("width", dims.width, "important");
        bookEl.style.setProperty("height", dims.height, "important");
        bookEl.style.setProperty("flex", "0 0 auto", "important");

        const coverEl = document.createElement("div");
        coverEl.className = `book-cover ${book.coverClass}`;
        coverEl.style.setProperty("width", "100%", "important");
        coverEl.style.setProperty("height", "100%", "important");
        coverEl.style.setProperty("padding", "0", "important");
        coverEl.style.setProperty("overflow", "hidden", "important");
        coverEl.style.setProperty("border-radius", "10px", "important");
        coverEl.style.setProperty("box-shadow", "0 10px 25px rgba(0, 0, 0, 0.45)", "important");
        coverEl.style.setProperty("position", "relative", "important");

        const imgPath = book.image ? book.image.trim() : "";
        if (imgPath) {
            coverEl.classList.add("cover-image-only");
            coverEl.style.setProperty("background", "transparent", "important");

            const imgEl = document.createElement("img");
            imgEl.src = imgPath;
            imgEl.alt = `غلاف كتاب ${index + 1}`;
            imgEl.style.setProperty("width", "100%", "important");
            imgEl.style.setProperty("height", "100%", "important");
            imgEl.style.setProperty("object-fit", "cover", "important");
            imgEl.style.setProperty("display", "block", "important");

            imgEl.addEventListener("error", () => {
                console.error("تعذر تحميل الصورة من المسار:", imgPath);
            });

            coverEl.appendChild(imgEl);
        }

        bookEl.appendChild(coverEl);
        orbitContainer.appendChild(bookEl);
    });
}

function findOrbitCardContainer(group) {
    let curr = group.parentElement;
    for (let i = 0; i < 4 && curr && curr !== document.body; i++) {
        const miniGroupsCount = curr.querySelectorAll(".mini-books").length;
        if (miniGroupsCount === 1) {
            const hasLabel = Array.from(curr.querySelectorAll("h1, h2, h3, h4, button, a, span, p, div")).some(el => {
                if (el.contains(group)) return false;
                const t = (el.textContent || "").trim();
                return (
                    t === "الأكثر طلباً" ||
                    t === "الاكثر طلبا" ||
                    t === "أحدث الإصدارات" ||
                    t === "احدث الاصدارات" ||
                    t === "هدايا" ||
                    t === "خصومات"
                );
            });
            if (hasLabel) return curr;
        }
        curr = curr.parentElement;
    }
    return group.parentElement;
}

function renameMiddleOrbitToGifts(group) {
    const container = findOrbitCardContainer(group);
    if (!container) return;

    const candidates = container.querySelectorAll("h1, h2, h3, h4, button, a, span, p, div");
    candidates.forEach(node => {
        if (node.contains(group) || group.contains(node)) return;
        const txt = (node.textContent || "").trim();
        if (txt === "أحدث الإصدارات" || txt === "احدث الاصدارات") {
            node.textContent = "هدايا";
        }
        if (
            txt === "أحدث الإصدارات" ||
            txt === "احدث الاصدارات" ||
            txt === "هدايا" ||
            txt === "الأكثر طلباً" ||
            txt === "الاكثر طلبا" ||
            txt === "خصومات"
        ) {
            makeDisplayOnly(node);
        }
    });
}

function renderGiftsOrbitCards(group) {
    renameMiddleOrbitToGifts(group);

    const books = group.querySelectorAll(".m-book");
    books.forEach((el, idx) => {
        const cardData = giftsOrbitCards[idx % giftsOrbitCards.length];
        makeDisplayOnly(el);

        el.innerHTML = "";
        el.style.setProperty("background", cardData.bg, "important");
        el.style.setProperty("border", cardData.border, "important");
        el.style.setProperty("color", cardData.textColor, "important");
        el.style.setProperty("display", "flex", "important");
        el.style.setProperty("flex-direction", "column", "important");
        el.style.setProperty("align-items", "center", "important");
        el.style.setProperty("justify-content", "center", "important");
        el.style.setProperty("gap", "2px", "important");
        el.style.setProperty("padding", "4px", "important");
        el.style.setProperty("overflow", "hidden", "important");
        el.style.setProperty("position", "relative", "important");
        el.style.setProperty("text-align", "center", "important");

        const ribbonTop = document.createElement("span");
        ribbonTop.setAttribute("aria-hidden", "true");
        ribbonTop.style.setProperty("position", "absolute", "important");
        ribbonTop.style.setProperty("top", "0", "important");
        ribbonTop.style.setProperty("left", "50%", "important");
        ribbonTop.style.setProperty("transform", "translateX(-50%)", "important");
        ribbonTop.style.setProperty("width", "10px", "important");
        ribbonTop.style.setProperty("height", "100%", "important");
        ribbonTop.style.setProperty("background", cardData.ribbonColor, "important");
        ribbonTop.style.setProperty("pointer-events", "none", "important");

        const iconEl = document.createElement("span");
        iconEl.textContent = cardData.icon;
        iconEl.style.setProperty("font-size", "0.95rem", "important");
        iconEl.style.setProperty("line-height", "1.1", "important");
        iconEl.style.setProperty("position", "relative", "important");
        iconEl.style.setProperty("z-index", "1", "important");

        const titleEl = document.createElement("span");
        titleEl.textContent = cardData.title;
        titleEl.style.setProperty("font-weight", "800", "important");
        titleEl.style.setProperty("font-size", "0.74rem", "important");
        titleEl.style.setProperty("line-height", "1.15", "important");
        titleEl.style.setProperty("color", cardData.accentColor, "important");
        titleEl.style.setProperty("position", "relative", "important");
        titleEl.style.setProperty("z-index", "1", "important");

        const tagEl = document.createElement("span");
        tagEl.textContent = cardData.tag;
        tagEl.style.setProperty("font-weight", "600", "important");
        tagEl.style.setProperty("font-size", "0.62rem", "important");
        tagEl.style.setProperty("line-height", "1.1", "important");
        tagEl.style.setProperty("color", cardData.textColor, "important");
        tagEl.style.setProperty("position", "relative", "important");
        tagEl.style.setProperty("z-index", "1", "important");

        el.appendChild(ribbonTop);
        el.appendChild(iconEl);
        el.appendChild(titleEl);
        el.appendChild(tagEl);
    });
}

function renderDiscountOrbitCards(group) {
    const container = findOrbitCardContainer(group);
    if (container) {
        container.querySelectorAll("h1, h2, h3, h4, button, a, span, p, div").forEach(node => {
            if (node.contains(group) || group.contains(node)) return;
            const txt = (node.textContent || "").trim();
            if (txt === "خصومات") makeDisplayOnly(node);
        });
    }

    const books = group.querySelectorAll(".m-book");
    books.forEach((el, idx) => {
        const cardData = discountOrbitCards[idx % discountOrbitCards.length];
        makeDisplayOnly(el);

        el.innerHTML = "";
        el.style.setProperty("background", cardData.bg, "important");
        el.style.setProperty("border", cardData.border, "important");
        el.style.setProperty("color", cardData.textColor, "important");
        el.style.setProperty("display", "flex", "important");
        el.style.setProperty("flex-direction", "column", "important");
        el.style.setProperty("align-items", "center", "important");
        el.style.setProperty("justify-content", "center", "important");
        el.style.setProperty("gap", "2px", "important");
        el.style.setProperty("padding", "4px", "important");
        el.style.setProperty("overflow", "hidden", "important");
        el.style.setProperty("text-align", "center", "important");

        const pctEl = document.createElement("span");
        pctEl.textContent = cardData.discount;
        pctEl.style.setProperty("font-weight", "800", "important");
        pctEl.style.setProperty("font-size", "0.95rem", "important");
        pctEl.style.setProperty("line-height", "1.1", "important");
        pctEl.style.setProperty("color", cardData.accentColor, "important");

        const tagEl = document.createElement("span");
        tagEl.textContent = cardData.label;
        tagEl.style.setProperty("font-weight", "600", "important");
        tagEl.style.setProperty("font-size", "0.68rem", "important");
        tagEl.style.setProperty("line-height", "1.1", "important");
        tagEl.style.setProperty("color", cardData.textColor, "important");

        el.appendChild(pctEl);
        el.appendChild(tagEl);
    });
}

function applyMiniOrbitImages() {
    const allMiniGroups = Array.from(document.querySelectorAll(".mini-books"));

    // في الواجهة العربية (RTL)، الترتيب البصري من اليمين لليسار يبدأ بالأكثر طلباً ثم الوسط ثم الخصومات
    const orderedGroups = [...allMiniGroups].sort((a, b) => {
        const ra = a.getBoundingClientRect();
        const rb = b.getBoundingClientRect();
        if (Math.abs(ra.top - rb.top) > 20) return ra.top - rb.top;
        return rb.left - ra.left;
    });

    orderedGroups.forEach((group, idx) => {
        const container = findOrbitCardContainer(group);
        const containerText = container ? container.textContent || "" : "";

        const isDiscount =
            containerText.includes("خصومات") ||
            Boolean(group.closest('[class*="discount"], [id*="discount"], [data-section*="discount"]')) ||
            idx === orderedGroups.length - 1;

        const isMiddle =
            !isDiscount &&
            (containerText.includes("أحدث الإصدارات") ||
                containerText.includes("احدث الاصدارات") ||
                containerText.includes("هدايا") ||
                idx === 1);

        if (isDiscount) {
            renderDiscountOrbitCards(group);
            return;
        }

        if (isMiddle) {
            renderGiftsOrbitCards(group);
            return;
        }

        // المدار الأول (الأكثر طلباً): عرض صور الكتب للعرض فقط بدون انتقال
        if (container) {
            container.querySelectorAll("h1, h2, h3, h4, button, a, span, p, div").forEach(node => {
                if (node.contains(group) || group.contains(node)) return;
                const txt = (node.textContent || "").trim();
                if (txt === "الأكثر طلباً" || txt === "الاكثر طلبا") makeDisplayOnly(node);
            });
        }

        const books = group.querySelectorAll(".m-book");
        books.forEach(el => {
            makeDisplayOnly(el);
            const matchedClass = Object.keys(miniOrbitImages).find(cls => el.classList.contains(cls));
            const imgUrl = matchedClass && miniOrbitImages[matchedClass] ? miniOrbitImages[matchedClass].trim() : "";
            if (!imgUrl) return;

            el.setAttribute("data-orig-text", el.textContent.trim());
            el.textContent = "";
            el.style.setProperty("padding", "0", "important");
            el.style.setProperty("overflow", "hidden", "important");
            el.style.setProperty("background", "transparent", "important");
            el.style.setProperty("position", "relative", "important");

            const imgEl = document.createElement("img");
            imgEl.src = imgUrl;
            imgEl.alt = el.getAttribute("data-orig-text") || "غلاف كتاب";
            imgEl.style.setProperty("width", "100%", "important");
            imgEl.style.setProperty("height", "100%", "important");
            imgEl.style.setProperty("object-fit", "cover", "important");
            imgEl.style.setProperty("display", "block", "important");
            imgEl.style.setProperty("border-radius", "inherit", "important");

            imgEl.addEventListener("error", () => {
                console.error("تعذر تحميل صورة المدار المصغر من المسار:", imgUrl);
            });

            el.appendChild(imgEl);
        });
    });
}

function renderHeroVideo() {
    const sectionEl = document.getElementById("heroVideoSection");
    const videoEl = document.getElementById("mainHeroVideo");
    const sourceEl = document.getElementById("mainHeroVideoSource");
    const titleEl = document.getElementById("heroVideoTitle");
    const descEl = document.getElementById("heroVideoDesc");
    const noteEl = document.getElementById("videoStatusNote");

    if (!sectionEl) return;

    if (!HERO_VIDEO_CONFIG.enabled || !HERO_VIDEO_CONFIG.src) {
        sectionEl.style.display = "none";
        return;
    }

    sectionEl.style.display = "block";
    sectionEl.style.visibility = "visible";
    sectionEl.style.opacity = "1";

    if (titleEl && HERO_VIDEO_CONFIG.title) titleEl.textContent = HERO_VIDEO_CONFIG.title;

    if (descEl) {
        const cleanDesc = (HERO_VIDEO_CONFIG.desc || "").trim();
        descEl.textContent = cleanDesc;
        descEl.style.setProperty("display", cleanDesc ? "" : "none", "important");
    }

    if (videoEl) {
        if (sourceEl) {
            sourceEl.setAttribute("src", HERO_VIDEO_CONFIG.src);
        }
        videoEl.setAttribute("src", HERO_VIDEO_CONFIG.src);
        videoEl.load();

        videoEl.addEventListener("error", () => {
            console.error("تعذر تحميل أو تشغيل الفيديو من المسار:", HERO_VIDEO_CONFIG.src);
            if (noteEl) {
                noteEl.style.display = "block";
                noteEl.textContent = `تعذر تشغيل الفيديو (${HERO_VIDEO_CONFIG.src}). تأكدي من وجود الملف بنفس الاسم والامتداد أو شغّلي الصفحة عبر سيرفر محلي / استضافة.`;
            }
        });
    }
}

document.addEventListener("DOMContentLoaded", () => {
    updateAuthButton();
    renderHeroOrbitBooks();
    applyMiniOrbitImages();
    renderHeroVideo();

    const modal = document.getElementById("bookModal");
    const closeModalBtn = document.getElementById("closeModalBtn");

    if (closeModalBtn && modal) {
        closeModalBtn.addEventListener("click", () => {
            modal.classList.remove("active");
            modal.setAttribute("aria-hidden", "true");
        });

        modal.addEventListener("click", (e) => {
            if (e.target === modal) {
                modal.classList.remove("active");
                modal.setAttribute("aria-hidden", "true");
            }
        });
    }
});