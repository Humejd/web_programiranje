const modal = document.getElementById("taskModal");
const taskInput = document.getElementById("taskInput");
const board = document.querySelector(".board");
const pngBtn = document.getElementById("pngBtn");
const pdfBtn = document.getElementById("pdfBtn");
const emailBtn = document.getElementById("emailBtn");
const emailModal = document.getElementById("emailModal");
const emailInput = document.getElementById("emailInput");
const sendEmailBtn = document.getElementById("sendEmailBtn");
const cancelEmailBtn = document.getElementById("cancelEmailBtn");

document.getElementById("addTaskBtn").addEventListener("click", () => {
    modal.style.display = "block";
    taskInput.value = "";
    taskInput.focus();
});


document.getElementById("modalAdd").addEventListener("click", () => {
    let text = taskInput.value.trim();
    if (text === "") return;

    const task = createTask(text);
    document.querySelector('[data-status="todo"] .taskList').appendChild(task);

    modal.style.display = "none";
});

document.getElementById("modalCancel").addEventListener("click", () => {
    modal.style.display = "none";
});



function createTask(text) {
    const task = document.createElement("div");
    task.classList.add("task");
    task.textContent = text;

    task.draggable = true;

    task.addEventListener("dragstart", () => {
        task.classList.add("dragging");
    });

    task.addEventListener("dragend", () => {
        task.classList.remove("dragging");
    });

    return task;
}


document.querySelectorAll(".taskList").forEach(list => {
    list.addEventListener("dragover", e => {
        e.preventDefault();

        const dragging = document.querySelector(".dragging");

        if (dragging) {
            list.appendChild(dragging);
        }
    });
});

const clearModal = document.getElementById("clearModal");

document.getElementById("clearBoardBtn").addEventListener("click", () => {
    clearModal.style.display = "block";
});


document.getElementById("clearYes").addEventListener("click", () => {
    document.querySelectorAll(".taskList").forEach(list => list.innerHTML = "");
    clearModal.style.display = "none";
});


document.getElementById("clearNo").addEventListener("click", () => {
    clearModal.style.display = "none";
});

window.addEventListener("click", e => {
    if (e.target === clearModal) {
        clearModal.style.display = "none";
    }
});


const script = document.createElement("script");
script.src = "https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js";
document.body.appendChild(script);

window.addEventListener("click", e => {
    if (e.target === modal) {
        modal.style.display = "none";
    }
});
async function captureBoard() {
    return await htmlToImage.toCanvas(board, {
        pixelRatio: 2,
        backgroundColor: "#f2f2f2"
    });
}

pngBtn.addEventListener("click", async () => {
    try {
        const canvas = await captureBoard();

        const image = canvas.toDataURL("image/png");

        const link = document.createElement("a");

        link.href = image;
        link.download = "kanban-board.png";
        link.click();

    } catch (error) {
        console.error(error);
        alert("PNG greška: " + error.message);
    }
});

pdfBtn.addEventListener("click", async () => {
    try {
        const canvas = await captureBoard();

        const { jsPDF } = window.jspdf;

        const pdf = new jsPDF({
            orientation: "landscape",
            unit: "px",
            format: [canvas.width, canvas.height]
        });

        const image = canvas.toDataURL("image/png");

        pdf.addImage(image, "PNG", 0, 0, canvas.width, canvas.height);

        pdf.save("kanban-board.pdf");

    } catch (error) {
        console.error(error);
        alert("PDF greška: " + error.message);
    }
});
emailBtn.addEventListener("click", () => {
    emailModal.style.display = "block";
    emailInput.value = "";
    emailInput.focus();
});

cancelEmailBtn.addEventListener("click", () => {
    emailModal.style.display = "none";
});

window.addEventListener("click", (e) => {
    if (e.target === emailModal) {
        emailModal.style.display = "none";
    }
});

sendEmailBtn.addEventListener("click", () => {
    const email = emailInput.value.trim();

    if (!email || !emailInput.checkValidity()) {
        alert("Unesite ispravnu e-mail adresu.");
        return;
    }

    const subject = encodeURIComponent("Kanban Board");

    const body = encodeURIComponent(
        "Šaljem ti svoju Kanban ploču."
    );

    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;

    emailModal.style.display = "none";
});
