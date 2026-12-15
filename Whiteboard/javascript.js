const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");

const colorPicker = document.getElementById("colorPicker");
const brushSize = document.getElementById("brushSize");
const clearBtn = document.getElementById("clearBtn");
const saveBtn = document.getElementById("saveBtn");
const eraserBtn = document.getElementById("eraserBtn");
const pdfBtn = document.getElementById("pdfBtn");
const emailBtn = document.getElementById("emailBtn");
const emailModal = document.getElementById("emailModal");
const emailInput = document.getElementById("emailInput");
const emailSend = document.getElementById("emailSend");
const emailCancel = document.getElementById("emailCancel");

let drawing = false;
let currentColor = colorPicker.value;
let isErasing = false;

function startDraw(e) {
	drawing = true;
	draw(e);
}

function endDraw() {
	drawing = false;
	ctx.beginPath();
}

function draw(e) {
	if (!drawing) return;

	const rect = canvas.getBoundingClientRect();

	const scaleX = canvas.width / rect.width;
	const scaleY = canvas.height / rect.height;

	const clientX = e.clientX || e.touches?.[0]?.clientX;
	const clientY = e.clientY || e.touches?.[0]?.clientY;

	const x = (clientX - rect.left) * scaleX;
	const y = (clientY - rect.top) * scaleY;

	ctx.lineWidth = brushSize.value;
	ctx.lineCap = "round";
	ctx.strokeStyle = isErasing ? "#FFFFFF" : currentColor;

	ctx.lineTo(x, y);
	ctx.stroke();
	ctx.beginPath();
	ctx.moveTo(x, y);
}

canvas.addEventListener("mousedown", startDraw);
canvas.addEventListener("mouseup", endDraw);
canvas.addEventListener("mousemove", draw);

canvas.addEventListener("touchstart", startDraw);
canvas.addEventListener("touchmove", (e) => {
	draw(e);
	e.preventDefault();
});
canvas.addEventListener("touchend", endDraw);

colorPicker.addEventListener("input", () => {
	currentColor = colorPicker.value;
	isErasing = false;
});

eraserBtn.addEventListener("click", () => {
	isErasing = !isErasing;
	eraserBtn.textContent = isErasing ? "Piši" : "Briši";
});

clearBtn.addEventListener("click", () => {
	ctx.clearRect(0, 0, canvas.width, canvas.height);
});

saveBtn.addEventListener("click", () => {
	const image = canvas.toDataURL("image/png");
	const link = document.createElement("a");
	link.href = image;
	link.download = "moj_crtez.png";
	link.click();
});

pdfBtn.addEventListener("click", () => {
	const { jsPDF } = window.jspdf;

	const pdf = new jsPDF({
		orientation: "landscape",
		unit: "px",
		format: [canvas.width, canvas.height],
	});

	const image = canvas.toDataURL("image/png");

	pdf.addImage(image, "PNG", 0, 0, canvas.width, canvas.height);
	pdf.save("whiteboard.pdf");
});

emailBtn.addEventListener("click", () => {
	emailModal.style.display = "block";
	emailInput.value = "";
	emailInput.focus();
});

emailCancel.addEventListener("click", () => {
	emailModal.style.display = "none";
});

window.addEventListener("click", (e) => {
	if (e.target === emailModal) {
		emailModal.style.display = "none";
	}
});

emailSend.addEventListener("click", () => {
	const email = emailInput.value.trim();

	if (!emailInput.checkValidity()) {
		emailInput.reportValidity();
		return;
	}

	const subject = encodeURIComponent("Whiteboard");
	const body = encodeURIComponent("U prilogu se nalazi moj Whiteboard crtež.");

	window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;

	emailModal.style.display = "none";
});
