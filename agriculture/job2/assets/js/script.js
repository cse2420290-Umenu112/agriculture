// ================= YEAR =================

document.addEventListener("DOMContentLoaded", function () {

    const yearElement = document.querySelector("footer small");

    if (yearElement) {
        const currentYear = new Date().getFullYear();
        yearElement.innerHTML =
            `&copy; ${currentYear} AgriHub. All Rights Reserved.`;
    }

})
// ================= LIVE DATE & TIME =================

function updateDateTime() {
    const now = new Date();

    const dateOptions = {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric"
    };

    const date = now.toLocaleDateString("en-US", dateOptions);
    const time = now.toLocaleTimeString("en-US");

    const dateElement = document.getElementById("liveDate");
    const timeElement = document.getElementById("liveTime");

    if (dateElement && timeElement) {
        dateElement.textContent = date;
        timeElement.textContent = time;
    }
}

updateDateTime();

setInterval(updateDateTime, 1000);