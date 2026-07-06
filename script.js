const ageForm = document.getElementById("ageForm");
const dayInput = document.getElementById("day");
const monthInput = document.getElementById("month");
const yearInput = document.getElementById("year");
const errorText = document.getElementById("error");
const resultBox = document.getElementById("result");

const yearsSpan = document.getElementById("years");
const monthsSpan = document.getElementById("months");
const daysSpan = document.getElementById("days");

ageForm.addEventListener("submit", function (e) {
    e.preventDefault();

    errorText.textContent = "";
    resultBox.classList.add("hidden");

    const day = parseInt(dayInput.value);
    const month = parseInt(monthInput.value);
    const year = parseInt(yearInput.value);

    if (!day || !month || !year) {
        errorText.textContent = "Please fill in all fields.";
        return;
    }

    const birthDate = new Date(year, month - 1, day);
    const today = new Date();

    const isValidDate =
        birthDate.getDate() === day &&
        birthDate.getMonth() === month - 1 &&
        birthDate.getFullYear() === year;

    if (!isValidDate) {
        errorText.textContent = "That date doesn't seem to be valid.";
        return;
    }

    if (birthDate > today) {
        errorText.textContent = "Date of birth cannot be in the future.";
        return;
    }

    const age = calculateAge(birthDate, today);

    yearsSpan.textContent = age.years;
    monthsSpan.textContent = age.months;
    daysSpan.textContent = age.days;

    resultBox.classList.remove("hidden");
});

function calculateAge(birthDate, today) {
    let years = today.getFullYear() - birthDate.getFullYear();
    let months = today.getMonth() - birthDate.getMonth();
    let days = today.getDate() - birthDate.getDate();

    // if days are negative, borrow days from the previous month
    if (days < 0) {
        months--;
        // number of days in the month before today's month
        const prevMonth = new Date(today.getFullYear(), today.getMonth(), 0);
        days += prevMonth.getDate();
    }

    // if months are negative, borrow a year
    if (months < 0) {
        years--;
        months += 12;
    }

    return { years, months, days };
}
