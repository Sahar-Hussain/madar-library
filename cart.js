function parsePriceNumber(priceStr) {
    if (!priceStr) return 0;
    const digits = String(priceStr).replace(/[^\d]/g, "");
    return digits ? parseInt(digits, 10) : 0;
}

function formatIQD(amount) {
    return `${Number(amount || 0).toLocaleString("en-US")} د.ع`;
}

function getCurrentActiveEmail() {
    return localStorage.getItem("madar_active_buyer_email") || "";
}

function getCurrentCartKey() {
    const email = getCurrentActiveEmail();
    return `madar_cart_${email ? email.toLowerCase() : "guest"}`;
}

function getCurrentOrdersKey() {
    const email = getCurrentActiveEmail();
    return `madar_orders_${email ? email.toLowerCase() : "guest"}`;
}

function getCartItems() {
    const raw = localStorage.getItem(getCurrentCartKey());
    return raw ? JSON.parse(raw) : [];
}

function saveCartItems(items) {
    localStorage.setItem(getCurrentCartKey(), JSON.stringify(items));
}

function changeCartQty(index, delta) {
    const cart = getCartItems();
    if (!cart[index]) return;

    cart[index].qty += delta;
    if (cart[index].qty <= 0) {
        cart.splice(index, 1);
    }

    saveCartItems(cart);
    renderCartUI();
}

function renderCartUI() {
    const listEl = document.getElementById("cartItemsList");
    const totalEl = document.getElementById("cartTotalPrice");
    const badgeEl = document.getElementById("cartCountBadge");
    if (!listEl || !totalEl || !badgeEl) return;

    const activeEmail = getCurrentActiveEmail();
    const cart = getCartItems();
    listEl.innerHTML = "";

    let totalAmount = 0;
    let totalBooksCount = 0;

    if (!activeEmail) {
        listEl.innerHTML = `<p class="empty-cart-note">سجّل دخولك أو أنشئ حساباً لعرض سلتك الخاصة وحفظ مشترياتك.</p>`;
    } else if (cart.length === 0) {
        listEl.innerHTML = `<p class="empty-cart-note">السلة فارغة حالياً. يمكنك إضافة كتب من صفحة الأقسام.</p>`;
    } else {
        cart.forEach((item, idx) => {
            const lineTotal = item.unitPrice * item.qty;
            totalAmount += lineTotal;
            totalBooksCount += item.qty;

            const row = document.createElement("div");
            row.className = "cart-item-row";
            row.innerHTML = `
                <div class="cart-item-info">
                    <strong>${item.title}</strong>
                    <span>المؤلف: ${item.author} — سعر النسخة: ${formatIQD(item.unitPrice)}</span>
                </div>
                <div class="cart-item-controls">
                    <button type="button" class="qty-btn" data-action="dec" data-idx="${idx}">-</button>
                    <span class="qty-val">${item.qty}</span>
                    <button type="button" class="qty-btn" data-action="inc" data-idx="${idx}">+</button>
                    <strong class="line-total">${formatIQD(lineTotal)}</strong>
                </div>
            `;
            listEl.appendChild(row);
        });

        listEl.querySelectorAll(".qty-btn").forEach(btn => {
            btn.addEventListener("click", () => {
                const idx = Number(btn.dataset.idx);
                const delta = btn.dataset.action === "inc" ? 1 : -1;
                changeCartQty(idx, delta);
            });
        });
    }

    totalEl.textContent = formatIQD(totalAmount);
    badgeEl.textContent = `${totalBooksCount} كتب`;
    renderOrdersHistory();
}

function renderOrdersHistory() {
    const historyEl = document.getElementById("ordersHistoryList");
    if (!historyEl) return;

    const activeEmail = getCurrentActiveEmail();
    if (!activeEmail) {
        historyEl.innerHTML = `<p class="empty-cart-note">سجل المشتريات يظهر بعد تسجيل الدخول.</p>`;
        return;
    }

    const orders = JSON.parse(localStorage.getItem(getCurrentOrdersKey()) || "[]");
    historyEl.innerHTML = "";

    if (orders.length === 0) {
        historyEl.innerHTML = `<p class="empty-cart-note">لا توجد طلبات مكتملة لهذا الحساب حتى الآن.</p>`;
        return;
    }

    orders.slice().reverse().forEach(order => {
        const titles = order.items.map(i => `${i.title} (×${i.qty})`).join("، ");
        const card = document.createElement("div");
        card.className = "order-history-card";
        card.innerHTML = `
            <div><strong>الكتب المشتراة:</strong> ${titles}</div>
            <div><strong>المبلغ الإجمالي:</strong> ${formatIQD(order.total)} | <strong>التاريخ:</strong> ${order.date}</div>
        `;
        historyEl.appendChild(card);
    });
}

document.addEventListener("DOMContentLoaded", () => {
    renderCartUI();

    const checkoutBtn = document.getElementById("checkoutBtn");
    const checkoutMsg = document.getElementById("checkoutMessage");
    if (checkoutBtn && checkoutMsg) {
        checkoutBtn.addEventListener("click", () => {
            const activeEmail = getCurrentActiveEmail();
            const cart = getCartItems();

            if (!activeEmail) {
                checkoutMsg.style.color = "#fca5a5";
                checkoutMsg.textContent = "يرجى تسجيل الدخول بحسابك أولاً لتأكيد الطلب.";
                return;
            }

            if (cart.length === 0) {
                checkoutMsg.style.color = "#fca5a5";
                checkoutMsg.textContent = "السلة فارغة! أضف كتاباً واحداً على الأقل قبل تأكيد الطلب.";
                return;
            }

            const total = cart.reduce((sum, i) => sum + (i.unitPrice * i.qty), 0);
            const orders = JSON.parse(localStorage.getItem(getCurrentOrdersKey()) || "[]");
            orders.push({
                id: Date.now(),
                buyerEmail: activeEmail,
                items: cart,
                total: total,
                date: new Date().toLocaleDateString("ar-IQ")
            });

            localStorage.setItem(getCurrentOrdersKey(), JSON.stringify(orders));
            saveCartItems([]);
            renderCartUI();

            checkoutMsg.style.color = "#86efac";
            checkoutMsg.textContent = `تم تأكيد طلبك بنجاح! إجمالي الفاتورة: ${formatIQD(total)}.`;
        });
    }
});