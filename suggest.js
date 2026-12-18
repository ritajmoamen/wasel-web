import { db } from "./firebase-config.js";
import { collection, addDoc, serverTimestamp }
    from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

const suggestionForm = document.getElementById("suggestPlaceForm");
const newPlaceName = document.getElementById("newPlaceName");
const newPlaceCategory = document.getElementById("newPlaceCategory");
const newPlaceGovernorate = document.getElementById("newPlaceGovernorate");
const newPlaceCity = document.getElementById("newPlaceCity");
const newPlaceAddress = document.getElementById("newPlaceAddress");
const suggestionMessage = document.getElementById("suggestionMessage");

governorates.forEach(governorate => {
    const option = document.createElement("option");
    option.value = governorate;
    option.textContent = governorate;
    newPlaceGovernorate.appendChild(option);
});

suggestionForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    try {
        await addDoc(collection(db, "suggestions"), {
            name: newPlaceName.value.trim(),
            category: newPlaceCategory.value,
            governorate: newPlaceGovernorate.value,
            city: newPlaceCity.value.trim(),
            address: newPlaceAddress.value.trim(),
            status: "pending",
            submittedAt: serverTimestamp()
        });

        suggestionMessage.textContent =
            "تم استلام اقتراحك بنجاح، وهو الآن في انتظار المراجعة.";
        suggestionForm.reset();
    } catch (error) {
        console.error(error);
        suggestionMessage.textContent =
            "حدث خطأ أثناء الإرسال، حاولي مرة أخرى.";
    }
});