let ratingForm = document.getElementById("rating-form");
let thankYou = document.getElementById("thank-you-message");
let thankName = document.getElementById("thankName");

/* Submits the rating form, hides it, and shows a personalized thank-you message. */
if (ratingForm) {
    ratingForm.addEventListener("submit", function (e) {
        e.preventDefault();
        thankName.textContent = document.getElementById("name").value;
        ratingForm.style.display = "none";
        thankYou.style.display = "flex";
        document.body.classList.add("thank-you-page");
        ratingForm.reset();
    });
}

/* Searches the menu items and shows only the matching sections. */
let searchInput = document.getElementById("search");
if (searchInput) {
    searchInput.addEventListener("input", function () {
        let search = this.value.toLowerCase();
        let sections = document.querySelectorAll("main section");
        let found = false;
        sections.forEach(section => {
            let match = section.textContent.toLowerCase().includes(search);
            section.style.display = match ? "block" : "none";
            if (match) found = true;
        });
        document.getElementById("no-results").style.display = found ? "none" : "block";
    });
}

/* Shows a confirmation message after a successful reservation. */
let form = document.getElementById("reservationForm");
let message = document.getElementById("reservationMessage");
if (form) {
    form.addEventListener("submit", function (event) {
        event.preventDefault();
        message.style.display = "block";
    });
}