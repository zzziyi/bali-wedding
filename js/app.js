
// ========================================
// 1. Application State
// ========================================

let selectedPlan = "full";
let selectedDay = weddingConfig.weddingDay;

const music = document.getElementById("backgroundMusic");
const musicButton = document.getElementById("musicButton");


// ========================================
// 2. Opening Screen
// ========================================

document.getElementById("enterButton")
    .addEventListener("click", () => {

        document.getElementById("openingScreen").hidden = true;

        document.getElementById("app").hidden = false;

        showPage("home");

        // Start music after user interaction.
        playMusic();

    });


// ========================================
// 3. Page Navigation
// ========================================

function showPage(pageId) {

    const target = document.getElementById(pageId);

    if (!target || !target.classList.contains("page")) {

        return;

    }


    // Show the selected page.

    document.querySelectorAll(".page")
        .forEach(page => {

            page.classList.toggle(
                "active",
                page.id === pageId
            );

        });


    // Update bottom navigation.

    document.querySelectorAll(".bottom-nav button")
        .forEach(button => {

            const active =
                button.dataset.page === pageId;

            button.classList.toggle("active", active);

            if (active) {

                button.setAttribute(
                    "aria-current",
                    "page"
                );

            } else {

                button.removeAttribute("aria-current");

            }

        });


    // Scroll to the top of the selected page.

    window.scrollTo(0, 0);

}


// Navigation buttons and links

document.querySelectorAll("[data-page]")
    .forEach(element => {

        element.addEventListener("click", event => {

            const pageId = element.dataset.page;

            const href = element.getAttribute("href");


            // Special handling for RSVP links.

            if (href === "#rsvp") {

                event.preventDefault();

                showPage("home");

                requestAnimationFrame(() => {

                    const rsvpSection =
                        document.getElementById("rsvp");

                    if (rsvpSection) {

                        const reducedMotion =
                            window.matchMedia(
                                "(prefers-reduced-motion: reduce)"
                            ).matches;

                        rsvpSection.scrollIntoView({

                            behavior: reducedMotion
                                ? "auto"
                                : "smooth",

                            block: "start"

                        });

                    }

                });

                return;

            }


            // Standard navigation

            showPage(pageId);

        });

    });


// ========================================
// 4. Wedding Countdown
// ========================================

function updateCountdown() {

    const target = new Date(
        weddingConfig.weddingDate
    ).getTime();


    const difference = Math.max(
        0,
        target - Date.now()
    );


    const totalSeconds = Math.floor(
        difference / 1000
    );


    const days = Math.floor(
        totalSeconds / 86400
    );


    const hours = Math.floor(
        (totalSeconds % 86400) / 3600
    );


    const minutes = Math.floor(
        (totalSeconds % 3600) / 60
    );


    const seconds = totalSeconds % 60;


    const values = {
        days,
        hours,
        minutes,
        seconds
    };


    Object.entries(values)
        .forEach(([id, value]) => {

            document.getElementById(id).textContent =
                String(value).padStart(2, "0");

        });

}


updateCountdown();

setInterval(updateCountdown, 1000);


// ========================================
// 5. Calendar Generation
// ========================================

