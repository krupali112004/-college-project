
function addStudent(event) {
    event.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const course = document.getElementById("course").value;

    const table = document.getElementById("studentTable");

    const row = table.insertRow();

    row.innerHTML = `
        <td>${escapeHTML(name)}</td>
        <td>${escapeHTML(email)}</td>
        <td>${escapeHTML(course)}</td>
        <td><button type="button" onclick="this.closest('tr').remove()">Delete</button></td>
    `;

    event.target.reset();
}

function escapeHTML(value) {
    return value.replace(/[&<>"']/g, char => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
    })[char]);
}

function markAttendance(button) {
    button.textContent = "Present";
    button.disabled = true;
}
