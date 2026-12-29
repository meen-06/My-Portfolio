
// ==========================================
// CONTACT PAGE JAVASCRIPT
// ==========================================

document.addEventListener("DOMContentLoaded", function () {


    // ================= GET HTML ELEMENTS =================

    const contactEmail =
        document.getElementById("contactEmail");

    const copyButton =
        document.getElementById("copyEmail");

    const copyStatus =
        document.getElementById("copyStatus");

    const messageForm =
        document.getElementById("messageForm");

    const visitorName =
        document.getElementById("visitorName");

    const visitorEmail =
        document.getElementById("visitorEmail");

    const messageSubject =
        document.getElementById("messageSubject");

    const visitorMessage =
        document.getElementById("visitorMessage");

    const charCount =
        document.getElementById("charCount");

    const formStatus =
        document.getElementById("formStatus");


    // ================= SAFETY CHECK =================

    if (!messageForm || !contactEmail) {

        return;

    }


    // ================= EMAIL ADDRESS =================

    const recipientEmail =
        contactEmail.textContent.trim();


    // ================= COPY EMAIL ADDRESS =================

    copyButton.addEventListener("click", async function () {

        try {

            await navigator.clipboard.writeText(
                recipientEmail
            );

            copyStatus.textContent =
                "Email address copied!";

            copyButton.textContent =
                "Copied ✓";

            setTimeout(function () {

                copyStatus.textContent = "";

                copyButton.textContent =
                    "Copy Email Address";

            }, 3000);

        } catch (error) {

            copyStatus.textContent =
                "Please select and copy the email manually.";

        }

    });


    // ================= MESSAGE CHARACTER COUNTER =================

    function updateCharacterCount() {

        const currentLength =
            visitorMessage.value.length;

        charCount.textContent =
            currentLength;

        if (currentLength >= 450) {

            charCount.style.color = "#8c1420";

        } else {

            charCount.style.color = "";

        }

    }


    visitorMessage.addEventListener(
        "input",
        updateCharacterCount
    );


    updateCharacterCount();


    // ================= CONTACT FORM SUBMISSION =================

    messageForm.addEventListener("submit", function (event) {


        // Prevent normal form submission

        event.preventDefault();


        // Validate form fields

        if (!messageForm.reportValidity()) {

            return;

        }


        // Get visitor information

        const name =
            visitorName.value.trim();

        const email =
            visitorEmail.value.trim();

        const subject =
            messageSubject.value;

        const message =
            visitorMessage.value.trim();


        // Check empty spaces

        if (!name || message.length < 10) {

            formStatus.hidden = false;

            formStatus.textContent =
                "Please enter your name and a message " +
                "of at least 10 characters.";

            return;

        }


        // Check if portfolio email has been customised

        if (recipientEmail === "yourname@example.com") {

            formStatus.hidden = false;

            formStatus.textContent =
                "The portfolio email address has not " +
                "been configured yet.";

            return;

        }


        // Prepare email subject

        const emailSubject =
            "Portfolio Contact: " + subject;


        // Prepare email message

        const emailBody =
            "Hello Sharmeen,\n\n" +

            message + "\n\n" +

            "--------------------------------\n" +

            "Sender Name: " + name + "\n" +

            "Sender Email: " + email + "\n" +

            "Subject: " + subject + "\n\n" +

            "Sent through My Personal Portfolio.";


        // Create email application link

        const mailtoLink =
            "mailto:" + recipientEmail +

            "?subject=" +
            encodeURIComponent(emailSubject) +

            "&body=" +
            encodeURIComponent(emailBody);


        // Display status message

        formStatus.hidden = false;

        formStatus.textContent =
            "Thank you, " + name + "! " +

            "Your email draft is ready. " +

            "Please send it using your email application. " +

            "If it does not open, use the email address above.";


        // Open visitor's email application

        window.location.href = mailtoLink;

    });


    // ================= RESET CONTACT FORM =================

    messageForm.addEventListener("reset", function () {

        setTimeout(function () {

            updateCharacterCount();

            formStatus.hidden = true;

            formStatus.textContent = "";

        }, 0);

    });


    // ================= COMPLETED =================

    console.log("Contact page loaded successfully.");

});
