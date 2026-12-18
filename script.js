// =================================
// designed by: Ritaj Moamen - Mohamed Moamen .
// WASEL | Search Engine
// محرك البحث
// =================================

const searchInput = document.getElementById("placeSearch");
const categoryFilter = document.getElementById("categoryFilter");
const governorateFilter = document.getElementById("governorateFilter");
const searchButton = document.getElementById("searchButton");
const resultsContainer = document.getElementById("results");

// إضافة المحافظات تلقائياً
governorates.forEach(governorate => {

    const option = document.createElement("option");

    option.value = governorate;
    option.textContent = governorate;

    governorateFilter.appendChild(option);

});


// عرض الأماكن
// =================================
// WASEL | Place Accessibility Cards
// بطاقات تفاصيل الأماكن
// =================================

function getAccessibilityStatus(value) {

    const statuses = {
        yes: "متاح",
        no: "غير متاح",
        unknown: "لم يتم التأكد"
    };

    return statuses[value] || "لم يتم التأكد";
}


function displayPlaces(list) {

    resultsContainer.innerHTML = "";
    if (typeof updateMap === "function") {
        updateMap(list);
    }
    if (list.length === 0) {

        const message = document.createElement("p");

        message.className = "empty-message";

        message.textContent =
            "لا توجد أماكن مسجلة تطابق بحثك حالياً.";

        resultsContainer.appendChild(message);

        return;
    }

    list.forEach(place => {

        const card = document.createElement("div");

        card.className = "place-card";
        const icons = { hospital: "🏥", school: "🏫", restaurant: "🍽️" };

        const name = document.createElement("h3");

        const icon = document.createElement("span");
        icon.textContent = (icons[place.category] || "📍") + " ";
        icon.setAttribute("aria-hidden", "true");

        name.append(icon, place.name);
        const city = document.createElement("p");
        city.textContent = "المدينة: " + place.city;

        const governorate = document.createElement("p");
        governorate.textContent =
            "المحافظة: " + place.governorate;

        const accessibilityTitle = document.createElement("h4");
        accessibilityTitle.textContent = "معلومات إمكانية الوصول";

        const features = [
            ["مدخل مناسب للكراسي المتحركة", "wheelchairEntrance"],
            ["مصعد", "elevator"],
            ["حمام مهيأ", "accessibleToilet"],
            ["وسائل مساعدة للمكفوفين", "brailleSupport"],
            ["وسائل تواصل للصم وضعاف السمع", "signLanguageSupport"]
        ];

        const featureList = document.createElement("ul");

        features.forEach(([label, key]) => {

            const item = document.createElement("li");

            const value = place.accessibility?.[key] || "unknown";

            item.textContent =
                label + ": " + getAccessibilityStatus(value);

            featureList.appendChild(item);

        });

        const verification = document.createElement("p");

        verification.textContent =
            place.verification?.status === "verified"
                ? "حالة البيانات: تم التحقق"
                : "حالة البيانات: لم يتم التحقق بعد";

        card.append(
            name,
            city,
            governorate,
            accessibilityTitle,
            featureList,
            verification
        );
        const speakButton = document.createElement("button");
        speakButton.type = "button";
        speakButton.className = "speak-button";
        speakButton.textContent = "🔊 استمع";
        speakButton.setAttribute("aria-label", "استمع إلى معلومات " + place.name);

        speakButton.addEventListener("click", () => {

            if (!("speechSynthesis" in window)) {
                speakButton.textContent = "القراءة الصوتية غير مدعومة";
                return;
            }

            if (window.speechSynthesis.speaking) {
                window.speechSynthesis.cancel();
                return;
            }

            let text = place.name + ". " + place.city + "، " + place.governorate + ". ";

            features.forEach(([label, key]) => {
                const value = place.accessibility?.[key] || "unknown";
                text += label + ": " + getAccessibilityStatus(value) + ". ";
            });

            text += place.verification?.status === "verified"
                ? "تم التحقق من البيانات."
                : "لم يتم التحقق من البيانات بعد.";
            const hasArabicVoice = window.speechSynthesis
                .getVoices()
                .some(voice => voice.lang.startsWith("ar"));

            if (!hasArabicVoice) {
                alert("لا يتوفر صوت عربي على هذا الجهاز. جرّب متصفح Microsoft Edge أو الهاتف المحمول.");
                return;
            }
            const speech = new SpeechSynthesisUtterance(text);
            speech.lang = "ar";
            speech.rate = 0.9;
            window.speechSynthesis.speak(speech);
        });

        card.appendChild(speakButton);

        resultsContainer.appendChild(card);

    });

}


// البحث والتصفية
function searchPlaces() {

    const searchText =
        searchInput.value.trim().toLowerCase();

    const selectedCategory =
        categoryFilter.value;

    const selectedGovernorate =
        governorateFilter.value;

    const filteredPlaces = places.filter(place => {

        const matchesSearch =
            place.name.toLowerCase().includes(searchText) ||
            place.city.toLowerCase().includes(searchText);

        const matchesCategory =
            selectedCategory === "all" ||
            place.category === selectedCategory;

        const matchesGovernorate =
            selectedGovernorate === "all" ||
            place.governorate === selectedGovernorate;

        return matchesSearch &&
            matchesCategory &&
            matchesGovernorate;

    });

    displayPlaces(filteredPlaces);

}


// تشغيل البحث
searchButton.addEventListener("click", searchPlaces);

searchInput.addEventListener("input", searchPlaces);

categoryFilter.addEventListener("change", searchPlaces);

governorateFilter.addEventListener("change", searchPlaces);


// =================================
// WASEL | Map
// الخريطة
// =================================

const map = L.map("map").setView([28.0871, 30.7618], 10
);

L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: "&copy; OpenStreetMap"
}).addTo(map);

const markersLayer = L.layerGroup().addTo(map);

function updateMap(list) {

    markersLayer.clearLayers();

    list.forEach(place => {

        const lat = place.location?.latitude;
        const lng = place.location?.longitude;

        if (lat === null || lat === undefined ||
            lng === null || lng === undefined) {
            return;
        }

        const popup = document.createElement("div");

        const title = document.createElement("strong");
        title.textContent = place.name;

        const address = document.createElement("p");
        address.textContent = place.address;

        const link = document.createElement("a");
        link.href =
            "https://www.google.com/maps?q=" + lat + "," + lng;
        link.target = "_blank";
        link.rel = "noopener";
        link.textContent = "افتح في خرائط جوجل";

        popup.append(title, address, link);

        L.marker([lat, lng])
            .bindPopup(popup)
            .addTo(markersLayer);

    });

}

updateMap(places);
// عرض النتائج عند فتح الموقع
displayPlaces(places);