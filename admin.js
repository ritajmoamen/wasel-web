import { db } from "./firebase-config.js";
import { getAuth, signInWithEmailAndPassword, signOut, onAuthStateChanged }
    from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";
import { collection, getDocs, doc, updateDoc, query, where }
    from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

const auth = getAuth();

const loginSection = document.getElementById("loginSection");
const dashboard = document.getElementById("dashboard");
const loginForm = document.getElementById("loginForm");
const loginError = document.getElementById("loginError");
const logoutButton = document.getElementById("logoutButton");
const container = document.getElementById("adminSuggestions");
const countEl = document.getElementById("pendingCount");

loginForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    loginError.textContent = "";

    try {
        await signInWithEmailAndPassword(
            auth,
            document.getElementById("adminEmail").value,
            document.getElementById("adminPassword").value
        );
    } catch (error) {
        loginError.textContent = "الإيميل أو كلمة السر غير صحيحة.";
    }
});

logoutButton.addEventListener("click", () => signOut(auth));

onAuthStateChanged(auth, (user) => {
    if (user) {
        loginSection.style.display = "none";
        dashboard.style.display = "block";
        loadSuggestions();
    } else {
        loginSection.style.display = "block";
        dashboard.style.display = "none";
    }
});

async function loadSuggestions() {
    container.textContent = "جاري التحميل...";

    try {
        const q = query(
            collection(db, "suggestions"),
            where("status", "==", "pending")
        );
        const snapshot = await getDocs(q);

        countEl.textContent = snapshot.size;
        container.innerHTML = "";

        if (snapshot.empty) {
            container.textContent = "لا توجد اقتراحات معلقة حاليًا.";
            return;
        }

        snapshot.forEach((docSnap) => {
            const item = docSnap.data();

            const card = document.createElement("article");
            card.className = "place-card";

            const title = document.createElement("h3");
            title.textContent = item.name;

            const city = document.createElement("p");
            city.textContent = item.city + " - " + item.governorate;

            const address = document.createElement("p");
            address.textContent = item.address;

            const approve = document.createElement("button");
            approve.textContent = "اعتماد";
            approve.className = "primary-button";
            approve.onclick = () => updateStatus(docSnap.id, "approved");

            const reject = document.createElement("button");
            reject.textContent = "رفض";
            reject.onclick = () => updateStatus(docSnap.id, "rejected");

            card.append(title, city, address, approve, reject);
            container.appendChild(card);
        });
    } catch (error) {
        console.error(error);
        container.textContent = "حدث خطأ أثناء تحميل الاقتراحات.";
    }
}

async function updateStatus(id, status) {
    await updateDoc(doc(db, "suggestions", id), { status });
    loadSuggestions();
}