function renderCalendar() {

    const calendar =
        document.getElementById("calendar");

    calendar.replaceChildren();


    // Weekday headers

    const weekdays = [
        "Mon",
        "Tue",
        "Wed",
        "Thu",
        "Fri",
        "Sat",
        "Sun"
    ];


    weekdays.forEach(day => {

        const label =
            document.createElement("div");

        label.className = "weekday";

        label.textContent = day;

        calendar.appendChild(label);

    });


    // Calendar configuration

    const year = weddingConfig.year;

    const month = weddingConfig.month;


    // JavaScript months start at zero.

    const firstDay = new Date(
        year,
        month - 1,
        1
    );


    // Convert Sunday-first to Monday-first.

    const offset =
        (firstDay.getDay() + 6) % 7;


    const daysInMonth = new Date(
        year,
        month,
        0
    ).getDate();


    // Add empty cells before the first day.

    for (let i = 0; i < offset; i++) {

        const emptyCell =
            document.createElement("div");

        emptyCell.className = "calendar-empty";

        calendar.appendChild(emptyCell);

    }


    // Get the currently selected itinerary.

    const itinerary = itineraries[selectedPlan];


    // Generate calendar dates.

    for (let day = 1; day <= daysInMonth; day++) {

        const button =
            document.createElement("button");

        button.type = "button";

        button.className = "calendar-day";

        button.textContent = day;


        button.setAttribute(
            "aria-label",
            `${year}年${month}月${day}日`
        );


        button.setAttribute(
            "aria-pressed",
            String(day === selectedDay)
        );


        // Get activity information for this date.

        const daySchedule = itinerary[day];


        if (daySchedule) {

            // Keep the original plan class for compatibility
            // with the existing CSS.

            button.classList.add(selectedPlan);


            // Apply different date categories:
            // flight, holiday or wedding.

            if (daySchedule.type) {

                button.classList.add(
                    daySchedule.type
                );

            }


            // Add a heart to the wedding date.

            if (daySchedule.type === "wedding") {

                button.textContent = `♡ ${day}`;

            }

        } else {

            // Dates without a scheduled activity.

            button.classList.add("no-schedule");

        }


        // Highlight the selected date.

        if (day === selectedDay) {

            button.classList.add("selected");

        }


        // Display daily details when clicked.

        button.addEventListener("click", () => {

            selectedDay = day;

            renderCalendar();

            renderDailySchedule();

            // Restore keyboard focus after rendering.

            const selectedButton = calendar.querySelector(
                ".calendar-day.selected"
            );

            if (selectedButton) {

                selectedButton.focus({
                    preventScroll: true
                });

            }

        });


        calendar.appendChild(button);

    }

}


// ========================================
// 6. Daily Schedule
// ========================================

function renderDailySchedule() {

    const container =
        document.getElementById("dailySchedule");


    const itinerary =
        itineraries[selectedPlan];


    const schedule =
        itinerary[selectedDay];


    container.replaceChildren();


    // Find the first day of the current itinerary.

    const itineraryDays =
        Object.keys(itinerary).map(Number);


    const firstTravelDay =
        Math.min(...itineraryDays);


    const dayNumber =
        selectedDay - firstTravelDay + 1;


    // Generate the date heading.

    const heading =
        document.createElement("h2");

    heading.textContent = `May ${selectedDay}`;

    container.appendChild(heading);


    // Display a message if there is no activity.

    if (!schedule) {

        const message =
            document.createElement("p");

        message.className = "small-note";

        message.textContent =
            "该日期暂无统一行程安排。";

        container.appendChild(message);

        return;

    }


    // Display the itinerary day number.

    const dayLabel =
        document.createElement("p");

    dayLabel.className = "day-number";

    dayLabel.textContent =
        `DAY ${dayNumber}`;

    container.insertBefore(
        dayLabel,
        heading
    );


    // Activity title

    const title =
        document.createElement("h3");

    title.textContent =
        schedule.title;

    container.appendChild(title);


    // Generate all activities.

    schedule.events.forEach(event => {

        const item =
            document.createElement("div");

        item.className =
            "timeline-item";


        // Activity time

        const time =
            document.createElement("span");

        time.className =
            "timeline-time";

        time.textContent =
            event.time;


        // Activity content

        const content =
            document.createElement("div");


        const eventTitle =
            document.createElement("div");

        eventTitle.className =
            "timeline-title";

        eventTitle.textContent =
            event.title;

        content.appendChild(eventTitle);


        // Only display details when available.

        if (event.detail) {

            const detail =
                document.createElement("p");

            detail.className =
                "timeline-detail";

            detail.textContent =
                event.detail;

            content.appendChild(detail);

        }


        item.append(
            time,
            content
        );


        container.appendChild(item);

    });


    // Accommodation and expense summary

    const summary =
        document.createElement("div");

    summary.className =
        "schedule-summary";


    // Hotel information

    const hotel =
        document.createElement("p");

    hotel.className =
        "hotel-note";

    hotel.textContent =
        `住宿：${schedule.hotel}`;


    // Expense information

    const expenses =
        document.createElement("p");

    expenses.className =
        "expense-note";

    expenses.textContent =
        `费用说明：${schedule.expenses}`;


    summary.append(
        hotel,
        expenses
    );


    container.appendChild(summary);

}


