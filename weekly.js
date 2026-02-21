const days = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
const calendarBody = document.getElementById("calendarBody");
const halfToggle = document.getElementById("halfToggle");
const saveBtn = document.getElementById("saveBtn");
const cancelBtn = document.getElementById("cancelBtn");

function createCell() {
    const td = document.createElement("td");
    td.className = "border p-2";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.className = "h-4 w-4";

    const select = document.createElement("select");
    select.className = "hidden border text-xs p-1 mt-1";
    select.innerHTML = `
        <option>Full Day</option>
        <option>1st Half</option>
        <option>2nd Half</option>
    `;

    checkbox.addEventListener("change", () => {
        if (checkbox.checked && halfToggle.checked) {
            select.classList.remove("hidden");
        } else {
            select.classList.add("hidden");
        }
    });

    td.appendChild(checkbox);
    td.appendChild(select);

    return td;
}

function generateTable() {
    calendarBody.innerHTML = "";

    days.forEach(day => {
        const tr = document.createElement("tr");

        const dayCell = document.createElement("td");
        dayCell.textContent = day;
        dayCell.className = "border p-2 text-left font-medium";
        tr.appendChild(dayCell);

        for (let i = 0; i < 6; i++) {
            tr.appendChild(createCell());
        }

        calendarBody.appendChild(tr);
    });
}

halfToggle.addEventListener("change", generateTable);

saveBtn.addEventListener("click", () => {
    alert("Data Saved Successfully!");
});

cancelBtn.addEventListener("click", () => {
    generateTable();
    halfToggle.checked = false;
});

generateTable();