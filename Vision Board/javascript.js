const board = document.getElementById("board");
board.style.backgroundImage = `url("${visionImages["slike/pluto.png"]}")`;
const addNoteBtn = document.getElementById("addNoteBtn");
const addImageBtn = document.getElementById("addImageBtn");
const addQuoteBtn = document.getElementById("addQuoteBtn");
const saveBtn = document.getElementById("saveBtn");
const clearBtn = document.getElementById("clearBtn");
const pngBtn = document.getElementById("pngBtn");
const pdfBtn = document.getElementById("pdfBtn");
const emailBtn = document.getElementById("emailBtn");
const emailModal = document.getElementById("emailModal");
const emailInput = document.getElementById("emailInput");
const sendEmailBtn = document.getElementById("sendEmailBtn");
const cancelEmailBtn = document.getElementById("cancelEmailBtn");

const colors = ["color1", "color2", "color3", "color4", "color5", "color6"];

const sampleImages = [
	visionImages["slike/slika1.png"],
	visionImages["slike/slika2.png"],
	visionImages["slike/slika3.png"],
	visionImages["slike/slika4.png"],
];

const sampleQuotes = [
	"“Svaka dovoljno napredna tehnologija jednaka je magiji.” –Arthur C. Clarke ",
	"“Tehnologija je riječ koja opisuje nešto što još ne funkcionira.” - Douglas Adams",
	"“Ne osnivate zajednice. Zajednice već postoje. Pitanje koje treba postaviti je kako im možete pomoći da budu bolje.”– Mark Zuckerberg",
];

function makeDraggable(el) {
	let offsetX, offsetY;

	const delBtn = document.createElement("button");
	delBtn.textContent = "📌";
	delBtn.className = "delete-btn";
	el.appendChild(delBtn);

	delBtn.addEventListener("click", (e) => {
		e.stopPropagation();
		el.remove();
	});

	el.addEventListener("mousedown", dragStart);

	function dragStart(e) {
		if (e.target === delBtn) return;
		offsetX = e.clientX - el.offsetLeft;
		offsetY = e.clientY - el.offsetTop;
		document.addEventListener("mousemove", drag);
		document.addEventListener("mouseup", dragEnd);
	}

	function drag(e) {
		e.preventDefault();
		el.style.left = e.clientX - offsetX + "px";
		el.style.top = e.clientY - offsetY + "px";
	}

	function dragEnd() {
		document.removeEventListener("mousemove", drag);
		document.removeEventListener("mouseup", dragEnd);
	}
}

addNoteBtn.addEventListener("click", () => {
	const note = document.createElement("div");
	note.className = "note " + colors[Math.floor(Math.random() * colors.length)];
	note.contentEditable = "true";
	note.style.left = Math.random() * 500 + "px";
	note.style.top = Math.random() * 300 + "px";
	note.textContent = "Napiši nešto...";
	makeDraggable(note);
	board.appendChild(note);
});

addImageBtn.addEventListener("click", () => {
	const div = document.createElement("div");
	div.className = "pinned-img";
	div.style.left = Math.random() * 400 + "px";
	div.style.top = Math.random() * 250 + "px";
	const img = document.createElement("img");
	img.src = sampleImages[Math.floor(Math.random() * sampleImages.length)];
	div.appendChild(img);
	makeDraggable(div);
	board.appendChild(div);
});

addQuoteBtn.addEventListener("click", () => {
	const q = document.createElement("div");
	q.className = "quote";
	q.textContent = sampleQuotes[Math.floor(Math.random() * sampleQuotes.length)];
	q.style.left = Math.random() * 400 + "px";
	q.style.top = Math.random() * 250 + "px";
	q.contentEditable = "true";
	makeDraggable(q);
	board.appendChild(q);
});

saveBtn.addEventListener("click", saveBoard);

function saveBoard() {
	const items = [];
	document.querySelectorAll("#board > div").forEach((el) => {
		const data = {
			type: el.classList.contains("note")
				? "note"
				: el.classList.contains("quote")
					? "quote"
					: "image",
			className: el.className,
			html: el.innerHTML,
			left: el.style.left,
			top: el.style.top,
		};
		items.push(data);
	});
	localStorage.setItem("visionBoardItems", JSON.stringify(items));
	alert("Board saved!");
}

function loadBoard() {
	const data = localStorage.getItem("visionBoardItems");
	if (!data) return;
	const items = JSON.parse(data);
	items.forEach((item) => {
		const div = document.createElement("div");
		div.className = item.className;
		div.style.left = item.left;
		div.style.top = item.top;
		div.innerHTML = item.html;
		div.querySelectorAll("img").forEach((img) => {
			const src = img.getAttribute("src");

			if (visionImages[src]) {
				img.src = visionImages[src];
			}
		});
		div.querySelectorAll(".delete-btn").forEach((btn) => btn.remove());
		if (item.type !== "image") div.contentEditable = "true";
		makeDraggable(div);
		board.appendChild(div);
	});
}
loadBoard();

clearBtn.addEventListener("click", () => {
	if (confirm("Clear the board?")) {
		board.innerHTML = "";
		localStorage.removeItem("visionBoardItems");
	}
});

async function captureBoard() {
  return await htmlToImage.toCanvas(board, {
    pixelRatio: 2,
    filter: (element) =>
      !element.classList?.contains("delete-btn")
  });
}

pngBtn.addEventListener("click", async () => {
  try {
    const canvas = await captureBoard();

    const image = canvas.toDataURL("image/png");

    const link = document.createElement("a");

    link.href = image;
    link.download = "vision-board.png";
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

    pdf.save("vision-board.pdf");

  } catch (error) {
    console.error(error);
    alert("PDF greška: " + error.message);
  }
});

emailBtn.addEventListener("click", () => {
	emailModal.style.display = "flex";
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

	const subject = encodeURIComponent("Vision Board");

	const body = encodeURIComponent("Šaljem ti svoj Vision Board.");

	window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;

	emailModal.style.display = "none";
});
