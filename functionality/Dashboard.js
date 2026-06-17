document.addEventListener("DOMContentLoaded", function () {
    const tableBody = document.querySelector("table tbody");
    const addUserBtn = document.querySelector("button");

    // Load employees from localStorage
    let employees = JSON.parse(localStorage.getItem("employees")) || [];

    // Function to render employees
    function renderEmployees() {
        tableBody.innerHTML = ""; // clear old rows

        employees.forEach((emp, index) => {
            const row = document.createElement("tr");

            row.innerHTML = `
                <td style="text-align:left;">
                    <img src="${emp.profileImage}" 
                         alt="Profile" 
                         style="width:35px; height:35px; border-radius:50%; vertical-align:middle; margin-right:8px;">
                    <span>${emp.name}</span>
                </td>
                <td>${emp.gender}</td>
                <td>${emp.departments.join(", ")}</td>
                <td><i class="fa-solid fa-indian-rupee-sign"></i> ${emp.salary}</td>
                <td>${emp.startDate}</td>
                <td>
                    <i class="fa-solid fa-trash" data-index="${index}" style="cursor:pointer; color:red;"></i>
                    <i class="fa-solid fa-pen" data-index="${index}" style="cursor:pointer; color:green;"></i>
                </td>
            `;
            tableBody.appendChild(row);
        });
    }

    // Render initially
    renderEmployees();

    // Delete employee
    tableBody.addEventListener("click", function (e) {
        if (e.target.classList.contains("fa-trash")) {
            const index = e.target.getAttribute("data-index");
            employees.splice(index, 1); // remove from array
            localStorage.setItem("employees", JSON.stringify(employees)); // update storage
            renderEmployees(); // re-render
        }
    });

});