// ========================================
// 7. Itinerary Switching
// ========================================

const planButtons =
    document.querySelectorAll(".plan-button");


planButtons.forEach(button => {

    button.addEventListener("click", () => {

        const newPlan = button.dataset.plan;


        // Make sure the selected plan exists.

        if (!itineraries[newPlan]) {

            return;

        }


        selectedPlan = newPlan;


        // Keep the current date if it is available
        // in the newly selected itinerary.

        if (!itineraries[selectedPlan][selectedDay]) {

            selectedDay =
                weddingConfig.weddingDay;

        }


        // Update the selected plan button.

        updatePlanButtons();


        // Refresh the calendar and activities.

        renderCalendar();

        renderDailySchedule();

    });

});


function updatePlanButtons() {

    planButtons.forEach(button => {

        const active =
            button.dataset.plan === selectedPlan;


        button.classList.toggle(
            "selected",
            active
        );


        button.setAttribute(
            "aria-pressed",
            String(active)
        );

    });

}


// ========================================
// 8. Information Pages
// ========================================

function renderInformationPages() {

    Object.entries(pageContent)
        .forEach(([page, items]) => {

            const container =
                document.getElementById(
                    `${page}Content`
                );


            if (!container) {

                return;

            }


            container.replaceChildren();


            items.forEach(item => {

                const block =
                    document.createElement("article");

                block.className =
                    "info-block";


                const title =
                    document.createElement("h3");

                title.textContent =
                    item.title;


                const text =
                    document.createElement("p");

                text.textContent =
                    item.text;


                block.append(
                    title,
                    text
                );


                container.appendChild(block);

            });

        });

}


// ========================================
// 9. Load Illustrations
// ========================================

function loadIllustrations() {

    document.querySelectorAll("[data-image]")
        .forEach(container => {

            const image = new Image();


            const fileName =
                container.dataset.image;


            image.alt = fileName
                .replace(/\.[^.]+$/, "")
                + " illustration";


            image.onload = () => {

                container.replaceChildren(image);

                container.classList.add("has-image");

            };


            image.onerror = () => {

                // Keep the existing placeholder
                // if the illustration is unavailable.

            };


            image.src =
                `assets/images/${fileName}`;

        });

}


// ========================================
// 10. Background Music
// ========================================

async function playMusic() {

    try {

        music.volume = 0.35;

        await music.play();

    } catch (error) {

        console.log(
            "Music unavailable:",
            error.message
        );

    }

}


function pauseMusic() {

    music.pause();

}


function updateMusicButton() {

    const isPlaying = !music.paused;


    musicButton.classList.toggle(
        "playing",
        isPlaying
    );


    musicButton.setAttribute(
        "aria-pressed",
        String(isPlaying)
    );


    musicButton.setAttribute(
        "aria-label",
        isPlaying
            ? "暂停背景音乐"
            : "播放背景音乐"
    );

}


// Keep the music button's state in sync
// with actual audio playback.

music.addEventListener(
    "play",
    updateMusicButton
);


music.addEventListener(
    "pause",
    updateMusicButton
);


music.addEventListener(
    "ended",
    updateMusicButton
);


musicButton.addEventListener("click", () => {

    if (music.paused) {

        playMusic();

    } else {

        pauseMusic();

    }

});


// ========================================
// 11. Initialise Application
// ========================================

updatePlanButtons();

renderCalendar();

renderDailySchedule();

renderInformationPages();

loadIllustrations();

updateMusicButton();
