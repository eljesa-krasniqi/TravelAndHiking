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