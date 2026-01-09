let balance = 0;
let transactions = [];
let notifications = [];
let userPIN = "";

/* LOGIN */
function login() {
    const user = document.getElementById("username").value;
    const pin = document.getElementById("loginPassword").value;

    if (user === "" || pin === "") {
        alert("Enter username and PIN");
        return;
    }

    userPIN = pin;
    localStorage.setItem("neobankUser", user);
    localStorage.setItem("neobankPIN", pin);

    setUserUI(user);
    showDashboard();
}

/* SESSION */
window.onload = function () {
    const savedUser = localStorage.getItem("neobankUser");
    const savedPin = localStorage.getItem("neobankPIN");

    if (savedUser && savedPin) {
        userPIN = savedPin;
        setUserUI(savedUser);
        showDashboard();
    }

    loadAvatar();
    loadTheme();
};

/* USER UI */
function setUserUI(user) {
    document.getElementById("user").innerText = user;
    document.getElementById("profileName").innerText = user;
    document.getElementById("profileUsername").innerText = user;
    document.getElementById("editUsername").value = user;
}

/* PROFILE MENU */
function toggleProfileMenu() {
    const menu = document.getElementById("profileMenu");
    menu.style.display = menu.style.display === "block" ? "none" : "block";
}

/* LOGOUT */
function logout() {
    localStorage.clear();
    location.reload();
}

/* NAVIGATION */
function showDashboard() {
    document.getElementById("loginPage").style.display = "none";
    document.getElementById("dashboard").style.display = "block";
    document.getElementById("bottomNav").style.display = "flex";
    showHome();
}

function showHome() {
    hideAll();
    document.getElementById("addBox").style.display = "block";
}

function showAdd() {
    hideAll();
    document.getElementById("addBox").style.display = "block";
}

function showTransfer() {
    hideAll();
    document.getElementById("transferBox").style.display = "block";
}

function showHistory() {
    hideAll();
    document.getElementById("historyBox").style.display = "block";
}

function showStore() {
    hideAll();
    document.getElementById("storeBox").style.display = "block";
    loadStoreProducts();
}

function showProfile() {
    hideAll();
    document.getElementById("profileBox").style.display = "block";
    document.getElementById("profileMenu").style.display = "none";
}

function showEditProfile() {
    hideAll();
    document.getElementById("editProfileBox").style.display = "block";
    document.getElementById("profileMenu").style.display = "none";
}

function showChangePin() {
    hideAll();
    document.getElementById("changePinBox").style.display = "block";
    document.getElementById("profileMenu").style.display = "none";
}

function showNotifications() {
    hideAll();
    document.getElementById("notificationsBox").style.display = "block";
}

function showSettings() {
    hideAll();
    document.getElementById("settingsBox").style.display = "block";
    document.getElementById("profileMenu").style.display = "none";
}

function hideAll() {
    document.getElementById("addBox").style.display = "none";
    document.getElementById("transferBox").style.display = "none";
    document.getElementById("historyBox").style.display = "none";
    document.getElementById("storeBox").style.display = "none";
    document.getElementById("profileBox").style.display = "none";
    document.getElementById("editProfileBox").style.display = "none";
    document.getElementById("changePinBox").style.display = "none";
    document.getElementById("notificationsBox").style.display = "none";
    document.getElementById("settingsBox").style.display = "none";
}

/* EDIT PROFILE */
function saveProfile() {
    const newName = document.getElementById("editUsername").value;
    if (newName === "") {
        alert("Username cannot be empty");
        return;
    }

    localStorage.setItem("neobankUser", newName);
    setUserUI(newName);
    alert("Profile updated");
    showProfile();
}

/* CHANGE PIN */
function changePin() {
    const oldPin = document.getElementById("oldPin").value;
    const newPin = document.getElementById("newPin").value;
    const confirmPin = document.getElementById("confirmPin").value;

    if (oldPin !== userPIN) {
        alert("Old PIN incorrect");
        return;
    }

    if (newPin === "" || newPin !== confirmPin) {
        alert("New PIN mismatch");
        return;
    }

    userPIN = newPin;
    localStorage.setItem("neobankPIN", newPin);
    alert("PIN changed successfully");
    showProfile();
}

