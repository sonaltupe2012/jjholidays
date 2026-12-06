
document.addEventListener("DOMContentLoaded", function () {

    // 1. WhatsApp enquiry form
    const form = document.getElementById("enquiryForm");

    if (form) {
        form.addEventListener("submit", function (event) {
            event.preventDefault();

            const inputs = form.querySelectorAll("input");

            const name = inputs[0].value;
            const email = inputs[1].value;
            const destination = inputs[2].value;
            const message = form.querySelector("textarea").value;

            const phoneNumber = "919404102242";

            const whatsappMessage =
                "Hello Journey Junction Holidays!" +
                "\nName: " + name +
                "\nEmail: " + email +
                "\nDestination: " + destination +
                "\nMessage: " + message;

            window.open(
                "https://wa.me/" + phoneNumber +
                "?text=" + encodeURIComponent(whatsappMessage),
                "_blank"
            );
        });
    }

    // 2. Automatic image slider
    const slides = document.querySelectorAll(".slide");

    if (slides.length > 1) {
        let currentSlide = 0;

        setInterval(function () {
            slides[currentSlide].classList.remove("active");
            currentSlide = (currentSlide + 1) % slides.length;
            slides[currentSlide].classList.add("active");
        }, 3000);
    }

    // 3. Package details popup
    window.showDetails = function (title, description) {
        document.getElementById("popupTitle").textContent = title;
        document.getElementById("popupDescription").textContent = description;
        document.getElementById("packagePopup").style.display = "flex";
    };

    window.closeDetails = function () {
        document.getElementById("packagePopup").style.display = "none";
    };

});
