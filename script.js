function calculateAge() {
    const dobInput = document.getElementById("dob").value;
    const result = document.getElementById("result");

    // Input validation
    if (!dobInput) {
        result.innerHTML = "⚠ Please select your date of birth.";
        return;
    }

    const dob = new Date(dobInput);
    const today = new Date();

    // Check if user selected a future date
    if (dob > today) {
        result.innerHTML = "⚠ Date of birth cannot be in the future.";
        return;
    }

    let years = today.getFullYear() - dob.getFullYear();
    let months = today.getMonth() - dob.getMonth();
    let days = today.getDate() - dob.getDate();

    // Fix negative day
    if (days < 0) {
        months--;

        // Get total days in previous month
        let previousMonthDays = new Date(today.getFullYear(), today.getMonth(), 0).getDate();
        days += previousMonthDays;
    }

    // Fix negative month
    if (months < 0) {
        years--;
        months += 12;
    }

    // Final output
    result.innerHTML = `
        🎉 Your Age:<br>
        <strong>${years}</strong> years,
        <strong>${months}</strong> months,
        <strong>${days}</strong> days.
    `;
}