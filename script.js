// Pavaman Fitness Centre - Mobile Menu, Program Filter, Fee Calculator, Gallery & WhatsApp Form

document.addEventListener("DOMContentLoaded", function () {
    // 1. Mobile Navigation Menu Toggle
    const menuToggle = document.getElementById("menu-toggle");
    const navMenu = document.getElementById("nav-menu");

    if (menuToggle && navMenu) {
        menuToggle.addEventListener("click", function () {
            const isNowOpen = navMenu.classList.toggle("open");
            if (isNowOpen) {
                menuToggle.textContent = "Close";
                menuToggle.setAttribute("aria-expanded", "true");
            } else {
                menuToggle.textContent = "Menu";
                menuToggle.setAttribute("aria-expanded", "false");
            }
        });
    }

    // 2. Interactive Program Filter Tabs (programs.html)
    const filterButtons = document.querySelectorAll(".filter-btn");
    const programCards = document.querySelectorAll(".program-item");

    if (filterButtons.length > 0 && programCards.length > 0) {
        for (let i = 0; i < filterButtons.length; i++) {
            filterButtons[i].addEventListener("click", function () {
                for (let j = 0; j < filterButtons.length; j++) {
                    filterButtons[j].classList.remove("active-filter");
                }
                this.classList.add("active-filter");

                const chosenCategory = this.getAttribute("data-filter");

                for (let k = 0; k < programCards.length; k++) {
                    const cardCategory = programCards[k].getAttribute("data-category");
                    if (chosenCategory === "all" || cardCategory === chosenCategory) {
                        programCards[k].classList.remove("hidden-card");
                    } else {
                        programCards[k].classList.add("hidden-card");
                    }
                }
            });
        }
    }

    // 3. Interactive Membership Fee Calculator (programs.html)
    const calcButtons = document.querySelectorAll(".calc-plan-btn");
    const calcTitle = document.getElementById("calc-title");
    const calcBreakdown = document.getElementById("calc-breakdown");
    const calcTotal = document.getElementById("calc-total");
    const calcBonus = document.getElementById("calc-bonus");

    if (calcButtons.length > 0 && calcTitle && calcBreakdown && calcTotal && calcBonus) {
        for (let i = 0; i < calcButtons.length; i++) {
            calcButtons[i].addEventListener("click", function () {
                for (let j = 0; j < calcButtons.length; j++) {
                    calcButtons[j].classList.remove("active-plan-btn");
                }
                this.classList.add("active-plan-btn");

                const planName = this.getAttribute("data-plan");
                const basePrice = parseInt(this.getAttribute("data-base"), 10);
                const regFee = parseInt(this.getAttribute("data-reg"), 10);
                const bonusText = this.getAttribute("data-bonus");
                const totalAmount = basePrice + regFee;

                calcTitle.textContent = "Selected: " + planName + " Package";

                if (regFee > 0) {
                    calcBreakdown.textContent = "Base Price: ₹" + basePrice + "/- + Registration Fee: ₹" + regFee + "/-";
                } else {
                    calcBreakdown.textContent = "Exclusive Offer Price: ₹" + basePrice + "/- (No extra registration listed)";
                }

                calcTotal.textContent = "Total Payable: ₹" + totalAmount + "/-";
                calcBonus.textContent = "Benefit: " + bonusText;
            });
        }
    }

    // 4. Interactive Photo Gallery Viewer (gallery.html)
    const featuredImage = document.getElementById("featured-image");
    const featuredCaption = document.getElementById("featured-caption");
    const photoCounter = document.getElementById("photo-counter");
    const thumbnails = document.querySelectorAll(".gallery-thumb");
    const prevButton = document.getElementById("prev-photo");
    const nextButton = document.getElementById("next-photo");

    if (featuredImage && featuredCaption && thumbnails.length > 0) {
        let currentIndex = 0;

        function updateGallery(index) {
            for (let i = 0; i < thumbnails.length; i++) {
                thumbnails[i].classList.remove("active-thumb");
            }

            const selectedThumb = thumbnails[index];
            const imageSrc = selectedThumb.getAttribute("src");
            const imageAlt = selectedThumb.getAttribute("alt");

            featuredImage.setAttribute("src", imageSrc);
            featuredImage.setAttribute("alt", imageAlt);
            featuredCaption.textContent = imageAlt;
            if (photoCounter) {
                photoCounter.textContent = "Photo " + (index + 1) + " of " + thumbnails.length;
            }
            selectedThumb.classList.add("active-thumb");
        }

        for (let i = 0; i < thumbnails.length; i++) {
            thumbnails[i].addEventListener("click", function () {
                currentIndex = i;
                updateGallery(currentIndex);
            });
        }

        if (prevButton) {
            prevButton.addEventListener("click", function () {
                currentIndex = (currentIndex - 1 + thumbnails.length) % thumbnails.length;
                updateGallery(currentIndex);
            });
        }

        if (nextButton) {
            nextButton.addEventListener("click", function () {
                currentIndex = (currentIndex + 1) % thumbnails.length;
                updateGallery(currentIndex);
            });
        }
    }

    // 5. Inquiry Form Validation & WhatsApp Redirect to Pavaman Fitness Centre
    const inquiryForm = document.getElementById("inquiry-form");
    const nameInput = document.getElementById("full-name");
    const phoneInput = document.getElementById("phone-number");
    const messageInput = document.getElementById("user-message");
    const goalCheckboxes = document.querySelectorAll('input[name="fitnessGoal"]');
    const annualCheckbox = document.querySelector('input[name="annualOffer"]');
    const feedbackText = document.getElementById("form-feedback");

    if (inquiryForm && nameInput && phoneInput && messageInput && feedbackText) {
        inquiryForm.addEventListener("submit", function (event) {
            event.preventDefault();

            const cleanName = nameInput.value.trim();
            const cleanPhone = phoneInput.value.trim();
            const cleanMessage = messageInput.value.trim();
            const digitsOnly = cleanPhone.replace(/\D/g, "");

            const selectedPrograms = [];
            for (let i = 0; i < goalCheckboxes.length; i++) {
                if (goalCheckboxes[i].checked) {
                    selectedPrograms.push(goalCheckboxes[i].value);
                }
            }

            const wantsAnnualOffer = annualCheckbox && annualCheckbox.checked;

            if (cleanName.length < 2) {
                feedbackText.classList.remove("valid-msg");
                feedbackText.textContent = "Please enter your full name (at least 2 characters).";
                return false;
            }

            if (digitsOnly.length < 10) {
                feedbackText.classList.remove("valid-msg");
                feedbackText.textContent = "Please enter a valid 10-digit phone or WhatsApp number after +91.";
                return false;
            }

            if (selectedPrograms.length === 0 && !wantsAnnualOffer) {
                feedbackText.classList.remove("valid-msg");
                feedbackText.textContent = "Please select at least one program or tick the Annual Offer box.";
                return false;
            }

            if (cleanMessage.length < 5) {
                feedbackText.classList.remove("valid-msg");
                feedbackText.textContent = "Please enter your preferred timing (IST) or question.";
                return false;
            }

            const formattedPhone = cleanPhone.indexOf("+91") === 0 ? cleanPhone : "+91 " + digitsOnly;
            const programsSummary = selectedPrograms.length > 0 ? selectedPrograms.join(", ") : "None selected";
            const annualSummary = wantsAnnualOffer ? "Yes — interested in Annual Offer (12 + 1 Months Free — ₹7,999/-)" : "No";

            const whatsappText =
                "Hi Pavaman Fitness Centre, my name is " + cleanName +
                " (Phone/WhatsApp: " + formattedPhone + "). " +
                "Programs interested in: " + programsSummary + ". " +
                "Annual Offer inquiry: " + annualSummary + ". " +
                "Preferred Timing (IST) / Note: " + cleanMessage;

            const whatsappUrl = "https://wa.me/919980307090?text=" + encodeURIComponent(whatsappText);

            feedbackText.classList.add("valid-msg");
            feedbackText.textContent = "Opening WhatsApp to Pavaman Fitness Centre with your inquiry...";
            window.open(whatsappUrl, "_blank");
            return false;
        });
    }
});