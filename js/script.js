addRow();

function addRow() {

    const row = `
    <tr>
        <td>
            <input type="text" class="form-control subject">
        </td>

        <td>
            <input type="number" class="form-control credit">
        </td>

        <td>
    <select class="form-control grade"
            onchange="updateGradePoint(this)">
        <option value="">Select Grade</option>
        <option value="4.0">A+</option>
        <option value="4.0">A</option>
        <option value="3.7">A-</option>
        <option value="3.3">B+</option>
        <option value="3.0">B</option>
        <option value="2.7">B-</option>
        <option value="2.3">C+</option>
        <option value="2.0">C</option>
        <option value="1.7">C-</option>
        <option value="1.3">D+</option>
        <option value="1.0">D</option>
        <option value="0.0">E</option>
    </select>
</td>

<td class="point">0.0</td>
        <td>
            <button class="btn btn-danger"
            onclick="removeRow(this)">
            X
            </button>
        </td>
    </tr>
    `;

    document.getElementById("tableBody")
        .insertAdjacentHTML("beforeend", row);
}

function removeRow(btn){
    btn.closest("tr").remove();
}

function updateGradePoint(select){

    const row = select.closest("tr");

    row.querySelector(".point").innerText =
        select.value;
}

function calculateGPA(){

    let totalCredits = 0;
    let totalPoints = 0;

    document.querySelectorAll("#tableBody tr")
    .forEach(row => {

        const credit =
        Number(row.querySelector(".credit").value);

        const point =
        Number(row.querySelector(".point").innerText);

        totalCredits += credit;
        totalPoints += credit * point;
    });

    let gpa = 0;

    if(totalCredits > 0){
        gpa = totalPoints / totalCredits;
    }

    document.getElementById("gpaResult")
        .innerText = gpa.toFixed(2);
}