
/* =========================================
   PERSONALISATION SETTINGS
   Make It Yours — IMD318 Portfolio
   ========================================= */

document.addEventListener("DOMContentLoaded", function () {

    /* ================= DEFAULT SETTINGS ================= */

    const defaults = {
        theme: "light",
        fontSize: 100,
        stardust: true
    };

    const storageKey = "portfolioPersonalSettings";

    let settings = { ...defaults };

    /* ================= LOAD SAVED SETTINGS ================= */

    try {

        const saved = localStorage.getItem(storageKey);

        if (saved) {
            settings = {
                ...defaults,
                ...JSON.parse(saved)
            };
        }

    } catch (error) {

        console.log("Saved settings could not be loaded.");

    }

    if (!["light", "dark"].includes(settings.theme)) {
        settings.theme = "light";
    }

    if (![90, 100, 110].includes(settings.fontSize)) {
        settings.fontSize = 100;
    }

    if (typeof settings.stardust !== "boolean") {
        settings.stardust = true;
    }

    /* ================= CREATE SETTINGS HTML ================= */

    const settingsHTML = `

        <button
            class="settings-toggle"
            id="settingsToggle"
            aria-label="Open personalisation settings"
            aria-controls="settingsPanel"
            aria-expanded="false"
            title="Make it yours."
            type="button">

            ⚙

        </button>

        <aside
            class="settings-panel"
            id="settingsPanel"
            aria-label="Personalisation settings"
            inert>

            <!-- PANEL HEADER -->

            <div class="settings-header">

                <h2>Make it yours.</h2>

                <button
                    class="settings-close"
                    id="settingsClose"
                    aria-label="Close settings"
                    type="button">

                    ×

                </button>

            </div>

            <!-- APPEARANCE -->

            <div class="settings-group">

                <p class="settings-label">

                    01 / APPEARANCE

                </p>

                <div class="settings-row">

                    <button
                        class="settings-option"
                        id="lightMode"
                        type="button">

                        ☀ Light

                    </button>

                    <button
                        class="settings-option"
                        id="darkMode"
                        type="button">

                        ☾ Dark

                    </button>

                </div>

            </div>

            <!-- TEXT SIZE -->

            <div class="settings-group">

                <p class="settings-label">

                    02 / TEXT SIZE

                </p>

                <div class="settings-row three">

                    <button
                        class="settings-option"
                        id="smallText"
                        aria-label="Small text size"
                        type="button">

                        A−

                    </button>

                    <button
                        class="settings-option"
                        id="normalText"
                        aria-label="Normal text size"
                        type="button">

                        A

                    </button>

                    <button
                        class="settings-option"
                        id="largeText"
                        aria-label="Large text size"
                        type="button">

                        A+

                    </button>

                </div>

                <p
                    class="settings-size-display"
                    id="sizeDisplay"
                    aria-live="polite">

                    100% text size

                </p>

            </div>

            <!-- STARDUST ANIMATION -->

            <div class="settings-group">

                <p class="settings-label">

                    03 / STARDUST ANIMATION

                </p>

                <div class="settings-row">

                    <button
                        class="settings-option"
                        id="starsOn"
                        type="button">

                        ▶ ON

                    </button>

                    <button
                        class="settings-option"
                        id="starsOff"
                        type="button">

                        Ⅱ OFF

                    </button>

                </div>

            </div>

            <!-- RESET SETTINGS -->

            <button
                class="settings-reset"
                id="resetSettings"
                type="button">

                ↶ Reset Settings

            </button>

            <!-- PANEL FOOTER -->

            <p class="settings-footer">

                A little comfort goes a long way. ♡

            </p>

        </aside>

        <!-- STARDUST CONTAINER -->

        <div
            class="settings-stardust"
            id="settingsStardust"
            aria-hidden="true">

        </div>

    `;

    /* ================= INSERT SETTINGS INTO WEBSITE ================= */

    document.body.insertAdjacentHTML(
        "beforeend",
        settingsHTML
    );

    /* ================= SELECT HTML ELEMENTS ================= */

    const panel = document.getElementById("settingsPanel");

    const toggle = document.getElementById("settingsToggle");

    const close = document.getElementById("settingsClose");

    const lightMode = document.getElementById("lightMode");

    const darkMode = document.getElementById("darkMode");

    const smallText = document.getElementById("smallText");

    const normalText = document.getElementById("normalText");

    const largeText = document.getElementById("largeText");

    const sizeDisplay = document.getElementById("sizeDisplay");

    const starsOn = document.getElementById("starsOn");

    const starsOff = document.getElementById("starsOff");

    const reset = document.getElementById("resetSettings");

    const stardust = document.getElementById("settingsStardust");

    /* ================= OPEN AND CLOSE PANEL ================= */

    function openPanel() {

        panel.inert = false;

        panel.classList.add("active");

        toggle.setAttribute("aria-expanded", "true");

        close.focus();

    }

    function closePanel() {

        toggle.focus();

        panel.classList.remove("active");

        panel.inert = true;

        toggle.setAttribute("aria-expanded", "false");

    }

    toggle.addEventListener("click", function () {

        if (panel.classList.contains("active")) {

            closePanel();

        } else {

            openPanel();

        }

    });

    close.addEventListener("click", closePanel);

    /* ================= CLOSE WITH ESCAPE KEY ================= */

    document.addEventListener("keydown", function (event) {

        if (
            event.key === "Escape" &&
            panel.classList.contains("active")
        ) {

            closePanel();

        }

    });

    /* ================= CLOSE WHEN CLICKING OUTSIDE ================= */

    document.addEventListener("click", function (event) {

        if (
            panel.classList.contains("active") &&
            !panel.contains(event.target) &&
            !toggle.contains(event.target)
        ) {

            closePanel();

        }

    });

    /* ================= SAVE SETTINGS ================= */

    function saveSettings() {

        try {

            localStorage.setItem(
                storageKey,
                JSON.stringify(settings)
            );

        } catch (error) {

            console.log("Settings could not be saved.");

        }

    }

    /* ================= ACTIVE BUTTON FUNCTION ================= */

    function setActive(button, active) {

        button.classList.toggle("active", active);

        button.setAttribute(
            "aria-pressed",
            String(active)
        );

    }

    /* ================= DETECT LIGHT COLOURS ================= */

    function isLightColour(colour) {

        const values = colour.match(/[\d.]+/g);

        if (!values || values.length < 3) {
            return false;
        }

        const r = Number(values[0]);

        const g = Number(values[1]);

        const b = Number(values[2]);

        const alpha = values.length > 3
            ? Number(values[3])
            : 1;

        const brightness =
            (r * 299 + g * 587 + b * 114) / 1000;

        return brightness > 155 && alpha > 0.4;

    }

    /* ================= PREPARE DARK MODE ================= */

    const surfaces = document.querySelectorAll(
        "main, section, main div, article, footer, aside"
    );

    surfaces.forEach(function (element) {

        if (element.closest("#settingsPanel")) {
            return;
        }

        if (element.closest("#settingsStardust")) {
            return;
        }

        const style = getComputedStyle(element);

        if (isLightColour(style.backgroundColor)) {

            element.classList.add(
                "portfolio-dark-surface"
            );

        }

        if (
            /silver|white|cream|light/i.test(
                style.backgroundImage
            )
        ) {

            element.classList.add(
                "portfolio-dark-surface"
            );

        }

    });

    /* ================= PREPARE TEXT COLOURS ================= */

    const textElements = document.querySelectorAll(
        "main h1, main h2, main h3, main h4, " +
        "main p, main span, main small, main li, " +
        "main label, main td, main th, main a, " +
        "main strong, main em, footer p, footer a"
    );

    textElements.forEach(function (element) {

        const colour = getComputedStyle(element).color;

        if (!isLightColour(colour)) {

            if (element.matches("em")) {

                element.classList.add(
                    "portfolio-dark-accent"
                );

            } else {

                element.classList.add(
                    "portfolio-dark-text"
                );

            }

        }

    });

    /* ================= APPLY APPEARANCE ================= */

    function applyTheme() {

        document.body.classList.toggle(
            "portfolio-dark",
            settings.theme === "dark"
        );

        setActive(
            lightMode,
            settings.theme === "light"
        );

        setActive(
            darkMode,
            settings.theme === "dark"
        );

    }

    /* ================= TEXT SIZE PREPARATION ================= */

    const scalableText = document.querySelectorAll(

        "main h1, main h2, main h3, main h4, " +
        "main h5, main h6, main p, main li, " +
        "main label, main td, main th, main a, " +
        "main small, main span, main button, " +
        "main input, main textarea, main em, " +
        "main strong, footer p, footer a"

    );

    const originalSizes = new Map();

    scalableText.forEach(function (element) {

        const original = parseFloat(
            getComputedStyle(element).fontSize
        );

        originalSizes.set(element, {

            size: original,

            inline: element.style.getPropertyValue(
                "font-size"
            ),

            priority: element.style.getPropertyPriority(
                "font-size"
            )

        });

    });

    /* ================= APPLY TEXT SIZE ================= */

    function applyTextSize() {

        originalSizes.forEach(function (original, element) {

            if (settings.fontSize === 100) {

                if (original.inline) {

                    element.style.setProperty(
                        "font-size",
                        original.inline,
                        original.priority
                    );

                } else {

                    element.style.removeProperty("font-size");

                }

            } else {

                const newSize =
                    original.size * settings.fontSize / 100;

                element.style.setProperty(
                    "font-size",
                    newSize + "px",
                    "important"
                );

            }

        });

        sizeDisplay.textContent =
            settings.fontSize + "% text size";

        setActive(smallText, settings.fontSize === 90);

        setActive(normalText, settings.fontSize === 100);

        setActive(largeText, settings.fontSize === 110);

    }

    /* ================= CREATE FLOATING STARDUST ================= */

    function createStardust() {

        stardust.innerHTML = "";

        const symbols = ["✦", "✧", "·", "✦"];

        for (let i = 0; i < 22; i++) {

            const star = document.createElement("span");

            star.className = "settings-star";

            star.textContent =
                symbols[i % symbols.length];

            star.style.left =
                Math.random() * 100 + "%";

            star.style.fontSize =
                Math.random() * 10 + 6 + "px";

            star.style.animationDuration =
                Math.random() * 12 + 10 + "s";

            star.style.animationDelay =
                -Math.random() * 20 + "s";

            stardust.appendChild(star);

        }

    }

    /* ================= APPLY STARDUST ================= */

    function applyStardust() {

        stardust.classList.toggle(
            "disabled",
            !settings.stardust
        );

        setActive(starsOn, settings.stardust);

        setActive(starsOff, !settings.stardust);

    }

    /* ================= APPLY ALL SETTINGS ================= */

    function applySettings() {

        applyTheme();

        applyTextSize();

        applyStardust();

        saveSettings();

    }

    /* ================= LIGHT MODE BUTTON ================= */

    lightMode.addEventListener("click", function () {

        settings.theme = "light";

        applySettings();

    });

    /* ================= DARK MODE BUTTON ================= */

    darkMode.addEventListener("click", function () {

        settings.theme = "dark";

        applySettings();

    });

    /* ================= TEXT SIZE BUTTONS ================= */

    smallText.addEventListener("click", function () {

        settings.fontSize = 90;

        applySettings();

    });

    normalText.addEventListener("click", function () {

        settings.fontSize = 100;

        applySettings();

    });

    largeText.addEventListener("click", function () {

        settings.fontSize = 110;

        applySettings();

    });

    /* ================= STARDUST BUTTONS ================= */

    starsOn.addEventListener("click", function () {

        settings.stardust = true;

        applySettings();

    });

    starsOff.addEventListener("click", function () {

        settings.stardust = false;

        applySettings();

    });

    /* ================= RESET SETTINGS BUTTON ================= */

    reset.addEventListener("click", function () {

        settings = { ...defaults };

        applySettings();

    });

    /* ================= UPDATE ON WINDOW RESIZE ================= */

    let resizeTimer;

    window.addEventListener("resize", function () {

        clearTimeout(resizeTimer);

        resizeTimer = setTimeout(function () {

            originalSizes.forEach(function (original, element) {

                if (original.inline) {

                    element.style.setProperty(
                        "font-size",
                        original.inline,
                        original.priority
                    );

                } else {

                    element.style.removeProperty("font-size");

                }

            });

            originalSizes.forEach(function (original, element) {

                original.size = parseFloat(
                    getComputedStyle(element).fontSize
                );

            });

            applyTextSize();

        }, 150);

    });

    /* ================= INITIALISE SETTINGS ================= */

    createStardust();

    applySettings();

});