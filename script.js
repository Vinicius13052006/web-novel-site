document.addEventListener("DOMContentLoaded", () => {

    const reader = document.getElementById("reader");
    const titleEl = document.getElementById("readerTitle");
    const chapEl = document.getElementById("readerChap");
    const contentEl = document.getElementById("chapterContent");

    const btnClose = document.getElementById("btnCloseReader");
    const btnPrev = document.getElementById("prevChap");
    const btnNext = document.getElementById("nextChap");

    const btnHero = document.getElementById("btnHeroRead");

    // 🔥 NOVA PAGINA DA NOVEL
    const novelPage = document.getElementById("novelPage");
    const novelTitlePage = document.getElementById("novelTitle");
    const chapterList = document.getElementById("chapterList");
    const closeNovelPage = document.getElementById("closeNovelPage");

    let current = 1;
    let currentNovel = "";

    // === DADOS DAS NOVELS ===
    const novels = {
        "a vingança de uma espadachin": [
            "Capítulo 1: Uma noite escura mudou tudo...",
            "Capítulo 2: Emilia começa seu treinamento...",
            "Capítulo 3: O primeiro inimigo aparece..."
        ],
        "Shadow Slave": [
            "Capítulo 1: A sombra desperta...",
            "Capítulo 2: O teste começa...",
            "Capítulo 3: Evolução..."
        ],
        "ruptura": [
            "Capítulo 1: O recomeço...",
            "Capítulo 2: Descobrindo magia...",
            "Capítulo 3: Evolução..."
        ],
        "Love Beyond Time": [
            "Capítulo 1: Um encontro inesperado...",
            "Capítulo 2: Sentimentos surgem...",
            "Capítulo 3: Um amor impossível..."
        ],
        "Broken Dreams": [
            "Capítulo 1: Tudo acabou...",
            "Capítulo 2: Tentando seguir em frente...",
            "Capítulo 3: O passado retorna..."
        ],
        "Blade Rebirth": [
            "Capítulo 1: O guerreiro renasce...",
            "Capítulo 2: Treinamento brutal...",
            "Capítulo 3: Primeira batalha..."
        ],
        "Magic Kingdom Rise": [
            "Capítulo 1: O reino esquecido...",
            "Capítulo 2: Magia desperta...",
            "Capítulo 3: Guerra iminente..."
        ]
    };

    // ===============================
    // 📖 ABRIR PAGINA DA NOVEL
    // ===============================
    function openNovelPage(novel) {
        if (!novels[novel]) return;

        currentNovel = novel;

        novelTitlePage.innerText = novel;
        chapterList.innerHTML = "";

        novels[novel].forEach((chap, index) => {
            const div = document.createElement("div");
            div.className = "chapter-item";
            div.innerText = `Capítulo ${index + 1}`;

            div.onclick = () => {
                current = index + 1;
                novelPage.classList.remove("active");
                openReader(novel);
            };

            chapterList.appendChild(div);
        });

        novelPage.classList.add("active");
    }

    // ===============================
    // 📚 ABRIR LEITOR
    // ===============================
    function openReader(novel) {
        if (!novels[novel]) {
            console.warn("⚠️ Novel não encontrada:", novel);
            return;
        }

        currentNovel = novel;

        update();
        reader.classList.add("active");
    }

    function update() {
        const chapters = novels[currentNovel];

        titleEl.innerText = currentNovel;
        chapEl.innerText = current;
        contentEl.innerText = chapters[current - 1];

        contentEl.scrollTop = 0;
    }

    // ===============================
    // 🎮 CONTROLES
    // ===============================
    btnNext.onclick = () => {
        if (current < novels[currentNovel].length) {
            current++;
            update();
        }
    };

    btnPrev.onclick = () => {
        if (current > 1) {
            current--;
            update();
        }
    };

    btnClose.onclick = () => {
        reader.classList.remove("active");
    };

    closeNovelPage.onclick = () => {
        novelPage.classList.remove("active");
    };

    // ===============================
    // 🔥 HERO
    // ===============================
    if (btnHero) {
        btnHero.addEventListener("click", () => {
            const heroTitle = document.querySelector(".hero-content h1");
            const novel = heroTitle?.dataset.title;

            if (novel) openNovelPage(novel);
        });
    }

    // ===============================
    // 🔥 CARDS
    // ===============================
    document.querySelectorAll(".novel-card").forEach(card => {
        card.addEventListener("click", () => {
            const novel = card.dataset.title;
            openNovelPage(novel);
        });
    });

    // ===============================
    // ⌨️ TECLADO
    // ===============================
    document.addEventListener("keydown", (e) => {
        if (!reader.classList.contains("active")) return;

        if (e.key === "Escape") reader.classList.remove("active");
        if (e.key === "ArrowRight") btnNext.click();
        if (e.key === "ArrowLeft") btnPrev.click();
    });

});