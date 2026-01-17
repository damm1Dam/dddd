// Данные для приложения на основе презентации

const theoryData = {
    acids: {
        title: "Кислоты",
        content: `
            <h3>Взаимодействие кислот:</h3>
            <ul>
                <li>С кислотами не взаимодействуют</li>
                <li>С гидроксидами: NaOH + HCl → NaCl + H₂O</li>
                <li>С солями, если в результате выпадает осадок или выделяется газ:
                    <div class="equation">Na₂CO₃ + 2HCl → 2NaCl + CO₂↑ + H₂O</div>
                    <div class="equation">Na₂SiO₃ + 2HCl → 2NaCl + H₂SiO₃↓</div>
                </li>
                <li>С основными и амфотерными оксидами:
                    <div class="equation">CaO + 2HCl → CaCl₂ + H₂O</div>
                    <div class="equation">ZnO + 2HCl → ZnCl₂ + H₂O</div>
                </li>
            </ul>
        `
    },
    hydroxides: {
        title: "Гидроксиды",
        content: `
            <h3>Взаимодействие гидроксидов:</h3>
            <ul>
                <li>С кислотами: NaOH + HCl → NaCl + H₂O</li>
                <li>Щелочи взаимодействуют с амфотерными гидроксидами:
                    <div class="equation">KOH + Zn(OH)₂ → K₂[Zn(OH)₄]</div>
                    <div class="equation">NaOH + Al(OH)₃ → Na[Al(OH)₄]</div>
                </li>
                <li>С солями, если в результате выпадает осадок или выделяется газ:
                    <div class="equation">CuCl₂ + 2NaOH → 2NaCl + Cu(OH)₂↓ (голубой осадок)</div>
                    <div class="equation">NH₄Cl + KOH → KCl + NH₃↑ + H₂O</div>
                </li>
                <li>С основными и амфотерными оксидами:
                    <div class="equation">KOH + ZnO + H₂O → K₂[Zn(OH)₄]</div>
                    <div class="equation">2NaOH + CO₂ → Na₂CO₃ + H₂O</div>
                </li>
            </ul>
        `
    },
    salts: {
        title: "Соли",
        content: `
            <h3>Взаимодействие солей:</h3>
            <ul>
                <li>С кислотами, если в результате выпадает осадок или выделяется газ:
                    <div class="equation">Na₂CO₃ + 2HCl → 2NaCl + CO₂↑ + H₂O</div>
                    <div class="equation">Na₂SiO₃ + 2HCl → 2NaCl + H₂SiO₃↓</div>
                </li>
                <li>С гидроксидами, если в результате выпадает осадок или выделяется газ:
                    <div class="equation">CuCl₂ + 2NaOH → 2NaCl + Cu(OH)₂↓</div>
                    <div class="equation">NH₄Cl + KOH → KCl + NH₃↑ + H₂O</div>
                </li>
                <li>С солями, если в результате выпадает осадок или выделяется газ:
                    <div class="equation">BaCl₂ + K₂SO₄ → BaSO₄↓ + 2KCl</div>
                    <div class="equation">NH₄Br + KNO₂ → KBr + N₂↑ + H₂O (при нагревании)</div>
                </li>
                <li>С оксидами (сплавление с карбонатами):
                    <div class="equation">SiO₂ + Na₂CO₃ → Na₂SiO₃ + CO₂ (при нагревании)</div>
                    <div class="equation">Al₂O₃ + Na₂CO₃ → 2NaAlO₂ + CO₂ (при нагревании)</div>
                </li>
            </ul>
        `
    }
};