/* AVATAR */
function uploadAvatar() {
    const file = document.getElementById("avatarInput").files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = function (e) {
        const imgData = e.target.result;
        document.getElementById("avatarImg").src = imgData;
        document.getElementById("previewAvatar").src = imgData;
        localStorage.setItem("neobankAvatar", imgData);
    };
    reader.readAsDataURL(file);
}

function loadAvatar() {
    const saved = localStorage.getItem("neobankAvatar");
    const defaultImg = "https://i.ibb.co/2kR7QpC/user.png";
    document.getElementById("avatarImg").src = saved || defaultImg;
    document.getElementById("previewAvatar").src = saved || defaultImg;
}

/* THEME */
function toggleTheme() {
    document.body.classList.toggle("light-mode");
    const isLight = document.body.classList.contains("light-mode");
    localStorage.setItem("neobankTheme", isLight ? "light" : "dark");

    const icon = document.getElementById("themeToggle");
    icon.className = isLight ? "fa-solid fa-sun" : "fa-solid fa-moon";
}

function loadTheme() {
    const saved = localStorage.getItem("neobankTheme");
    if (saved === "light") {
        document.body.classList.add("light-mode");
        document.getElementById("themeToggle").className = "fa-solid fa-sun";
    }
}

/* MONEY */
function addMoney() {
    const amt = Number(document.getElementById("addAmount").value);
    if (!amt) {
        alert("Enter amount");
        return;
    }
    balance += amt;
    transactions.push(`+ ₹${amt} added`);
    notifications.push(`₹${amt} added to your account`);
    updateUI();
}

function secureTransfer() {
    const enteredPin = prompt("Enter PIN:");
    if (enteredPin !== userPIN) {
        alert("Wrong PIN");
        return;
    }
    transferMoney();
}

function transferMoney() {
    const user = document.getElementById("toUser").value;
    const amt = Number(document.getElementById("transferAmount").value);

    if (user === "" || !amt) {
        alert("Fill all fields");
        return;
    }

    if (amt > balance) {
        alert("Insufficient balance");
        return;
    }

    balance -= amt;
    transactions.push(`- ₹${amt} sent to ${user}`);
    notifications.push(`₹${amt} sent to ${user}`);
    updateUI();
}

/* UPDATE UI */
function updateUI() {
    document.getElementById("balance").innerText = balance;

    const list = document.getElementById("history");
    list.innerHTML = "";
    transactions.forEach(t => {
        const li = document.createElement("li");
        li.innerText = t;
        list.appendChild(li);
    });

    const notifList = document.getElementById("notificationsList");
    notifList.innerHTML = "";
    notifications.forEach(n => {
        const li = document.createElement("li");
        li.innerText = n;
        notifList.appendChild(li);
    });
}

/* SHARE */
function shareTransactions() {
    if (transactions.length === 0) {
        alert("No transactions to share");
        return;
    }

    let text = "📋 NeoBank Transactions\n\n";
    transactions.forEach((t, i) => {
        text += `${i + 1}. ${t}\n`;
    });

    if (navigator.share) {
        navigator.share({
            title: "My NeoBank Transactions",
            text: text
        });
    } else {
        alert("Sharing not supported on this browser");
    }
}

/* SETTINGS */
function clearAllData() {
    if (confirm("Clear all data?")) {
        localStorage.clear();
        location.reload();
    }
}

/* ================== STORE API ================== */

async function loadStoreProducts() {
    const res = await fetch("https://fakestoreapi.com/products");
    const products = await res.json();

    const container = document.getElementById("storeProducts");
    container.innerHTML = "";

    products.slice(0, 6).forEach(p => {
        const priceINR = Math.round(p.price * 80);

        const div = document.createElement("div");
        div.className = "product-card";

        div.innerHTML = `
      <img src="${p.image}">
      <p>${p.title.substring(0, 20)}...</p>
      <p>₹ ${priceINR}</p>
      <button onclick="buyProduct(${priceINR}, '${p.title.replace(/'/g, "")}')">Buy</button>
    `;

        container.appendChild(div);
    });
}

function buyProduct(price, title) {
    if (price > balance) {
        alert("❌ Insufficient balance");
        return;
    }

    const confirmBuy = confirm(`Buy "${title}" for ₹${price}?`);
    if (!confirmBuy) return;

    balance -= price;
    transactions.push(`- ₹${price} spent on ${title}`);
    notifications.push(`You purchased ${title} for ₹${price}`);
    updateUI();
    alert("✅ Purchase successful");
}
