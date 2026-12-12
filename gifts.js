const GIFTS_COVERS_KEY = "madar_gifts_covers";
const USERS_DB_STORAGE_KEY = "madar_users_accounts";
const ACTIVE_SESSION_STORAGE_KEY = "madar_active_buyer_email";

const giftsData = [
    {
        id: "bookmark",
        name: "فواصل",
        caption: "فواصل كتب أو لاصقات عملية تحفظ مكان القراءة وترافق القارئ في صفحاته.",
        price: "10,000 د.ع",
        groupNote: "تندرج ضمن هدايا الفاتورة الأساسية (10,000 د.ع)، وتُضمّ أيضاً إلى المجموعة المكتبية (دفتر + قلم + فاصل) بقيمة 60,000 د.ع وباقة جميع الهدايا بقيمة 100,000 د.ع.",
        svg: `
            <svg class="gift-shape-svg" viewBox="0 0 100 140">
                <rect x="28" y="16" width="44" height="92" rx="5" class="gift-shape-fill"></rect>
                <line x1="50" y1="108" x2="50" y2="128"></line>
                <circle cx="50" cy="131" r="4" class="gift-shape-fill"></circle>
            </svg>
        `
    },
    {
        id: "book-light",
        name: "إضاءة كتب",
        caption: "ضوء للقراءة يمنح إضاءة هادئة ومريحة للعين أثناء القراءة في الأجواء الخافتة أو الليلية.",
        price: "25,000 د.ع",
        groupNote: "تندرج ضمن هدايا القراءة المتوسطة (25,000 د.ع)، وتأتي أيضاً ضمن باقة جميع الهدايا بقيمة 100,000 د.ع.",
        svg: `
            <svg class="gift-shape-svg" viewBox="0 0 100 140">
                <rect x="22" y="20" width="56" height="84" rx="8" class="gift-shape-fill"></rect>
                <line x1="36" y1="42" x2="64" y2="42"></line>
                <line x1="36" y1="60" x2="64" y2="60"></line>
                <path d="M34 118 Q50 106 66 118"></path>
            </svg>
        `
    },
    {
        id: "pen",
        name: "قلم",
        caption: "قلم جيد للكتابة مخصص لتدوين الملاحظات والأفكار والفوائد أثناء المطالعة.",
        price: "15,000 د.ع",
        groupNote: "يندرج ضمن هدايا الكتابة والتدوين (15,000 د.ع)، ويدخل ضمن المجموعة المكتبية (دفتر + قلم + فاصل) بقيمة 60,000 د.ع وباقة جميع الهدايا بقيمة 100,000 د.ع.",
        svg: `
            <svg class="gift-shape-svg" viewBox="0 0 100 140">
                <path d="M50 16 L60 36 L60 104 L50 124 L40 104 L40 36 Z" class="gift-shape-fill"></path>
                <line x1="40" y1="44" x2="60" y2="44"></line>
                <line x1="50" y1="16" x2="50" y2="36"></line>
            </svg>
        `
    },
    {
        id: "quran",
        name: "قرآن",
        caption: "القرآن الكريم كهدية قيمة ومباركة تضفي سكينة ووقاراً لمقتنيها.",
        price: "35,000 د.ع",
        groupNote: "يندرج ضمن الهدايا الخاصة والمميزة (35,000 د.ع)، ويأتي أيضاً ضمن باقة جميع الهدايا بقيمة 100,000 د.ع.",
        svg: `
            <svg class="gift-shape-svg" viewBox="0 0 100 140">
                <path d="M50 32 C38 24 22 26 16 32 L16 110 C24 104 38 104 50 112 C62 104 76 104 84 110 L84 32 C78 26 62 24 50 32 Z" class="gift-shape-fill"></path>
                <line x1="50" y1="32" x2="50" y2="112"></line>
            </svg>
        `
    },
    {
        id: "notebook",
        name: "نوت دفتر",
        caption: "دفتر ملاحظات أنيق لتسجيل الملخصات والخواطر والخطط اليومية.",
        price: "15,000 د.ع",
        groupNote: "يندرج ضمن هدايا الكتابة والتدوين (15,000 د.ع)، ويدخل ضمن هدايا المجموعات والحقائب (حقيبة قماشية للكتب أو مجموعة مكتبية: دفتر + قلم + فاصل) بقيمة 60,000 د.ع وباقة جميع الهدايا بقيمة 100,000 د.ع.",
        svg: `
            <svg class="gift-shape-svg" viewBox="0 0 100 140">
                <rect x="22" y="20" width="56" height="100" rx="6" class="gift-shape-fill"></rect>
                <line x1="34" y1="44" x2="66" y2="44"></line>
                <line x1="34" y1="64" x2="66" y2="64"></line>
                <line x1="34" y1="84" x2="56" y2="84"></line>
            </svg>
        `
    }
];

function getSavedGiftCovers() {
    const raw = localStorage.getItem(GIFTS_COVERS_KEY);
    return raw ? JSON.parse(raw) : [];
}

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

document.addEventListener("DOMContentLoaded", () => {
    updateAuthButton();

    const giftsGridEl = document.getElementById("giftsGrid");
    const captionPanelEl = document.getElementById("giftCaptionPanel");
    const captionTitleEl = document.getElementById("captionGiftTitle");
    const captionDescEl = document.getElementById("captionGiftDesc");
    const captionPriceEl = document.getElementById("captionGiftPrice");
    const captionGroupEl = document.getElementById("captionGiftGroup");
    const closeCaptionBtn = document.getElementById("closeCaptionBtn");

    let selectedGiftId = null;

    function renderGifts() {
        giftsGridEl.innerHTML = "";
        const savedCovers = getSavedGiftCovers();

        giftsData.forEach(gift => {
            const matchedCover = savedCovers.find(item => item.id === gift.id);
            const visualContent = matchedCover && matchedCover.imageUrl
                ? `<img src="${matchedCover.imageUrl}" alt="${gift.name}" class="gift-uploaded-img">`
                : gift.svg;

            const col = document.createElement("div");
            col.className = "gift-column";
            col.dataset.id = gift.id;

            col.innerHTML = `
                <div class="gift-vertical-box">
                    ${visualContent}
                </div>
                <button type="button" class="gift-name-btn" data-id="${gift.id}">
                    ${gift.name}
                </button>
            `;

            const nameBtn = col.querySelector(".gift-name-btn");
            nameBtn.addEventListener("click", () => {
                if (selectedGiftId === gift.id) {
                    closeCaption();
                    return;
                }
                selectedGiftId = gift.id;
                updateSelectedGift();
                showCaption(gift);
            });

            giftsGridEl.appendChild(col);
        });
    }

    function updateSelectedGift() {
        const cols = giftsGridEl.querySelectorAll(".gift-column");
        cols.forEach(col => {
            col.classList.toggle("selected", col.dataset.id === selectedGiftId);
        });
    }

    function showCaption(gift) {
        captionTitleEl.textContent = gift.name;
        captionDescEl.textContent = gift.caption;
        captionPriceEl.textContent = gift.price;
        captionGroupEl.textContent = gift.groupNote;
        captionPanelEl.classList.add("active");
        captionPanelEl.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }

    function closeCaption() {
        selectedGiftId = null;
        updateSelectedGift();
        captionPanelEl.classList.remove("active");
    }

    closeCaptionBtn.addEventListener("click", closeCaption);
    renderGifts();
});