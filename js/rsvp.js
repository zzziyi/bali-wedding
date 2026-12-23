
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

    function updateTravelFields() {

        const attendance = form.querySelector(
            'input[name="attendance"]:checked'
        )?.value;


        // Guests who cannot attend do not need
        // to select an itinerary or passport status.

        const hideFields =
            attendance === "no";


        travelFields.hidden =
            hideFields;


        // Disabled fields are excluded from validation
        // and FormData.

        travelFields.querySelectorAll("input")
            .forEach(input => {

                input.disabled = hideFields;

            });

    }


    attendanceOptions.forEach(option => {

        option.addEventListener(
            "change",
            updateTravelFields
        );

    });



    // ========================================
    // 4. Reset Previous RSVP Preview
    // ========================================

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


            // Read itinerary data directly from data.js.

            const selectedItinerary =
                itineraryOptions[travelPlan];


            const planName =
                selectedItinerary?.name || "暂未决定";


            const travelDates =
                selectedItinerary?.dates || "待确认";


            const duration =
                selectedItinerary?.duration;


            lines.push(
                `意向行程：${planName}`
            );


            lines.push(
                `出行日期：${travelDates}`
            );


            if (duration) {

                lines.push(
                    `行程时长：${duration}`
                );

            }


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
