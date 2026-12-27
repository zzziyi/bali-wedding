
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


            if (href === "#rsvp") event.preventDefault();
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

const itineraryRoot = document.getElementById("schedule");
const planButtons = itineraryRoot.querySelectorAll("[data-plan]");
const {year, month, weddingDay} = weddingConfig;
const weekNames = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];
const padDay = n => String(n).padStart(2,"0");
const travelDays = plan => Object.keys(itineraries[plan]).map(Number).sort((a,b)=>a-b);

function itNode(tag, text, cls) {
    const el = document.createElement(tag);
    if (text) el.textContent = text;
    if (cls) el.className = cls;
    return el;
}
function itImage(name) {
    const img = itNode("img");
    img.src = "assets/images/itinerary/" + name + ".webp";
    img.alt = "";
    return img;
}

planButtons.forEach(button => {
    const plan = button.dataset.plan;
    const days = travelDays(plan);
    const info = itineraryOptions[plan];
    button.append(itNode("em",info.englishName), itNode("span",info.name),
        itNode("small",plan==="custom"?info.dates:month+"月"+days[0]+"日 — "+days[days.length-1]+"日 · "+info.duration));
    button.addEventListener("click",()=>{
        selectedPlan = plan;
        if (!itineraries[plan][selectedDay]) selectedDay = weddingDay;
        updatePlanButtons();
        renderCalendar();
        renderDailySchedule();
    });
});
function updatePlanButtons(){
    document.getElementById("custom-note").hidden = selectedPlan !== "custom";
    planButtons.forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.plan===selectedPlan)));
}

const monthStart = new Date(year,month-1,1);
document.getElementById("it-month").textContent = monthStart.toLocaleString("en-US",{month:"long",year:"numeric"});
function renderCalendar(){
    const grid = document.getElementById("calendar");
    grid.replaceChildren();
    weekNames.forEach(name=>grid.append(itNode("span",name)));
    for(let i=0;i<monthStart.getDay();i++) grid.append(itNode("span"));
    for(let d=1;d<=new Date(year,month,0).getDate();d++){
        if(!itineraries[selectedPlan][d]){
            grid.append(itNode("span",String(d)));
            continue;
        }
        const btn = itNode("button",String(d),d===weddingDay?"it-heart":"it-trip");
        btn.type="button";
        btn.setAttribute("aria-label",month+"月"+d+"日 "+itineraries[selectedPlan][d].title);
        btn.setAttribute("aria-pressed",String(d===selectedDay));
        btn.setAttribute("aria-controls","dailySchedule");
        btn.addEventListener("click",()=>{
            selectedDay=d;
            grid.querySelectorAll("button").forEach(b=>b.setAttribute("aria-pressed",String(b===btn)));
            renderDailySchedule();
        });
        grid.append(btn);
    }
}

function activityArt(title){
    const icons = [[/早餐/,"coffee"],[/化妆/,"makeup"],[/前往四季|虹桥/,"car"],
        [/仪式/,"flowers"],[/合影/,"camera"],[/午餐|聚餐|晚宴|Bar/,"dinner"],
        [/酒店|退房/,"key"],[/度假村|SPA/,"sprig"]];
    const found=icons.find(([pattern])=>pattern.test(title));
    if(found) return itImage(found[1]);
    const plane=itNode("span",null,"it-plane");
    plane.setAttribute("aria-hidden","true");
    plane.innerHTML='<svg viewBox="0 0 64 42" width="48" fill="#e6d6ef" stroke="#8f7395" stroke-linejoin="round"><path d="M4 19l5-2 10 4 31-15q12-4 8 3L38 22 30 39l-6 1 3-14-14 4z"/><path d="M25 18L10 8l6-2 21 6z" fill="#fae4ca"/></svg>';
    return plane;
}
function renderDailySchedule(){
    const box=document.getElementById("dailySchedule");
    const day=itineraries[selectedPlan][selectedDay];
    const number=travelDays(selectedPlan).indexOf(selectedDay)+1;
    const date=new Date(year,month-1,selectedDay);
    const weekday=date.toLocaleDateString("en-US",{weekday:"long"}).toUpperCase();
    const heading=itNode("h2","Day "+padDay(number)+" · "+day.title.split("·")[0].trim());
    const stamp=itNode("div",padDay(month)+"."+padDay(selectedDay)+"　"+weekday+"　星期"+"日一二三四五六"[date.getDay()]);
    if (selectedPlan === "custom" && selectedDay === 20) {
        box.replaceChildren(heading,stamp,itNode("div","当天自由安排。","free-day"));
        return;
    }
    const list=itNode("div",null,"it-list");
    day.events.forEach(event=>{
        const item=itNode("details");
        const row=itNode("summary");
        if(/仪式/.test(event.title)) item.className="it-ceremony";
        row.append(itNode("span",event.time),activityArt(event.title),itNode("span",event.title));
        item.append(row,itNode("p",event.detail));
        list.append(item);
    });
    box.replaceChildren(heading,stamp,list);
    if(day.hotel && day.hotel!=="无住宿安排"){
        const hotel=itNode("div",null,"it-hotel");
        hotel.append(itImage("key"),itNode("span","当晚住宿 · "+day.hotel));
        box.append(hotel);
    }
}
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
