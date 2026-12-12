const USERS_DB_STORAGE_KEY = "madar_users_accounts";
const ACTIVE_SESSION_STORAGE_KEY = "madar_active_buyer_email";

const teamMembers = [
    {
        id: "sahar",
        name: "سحر حسين",
        role: "مديرة المكتبة والمسؤولة عن إدارة كامل المكتبة"
    },
    {
        id: "shather",
        name: "شذر محمد",
        role: "مسؤولة الرد على الطلبات ومتابعة استفسارات القرّاء"
    },
    {
        id: "zainab",
        name: "زينب علي",
        role: "مسؤولة تجهيز الطلبات وتغليف الكتب والهدايا"
    },
    {
        id: "zahraa-t",
        name: "زهراء توفيق",
        role: "أمينة المكتبة المسؤولة عن توصيل الكتب"
    },
    {
        id: "zahraa-sh",
        name: "زهراء شهاب",
        role: "مسؤولة تنظيم الأقسام وتصنيف الكتب"
    },
    {
        id: "zahraa-s",
        name: "زهراء سوادي",
        role: "مسؤولة الهدايا والفواتير والعروض الخاصة"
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

document.addEventListener("DOMContentLoaded", () => {
    updateAuthButton();

    const teamGridEl = document.getElementById("teamGrid");
    const contactPanelEl = document.getElementById("contactBoxPanel");
    const selectedTitleEl = document.getElementById("selectedMemberTitle");
    const selectedRoleEl = document.getElementById("selectedMemberRole");
    const closePanelBtn = document.getElementById("closeContactPanel");
    const contactFormEl = document.getElementById("directContactForm");
    const statusNoteEl = document.getElementById("formStatusNote");

    let activeMember = null;

    function renderTeam() {
        teamGridEl.innerHTML = "";

        teamMembers.forEach(member => {
            const card = document.createElement("div");
            card.className = "member-card";
            card.dataset.id = member.id;
            card.setAttribute("role", "button");
            card.setAttribute("tabindex", "0");

            card.innerHTML = `
                <div class="member-name">${member.name}</div>
                <div class="member-role">${member.role}</div>
                <span class="member-action-hint">اضغط للتواصل</span>
            `;

            const selectHandler = () => {
                activeMember = member;
                statusNoteEl.textContent = "";
                teamGridEl.querySelectorAll(".member-card").forEach(el => {
                    el.classList.toggle("selected", el.dataset.id === member.id);
                });
                selectedTitleEl.textContent = `التواصل مع: ${member.name}`;
                selectedRoleEl.textContent = member.role;
                contactPanelEl.classList.add("active");
                contactPanelEl.scrollIntoView({ behavior: "smooth", block: "nearest" });
            };

            card.addEventListener("click", selectHandler);
            card.addEventListener("keydown", (e) => {
                if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    selectHandler();
                }
            });

            teamGridEl.appendChild(card);
        });
    }

    closePanelBtn.addEventListener("click", () => {
        activeMember = null;
        contactPanelEl.classList.remove("active");
        teamGridEl.querySelectorAll(".member-card").forEach(el => el.classList.remove("selected"));
    });

    contactFormEl.addEventListener("submit", (e) => {
        e.preventDefault();
        if (!activeMember) return;
        const nameVal = document.getElementById("senderName").value.trim();
        statusNoteEl.textContent = `تم تجهيز رسالتك إلى (${activeMember.name} — ${activeMember.role}) باسم ${nameVal}.`;
        contactFormEl.reset();
    });

    renderTeam();
});