document.addEventListener("DOMContentLoaded", function () {
    const form = document.querySelector("form");
    const nameInput = document.getElementById("name");

    // Prevent typing non-alphabets in Name
    nameInput.addEventListener("input", function () {
        this.value = this.value.replace(/[^A-Za-z ]/g, ""); 
    });

    form.addEventListener("submit", function (event) {
        event.preventDefault();
        let isValid = true;

        // Clear old errors
        document.querySelectorAll(".error").forEach(e => e.textContent = "");

        // Validate Name
        const nameValue = nameInput.value.trim();
        if (!nameValue) {
            document.getElementById("nameError").textContent = "Name is required";
            isValid = false;
        }

        // Validate Profile Image
        const profile = document.querySelector("input[name='profile']:checked");
        const profileImg = profile ? profile.nextElementSibling.src : "";if (!profile) {
            document.getElementById("profileError").textContent = "Select a profile image";
            isValid = false;
        }

        // Validate Gender
        const gender = document.querySelector("input[name='gender']:checked");
        if (!gender) {
            document.getElementById("genderError").textContent = "Select gender";
            isValid = false;
        }

        // Validate Department
        const departments = [];
        document.querySelectorAll("input[type='checkbox']:checked").forEach(cb => {
            departments.push(cb.value);
        });
        if (departments.length === 0) {
            document.getElementById("deptError").textContent = "Select at least one department";
            isValid = false;
        }

        // Validate Salary
        const salary = document.getElementById("salary").value;
        if (!salary) {
            alert("Please select salary!");
            isValid = false;
        }

        // Validate Start Date
        const selects = document.querySelectorAll(".form-row select");
        const day = selects[0].value !== "Day" ? selects[0].value : "";
        const month = selects[1].value !== "Month" ? selects[1].value : "";
        const year = selects[2].value !== "Year" ? selects[2].value : "";
        const startDate = day && month && year ? `${day} ${month} ${year}` : "";
        if (!startDate) {
            alert("Please select a valid start date!");
            isValid = false;
        }

        if (!isValid) return; // stop saving if invalid

        // Create employee object
        const employee = {
            name: nameValue,
            profileImage: profileImg,
            gender: gender.value,
            departments: departments,
            salary: salary,
            startDate: startDate,
            note: document.getElementById("note").value.trim()
        };

        // Save in local storage
        let employees = JSON.parse(localStorage.getItem("employees")) || [];
        employees.push(employee);
        localStorage.setItem("employees", JSON.stringify(employees));

        alert("Data saved successfully!");
        form.reset();
    });

    // Reset clears errors too
    form.addEventListener("reset", function () {
        document.querySelectorAll(".error").forEach(e => e.textContent = "");
    });
});
