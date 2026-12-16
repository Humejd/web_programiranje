
const statements = [
    "Putovao je van zemlje.",
    "Letio je avionom.",
    "Ima više od troje braće i sestara.",
    "Ima pet kućnih ljubimaca.",
    "Voli jesti kisele krastavce.",
    "Igra košarku.",
    "Voli Disneyjeve crtane filmove.",
    "Voli crtati.",
    "Voli HTML.",
    "Zna roniti.",
    "Omiljena boja mu je narandžasta.",
    "Ne voli plažu.",
    "SLOBODAN PROSTOR",
    "Dobar je u matematici.",
    "Nema kućne ljubimce.",
    "Ne voli čokoladu.",
    "Boji se pauka.",
    "Voli peći kolačiće.",
    "Svira instrument.",
    "Alergičan je na mačke ili pse.",
    "Slavi rođendan u oktobru.",
    "Voli jesti sir.",
    "Igra online igre.",
    "Ne voli pizzu.",
    "Voli pjevati."
];

const winningLines = [
    [0, 1, 2, 3, 4],
    [5, 6, 7, 8, 9],
    [10, 11, 12, 13, 14],
    [15, 16, 17, 18, 19],
    [20, 21, 22, 23, 24],
    [0, 5, 10, 15, 20],
    [1, 6, 11, 16, 21],
    [2, 7, 12, 17, 22],
    [3, 8, 13, 18, 23],
    [4, 9, 14, 19, 24],
    [0, 6, 12, 18, 24],
    [4, 8, 12, 16, 20]
];

const board = document.getElementById("bingoBoard");
const counter = document.getElementById("counter");
const result = document.getElementById("result");
const resetBtn = document.getElementById("resetBtn");
const pdfBtn = document.getElementById("pdfBtn");

function createBoard() {
    board.innerHTML = "";
    result.textContent = "";

    statements.forEach((statement, index) => {
        const cell = document.createElement("div");
        const text = document.createElement("span");

        cell.className = "bingo-cell";
        text.textContent = statement;

        cell.appendChild(text);

        if (index === 12) {
            cell.classList.add("free");
        } else {
            const input = document.createElement("input");

            input.type = "text";
            input.placeholder = "Inicijali";
            input.maxLength = 8;
            input.setAttribute("aria-label", statement);

            input.addEventListener("input", () => {
                cell.classList.toggle(
                    "filled",
                    input.value.trim() !== ""
                );

                checkBingo();
            });

            cell.appendChild(input);
        }

        board.appendChild(cell);
    });

    checkBingo();
}

function checkBingo() {
    const cells = Array.from(board.children);
    const usedInitials = {};
    const filled = [];

    cells.forEach((cell, index) => {
        cell.classList.remove("winner");

        if (index === 12) {
            filled[index] = true;
            return;
        }

        const input = cell.querySelector("input");
        const initials = input.value
            .trim()
            .toUpperCase()
            .replace(/[.\s]/g, "");

        filled[index] = initials !== "";

        if (initials) {
            usedInitials[initials] =
                (usedInitials[initials] || 0) + 1;
        }
    });

    const totalFilled = filled.filter(Boolean).length - 1;

    counter.textContent = `${totalFilled} / 24`;

    const invalid = Object.values(usedInitials)
        .some(count => count > 2);

    if (invalid) {
        result.textContent =
            "Isti inicijali mogu se upisati najviše dva puta.";

        result.style.color = "#b91c1c";
        return;
    }

    const completedLines = winningLines.filter(line =>
        line.every(index => filled[index])
    );

    completedLines.forEach(line => {
        line.forEach(index => {
            cells[index].classList.add("winner");
        });
    });

    result.style.color = "#166534";

    result.textContent = completedLines.length > 0
        ? "BINGO! Uspješno si popunio cijeli red!"
        : "";
}

resetBtn.addEventListener("click", () => {
    createBoard();
});

pdfBtn.addEventListener("click", async () => {
    const content = document.getElementById("contentToConvert");

    const options = {
        margin: 8,
        filename: "Bingo.pdf",
        image: {
            type: "jpeg",
            quality: 0.98
        },
        html2canvas: {
            scale: 2,
            windowWidth: 1100
        },
        jsPDF: {
            unit: "mm",
            format: "a4",
            orientation: "landscape"
        },
        pagebreak: {
            avoid: ".bingo-cell"
        }
    };

    try {
        await html2pdf()
            .set(options)
            .from(content)
            .save();
    } catch (error) {
        alert("PDF nije moguće preuzeti.");
    }
});

createBoard();
