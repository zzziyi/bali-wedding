
document.addEventListener("DOMContentLoaded", () => {

    // ========================================
    // 1. Get Form Elements
    // ========================================

    const form =
        document.getElementById("rsvp-form");

    if (!form) {

        return;

    }


    const nameInput =
        document.getElementById("guest-name");


    const travelFields =
        document.getElementById("rsvp-travel-fields");


    const message =
        document.getElementById("rsvp-message");


    const preview =
        document.getElementById("rsvp-preview");


    const previewContainer =
        document.getElementById("rsvp-preview-container");


    const attendanceOptions =
        form.querySelectorAll(
            'input[name="attendance"]'
        );


    const submitButton =
        form.querySelector('button[type="submit"]');



    // ========================================
    // 2. RSVP Labels
    // ========================================

    const attendanceLabels = {

        yes: "确定参加",

        maybe: "尚待确认",

        no: "无法参加"

    };


    const passportLabels = {

        ready: "已持有有效护照",

        renew: "需要办理或更新护照",

        unsure: "尚未检查有效期"

    };



    // ========================================
    // 3. Show or Hide Travel Questions
    // ========================================

    const planInfo = document.getElementById("plan-info");
    const picker = document.getElementById("stay-picker");
    const summary = document.getElementById("stay-summary");
    const choices = Array.from(picker.querySelectorAll('[name="night"]'));
    const labels = {full:"完整版", custom:"自定义"};
    const {year, month} = weddingConfig;

    function booking(plan) {
        const custom = plan === "custom";
        const schedule = custom ? null : itineraries[plan];
        const days = custom ? [] : Object.keys(schedule).map(Number).sort((a,b)=>a-b);
        const nights = custom
            ? choices.filter(c=>c.checked).map(c=>Number(c.value))
            : days.filter(d=>schedule[d].hotel === weddingConfig.hotel);
        const info = [];
        if (!custom) {
            const first = days[0], last = days[days.length-1];
            const outbound = schedule[first].events;
            const meeting = outbound.find(e=>e.title.includes("集合"));
            const flight = outbound.find(e=>/前往巴厘岛|起飞/.test(e.title));
            const back = schedule[last].events.find(e=>/搭乘返程|起飞/.test(e.title));
            const date = d => month+"月"+d+"日";
            if (meeting) info.push(meeting.title+"："+date(first)+" "+meeting.time);
            info.push("去程："+date(first)+" "+(flight?.time || "时间待定"));
            info.push("返程："+date(last)+" "+(back?.time || "时间待定"));
        }
        const stay = nights.length
            ? "需订房："+year+"年"+month+"月"+nights.map(d=>d+"日").join("、")+"晚（共 "+nights.length+" 晚）"
            : "请选择需要住宿的夜晚";
        return {info,stay};
    }

    function updateTravelFields() {
        const hide = form.elements.attendance.value === "no";
        const plan = form.elements.travelPlan.value;
        const custom = plan === "custom";
        travelFields.hidden = hide;
        picker.hidden = !custom;
        picker.disabled = hide || !custom;
        travelFields.querySelectorAll('[name="travelPlan"], select').forEach(el=>el.disabled=hide);
        planInfo.hidden = custom;
        const {info,stay} = booking(plan);
        planInfo.textContent = custom ? "" : "参考行程（暂定，当地时间）\n"+info.join("\n");
        summary.textContent = stay;
        choices[0].setCustomValidity(!hide && custom && !choices.some(c=>c.checked)
            ? "请至少选择一个住宿日期。" : "");
    }

    travelFields.addEventListener("input", updateTravelFields);
    form.addEventListener("change", updateTravelFields);
    window.addEventListener("pageshow", updateTravelFields);

    function resetPreview() {

        preview.value = "";

        previewContainer.hidden = true;

        message.textContent = "";

        message.className = "rsvp-message";

    }


    form.addEventListener("input", resetPreview);

    form.addEventListener("change", resetPreview);



    // ========================================
    // 5. Generate RSVP Message
    // ========================================

    function generateRSVP() {

        const formData =
            new FormData(form);


        // Read guest information.

        const guestName =
            String(
                formData.get("guestName") || ""
            ).trim();


        const attendance =
            formData.get("attendance");


        const travelPlan =
            formData.get("travelPlan");


        const passport =
            formData.get("passport");


        const guestNote =
            String(
                formData.get("guestNote") || ""
            ).trim() || "无";


        // Read wedding date from data.js.

        const formattedDate =
            `${weddingConfig.year}.` +
            `${String(weddingConfig.month).padStart(2, "0")}.` +
            `${String(weddingConfig.weddingDay).padStart(2, "0")}`;


        // Create the RSVP message.

        const lines = [

            "【巴厘岛婚礼赴约回执】",

            "",

            `${weddingConfig.groom} & ${weddingConfig.bride}`,

            `${formattedDate} · 十年之约`,

            "",

            `姓名：${guestName}`,

            `是否赴约：${attendanceLabels[attendance]}`

        ];


        // Only include travel information
        // if the guest can or may attend.

        if (attendance !== "no") {


            const {info,stay} = booking(travelPlan);
            lines.push("意向行程："+labels[travelPlan]);
            if (info.length) {
                lines.push("参考行程（暂定）", ...info);
                lines.push("行程时长："+itineraryOptions[travelPlan].duration);
            }
            lines.push(stay);

            lines.push(
                `护照状态：${passportLabels[passport]}`
            );

        }


        lines.push(
            `其他需求：${guestNote}`
        );


        return lines.join("\n");

    }



    // ========================================
    // 6. Clipboard Fallback
    // ========================================

    function fallbackCopy() {

        // The RSVP preview must be visible
        // before selecting its contents.

        previewContainer.hidden = false;


        preview.focus();


        preview.select();


        preview.setSelectionRange(
            0,
            preview.value.length
        );


        try {

            const successful =
                document.execCommand("copy");

            return successful;

        } catch (error) {

            console.warn(
                "Fallback copy failed:",
                error
            );

            return false;

        }

    }



    // ========================================
    // 7. Copy RSVP Message
    // ========================================

    async function copyRSVP(rsvpText) {

        // Use the modern Clipboard API
        // when available.

        if (
            navigator.clipboard &&
            window.isSecureContext
        ) {

            try {

                await navigator.clipboard.writeText(
                    rsvpText
                );

                return true;

            } catch (error) {

                console.warn(
                    "Clipboard API unavailable:",
                    error
                );

            }

        }


        // Compatibility with older browsers
        // and some mobile browsers.

        return fallbackCopy();

    }



    // ========================================
    // 8. Handle Form Submission
    // ========================================

    form.addEventListener("submit", async event => {

        event.preventDefault();


        resetPreview();


        // Update the visibility and validation
        // of travel-related questions.

        updateTravelFields();


        // Check guest name, including whitespace.

        if (!nameInput.value.trim()) {

            message.textContent =
                "请输入你的姓名。";

            message.className =
                "rsvp-message error";

            nameInput.focus();

            return;

        }


        // Validate all required form fields.

        if (!form.reportValidity()) {

            return;

        }


        // Disable the button during copying.

        submitButton.disabled = true;


        try {

            // Generate the RSVP message.

            const rsvpText =
                generateRSVP();


            // Display the generated message.

            preview.value =
                rsvpText;

            previewContainer.hidden =
                false;


            // Attempt to copy the message.

            const copied =
                await copyRSVP(rsvpText);


            // Confirm that the form was not edited
            // while copying was in progress.

            if (preview.value !== rsvpText) {

                return;

            }


            // Display the appropriate feedback.

            if (copied) {

                message.textContent =
                    "回执已复制，请打开微信，粘贴并发送给新人。";

                message.className =
                    "rsvp-message success";

            } else {

                message.textContent =
                    "自动复制未成功，请长按下方回执，手动复制并发送给新人。";

                message.className =
                    "rsvp-message manual";

            }

        } catch (error) {

            console.error(
                "Unable to generate RSVP:",
                error
            );

            message.textContent =
                "暂时无法生成回执，请重新尝试。";

            message.className =
                "rsvp-message error";

        } finally {

            // Re-enable the button.

            submitButton.disabled = false;

        }

    });



    // ========================================
    // 9. Initialise RSVP Form
    // ========================================

    updateTravelFields();

    resetPreview();

});