// Вопросы для тестов
const testQuestions = {
    acids: [
        {
            question: "Какое вещество образуется при взаимодействии HCl с NaOH?",
            options: ["NaCl + H₂O", "NaCl + H₂", "Na₂O + H₂O", "NaCl + O₂"],
            correct: 0
        },
        {
            question: "Что произойдет при взаимодействии Na₂CO₃ с HCl?",
            options: ["Образуется осадок", "Выделяется газ CO₂", "Ничего не произойдет", "Образуется щелочь"],
            correct: 1
        },
        {
            question: "С каким оксидом будет взаимодействовать HCl?",
            options: ["С CO₂", "С ZnO", "С SO₂", "С NO₂"],
            correct: 1
        }
    ],
    hydroxides: [
        {
            question: "Какой осадок образуется при взаимодействии CuCl₂ с NaOH?",
            options: ["Белый", "Голубой", "Желтый", "Красный"],
            correct: 1
        },
        {
            question: "Что выделяется при взаимодействии NH₄Cl с KOH?",
            options: ["CO₂", "NH₃", "H₂", "O₂"],
            correct: 1
        },
        {
            question: "Какое соединение образуется при взаимодействии KOH с Zn(OH)₂?",
            options: ["K₂ZnO₂", "K₂[Zn(OH)₄]", "KZnO", "K₃ZnO₃"],
            correct: 1
        }
    ],
    salts: [
        {
            question: "Что произойдет при взаимодействии BaCl₂ с K₂SO₄?",
            options: ["Выделится газ", "Выпадет осадок BaSO₄", "Ничего не произойдет", "Образуется кислота"],
            correct: 1
        },
        {
            question: "При взаимодействии каких солей выделяется N₂?",
            options: ["NH₄Cl + NaCl", "NH₄Br + KNO₂", "NaCl + KNO₃", "CaCl₂ + NaNO₃"],
            correct: 1
        },
        {
            question: "Как получить кислую соль NaHSO₄?",
            options: ["Na₂SO₄ + H₂SO₄", "Na₂SO₄ + HCl", "NaCl + H₂SO₄", "NaOH + H₂SO₄"],
            correct: 0
        },
        {
            question: "Что образуется при взаимодействии Na₂SiO₃ с HCl?",
            options: ["NaCl + H₂O", "NaCl + H₂SiO₃↓", "NaCl + CO₂", "NaCl + H₂"],
            correct: 1
        },
        {
            question: "С какими оксидами могут реагировать соли при сплавлении?",
            options: ["С любыми", "С карбонатами с оксидами", "Только с основными", "Не реагируют"],
            correct: 1
        }
    ]
};

// Цепочки реакций по уровням сложности
const reactionChains = {
    easy: [
        {
            start: "NaOH",
            end: "NaCl",
            answer: "NaOH + HCl → NaCl + H₂O",
            description: "Составьте цепочку от NaOH до NaCl"
        },
        {
            start: "CaO",
            end: "CaCl₂",
            answer: "CaO + 2HCl → CaCl₂ + H₂O",
            description: "Составьте цепочку от CaO до CaCl₂"
        },
        {
            start: "CuCl₂",
            end: "Cu(OH)₂",
            answer: "CuCl₂ + 2NaOH → 2NaCl + Cu(OH)₂↓",
            description: "Составьте цепочку от CuCl₂ до Cu(OH)₂"
        },
        {
            start: "ZnO",
            end: "ZnCl₂",
            answer: "ZnO + 2HCl → ZnCl₂ + H₂O",
            description: "Составьте цепочку от ZnO до ZnCl₂"
        },
        {
            start: "KOH",
            end: "KCl",
            answer: "KOH + HCl → KCl + H₂O",
            description: "Составьте цепочку от KOH до KCl"
        }
    ],
    medium: [
        {
            start: "Na₂CO₃",
            end: "NaCl",
            answer: "Na₂CO₃ + 2HCl → 2NaCl + CO₂↑ + H₂O",
            description: "Составьте цепочку от Na₂CO₃ до NaCl"
        },
        {
            start: "NH₄Cl",
            end: "NH₃",
            answer: "NH₄Cl + KOH → KCl + NH₃↑ + H₂O",
            description: "Составьте цепочку от NH₄Cl до NH₃"
        },
        {
            start: "BaCl₂",
            end: "BaSO₄",
            answer: "BaCl₂ + K₂SO₄ → BaSO₄↓ + 2KCl",
            description: "Составьте цепочку от BaCl₂ до BaSO₄"
        },
        {
            start: "Na₂SiO₃",
            end: "H₂SiO₃",
            answer: "Na₂SiO₃ + 2HCl → 2NaCl + H₂SiO₃↓",
            description: "Составьте цепочку от Na₂SiO₃ до H₂SiO₃"
        },
        {
            start: "Al(OH)₃",
            end: "Na[Al(OH)₄]",
            answer: "Al(OH)₃ + NaOH → Na[Al(OH)₄]",
            description: "Составьте цепочку от Al(OH)₃ до Na[Al(OH)₄]"
        },
        {
            start: "Zn(OH)₂",
            end: "K₂[Zn(OH)₄]",
            answer: "Zn(OH)₂ + 2KOH → K₂[Zn(OH)₄]",
            description: "Составьте цепочку от Zn(OH)₂ до K₂[Zn(OH)₄]"
        }
    ],
    hard: [
        {
            start: "SiO₂",
            end: "Na₂SiO₃",
            answer: "SiO₂ + Na₂CO₃ → Na₂SiO₃ + CO₂ (при нагревании)",
            description: "Составьте цепочку от SiO₂ до Na₂SiO₃"
        },
        {
            start: "Al₂O₃",
            end: "NaAlO₂",
            answer: "Al₂O₃ + Na₂CO₃ → 2NaAlO₂ + CO₂ (при нагревании)",
            description: "Составьте цепочку от Al₂O₃ до NaAlO₂"
        },
        {
            start: "Cr₂O₃",
            end: "NaCrO₂",
            answer: "Cr₂O₃ + Na₂CO₃ → 2NaCrO₂ + CO₂ (при нагревании)",
            description: "Составьте цепочку от Cr₂O₃ до NaCrO₂"
        },
        {
            start: "ZnO",
            end: "Na₂ZnO₂",
            answer: "ZnO + Na₂CO₃ → Na₂ZnO₂ + CO₂ (при нагревании)",
            description: "Составьте цепочку от ZnO до Na₂ZnO₂"
        },
        {
            start: "Na₂SO₄",
            end: "NaHSO₄",
            answer: "Na₂SO₄ + H₂SO₄ → 2NaHSO₄",
            description: "Составьте цепочку от Na₂SO₄ до NaHSO₄"
        },
        {
            start: "CaCO₃",
            end: "CaCl₂",
            answer: "CaCO₃ + 2HCl → CaCl₂ + CO₂↑ + H₂O",
            description: "Составьте цепочку от CaCO₃ до CaCl₂"
        },
        {
            start: "NH₄NO₂",
            end: "N₂",
            answer: "NH₄NO₂ → N₂ + 2H₂O (при нагревании)",
            description: "Составьте цепочку от NH₄NO₂ до N₂"
        }
    ]
};

