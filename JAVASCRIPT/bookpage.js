const destParam = new URLSearchParams(window.location.search).get("dest");
if (destParam && trailSelect) {
    for (let i = 0; i < trailSelect.options.length; i++) {
        if (trailSelect.options[i].value.toLowerCase() === destParam.toLowerCase()) {
            trailSelect.selectedIndex = i;
            break;
        }
    }
}

const calendarGrid = document.getElementById("calendar-grid");
const dateInput = document.getElementById("date");
const bookingForm = document.getElementById("booking-form");
const guestInput = document.getElementById("guest-name");
const trailSelect = document.getElementById("trail");
const serviceSelect = document.getElementById("service");
const peopleInput = document.getElementById("people");

const dayButtons = calendarGrid.getElementsByClassName("cal-day");
const extraRows = document.getElementsByClassName("extra-row");
const extraNotifs = document.getElementsByClassName("extra-notif");

const monthNames = {
    "01": "Jan",
    "02": "Feb",
    "03": "Mar",
    "04": "Apr",
    "05": "May",
    "06": "Jun",
    "07": "Jul",
    "08": "Aug",
    "09": "Sep",
    "10": "Oct",
    "11": "Nov",
    "12": "Dec"
};

for (let i = 0; i < dayButtons.length; i++) {
    dayButtons[i].addEventListener("click", function () {
        const clickedDate = this.getAttribute("data-date");

        if (this.disabled) {
            return;
        }

        if (!clickedDate) {
            return;
        }

        for (let j = 0; j < dayButtons.length; j++) {
            dayButtons[j].classList.remove("is-selected");
        }

        this.classList.add("is-selected");
        dateInput.value = clickedDate;
    });
}

dateInput.addEventListener("change", function () {
    const chosenDate = dateInput.value;

    for (let i = 0; i < dayButtons.length; i++) {
        const buttonDate = dayButtons[i].getAttribute("data-date");
        dayButtons[i].classList.remove("is-selected");

        if (buttonDate === chosenDate) {
            dayButtons[i].classList.add("is-selected");
        }
    }
});
bookingForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const guestName = guestInput.value;
    const trail = trailSelect.value;
    const service = serviceSelect.value;
    const people = peopleInput.value;
    const chosenDate = dateInput.value;

    if (guestName === "") {
        return;
    }

    if (chosenDate === "") {
        return;
    }

    const parts = chosenDate.split("-");
    const niceDate = monthNames[parts[1]] + " " + Number(parts[2]);

    const newBooking = {
        date: niceDate,
        guest: guestName,
        route: trail,
        type: service,
        guests: people
    };
    for (let i = 0; i < extraRows.length; i++) {
        if (extraRows[i].classList.contains("hidden-item")) {
            const cells = extraRows[i].getElementsByTagName("td");
            cells[0].textContent = newBooking.date;
            cells[1].textContent = newBooking.guest;
            cells[2].textContent = newBooking.route;
            cells[3].textContent = newBooking.type;
            cells[4].textContent = newBooking.guests;
            extraRows[i].classList.remove("hidden-item");
            break;
        }
    }
    for (let i = 0; i < dayButtons.length; i++) {
        const buttonDate = dayButtons[i].getAttribute("data-date");

        if (buttonDate === chosenDate) {
            dayButtons[i].classList.remove("is-selected");
            dayButtons[i].classList.add("is-booked");
        }
    }

    for (let i = 0; i < extraNotifs.length; i++) {
        if (extraNotifs[i].classList.contains("hidden-item")) {
            const msg = extraNotifs[i].getElementsByTagName("p")[0];
            msg.textContent = newBooking.guest + " booked " + newBooking.route + " (" + newBooking.date + ").";
            extraNotifs[i].classList.remove("hidden-item");
            break;
        }
    }

    guestInput.value = "";
});


