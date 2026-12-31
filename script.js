
/* =====================================
   NEW YEAR SURPRISE
   Countdown & Website Unlock System
===================================== */

/* =====================================
   1. WEBSITE SETTINGS
===================================== */

const CONFIG = {

    // Set your website opening date and time here
    // Format: YYYY-MM-DDTHH:MM:SS+05:30

    unlockDate: "2027-01-01T00:00:00+05:30",

    // Keep true while testing
    // Set false before the final launch

    testMode: true

};


/* =====================================
   2. GET WEBSITE ELEMENTS
===================================== */

const countdownSection =
    document.getElementById("countdown-section");

const heroSection =
    document.getElementById("hero-section");

const notebookSection =
    document.getElementById("notebook-section");

const finalSection =
    document.getElementById("final-section");


/* =====================================
   3. COUNTDOWN SETTINGS
===================================== */

const targetTime = new Date(CONFIG.unlockDate).getTime();

let websiteUnlocked = false;


/* =====================================
   4. UPDATE COUNTDOWN
===================================== */

function updateCountdown() {

    const currentTime = Date.now();

    const difference = targetTime - currentTime;

    // Check if countdown is complete

    if (difference <= 0) {

        unlockWebsite();

        return;

    }

    // Calculate remaining time

    const days = Math.floor(
        difference / (1000 * 60 * 60 * 24)
    );

    const hours = Math.floor(
        (difference / (1000 * 60 * 60)) % 24
    );

    const minutes = Math.floor(
        (difference / (1000 * 60)) % 60
    );

    const seconds = Math.floor(
        (difference / 1000) % 60
    );


    // Display countdown

    document.getElementById("days").textContent =
        String(days).padStart(2, "0");

    document.getElementById("hours").textContent =
        String(hours).padStart(2, "0");

    document.getElementById("minutes").textContent =
        String(minutes).padStart(2, "0");

    document.getElementById("seconds").textContent =
        String(seconds).padStart(2, "0");

}


/* =====================================
   5. UNLOCK WEBSITE
===================================== */

function unlockWebsite() {

    if (websiteUnlocked) return;

    websiteUnlocked = true;

    // Hide countdown

    countdownSection.classList.add("hidden");

    // Show remaining website sections

    heroSection.classList.remove("hidden");

    notebookSection.classList.remove("hidden");

    finalSection.classList.remove("hidden");

    // Start website from the top

    window.scrollTo({
        top: 0,
        behavior: "instant"
    });

    console.log("❤️ New Year Surprise Unlocked!");

}


/* =====================================
   6. START COUNTDOWN
===================================== */

// If the selected time has already passed,
// open the website immediately.

if (Date.now() >= targetTime) {

    unlockWebsite();

} else {

    updateCountdown();

    setInterval(updateCountdown, 1000);

}


/* =====================================
   7. TESTING INFORMATION
===================================== */

if (CONFIG.testMode) {

    console.log("TEST MODE ACTIVE");

    console.log(
        "Website opening time:",
        new Date(targetTime).toLocaleString()
    );

}