// Карточки для режима Anki
const flashcards = {
    acids: [
        {
            question: "С чем не взаимодействуют кислоты?",
            answer: "С кислотами не взаимодействуют"
        },
        {
            question: "Что образуется при взаимодействии кислоты с гидроксидом?",
            answer: "Соль и вода. Например: NaOH + HCl → NaCl + H₂O"
        },
        {
            question: "Когда соль реагирует с кислотой?",
            answer: "Если в результате выпадает осадок или выделяется газ"
        },
        {
            question: "С какими оксидами взаимодействуют кислоты?",
            answer: "С основными и амфотерными оксидами"
        }
    ],
    hydroxides: [
        {
            question: "Какой осадок образуется при взаимодействии CuCl₂ с NaOH?",
            answer: "Голубой осадок Cu(OH)₂"
        },
        {
            question: "Что выделяется при взаимодействии NH₄Cl с щелочью?",
            answer: "Аммиак NH₃"
        },
        {
            question: "Как называется соединение K₂[Zn(OH)₄]?",
            answer: "Тетрагидроксоцинкат калия"
        },
        {
            question: "Как называется соединение Na[Al(OH)₄]?",
            answer: "Тетрагидроксоалюминат натрия"
        }
    ],
    salts: [
        {
            question: "Когда соли вступают в реакцию обмена?",
            answer: "Если в результате выпадает осадок или выделяется газ"
        },
        {
            question: "Что образуется при взаимодействии BaCl₂ с K₂SO₄?",
            answer: "Нерастворимый осадок BaSO₄"
        },
        {
            question: "Как получить кислую соль?",
            answer: "Взять соль и одноименную кислоту. Например: Na₂SO₄ + H₂SO₄ → 2NaHSO₄"
        },
        {
            question: "С какими оксидами могут реагировать соли?",
            answer: "При сплавлении с карбонатами могут реагировать с оксидами"
        }
    ]
};

// Функция для получения случайных элементов
function getRandomElement(array) {
    return array[Math.floor(Math.random() * array.length)];
}

// Функция для перемешивания массива
function shuffleArray(array) {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
}

