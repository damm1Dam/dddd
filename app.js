// Инициализация Telegram Web App
let tg = null;
if (window.Telegram && window.Telegram.WebApp) {
    tg = window.Telegram.WebApp;
    tg.ready();
    tg.expand();
}

// Глобальное состояние
let currentMode = null;
let currentClass = null;
let currentDifficulty = null;
let currentCardIndex = 0;
let currentTestIndex = 0;
let testScore = 0;
let currentChainIndex = 0;
let currentCards = [];
let currentTestQuestions = [];
let currentChains = [];

// Навигация
function showSection(sectionId) {
    document.querySelectorAll('.section').forEach(section => {
        section.classList.add('hidden');
    });
    
    const section = document.getElementById(sectionId + '-section') || document.getElementById(sectionId);
    if (section) {
        section.classList.remove('hidden');
    }
    
    // Сброс состояния при возврате в меню
    if (sectionId === 'main-menu') {
        resetState();
    }
}

function resetState() {
    currentMode = null;
    currentClass = null;
    currentDifficulty = null;
    currentCardIndex = 0;
    currentTestIndex = 0;
    testScore = 0;
    currentChainIndex = 0;
}

// Режим по классам
function startMode(className, mode) {
    currentClass = className;
    currentMode = mode;
    
    if (mode === 'classes') {
        // Можно добавить подрежимы для каждого класса
        showSection('cards');
        startCardsMode(className);
    }
}

// Режим карточек (Anki)
function startCardsMode(className = null) {
    if (className) {
        currentCards = [...flashcards[className]];
    } else {
        // Случайный режим - все карточки
        currentCards = [
            ...flashcards.acids,
            ...flashcards.hydroxides,
            ...flashcards.salts
        ];
        if (typeof shuffleArray !== 'undefined') {
            currentCards = shuffleArray(currentCards);
        } else {
            // Простая перетасовка если функция недоступна
            currentCards.sort(() => Math.random() - 0.5);
        }
    }
    
    currentCardIndex = 0;
    showCard();
}

function showCard() {
    if (currentCardIndex >= currentCards.length) {
        currentCardIndex = 0;
        if (!currentClass) {
            currentCards = shuffleArray(currentCards);
        }
    }
    
    const card = currentCards[currentCardIndex];
    document.getElementById('card-question').textContent = card.question;
    document.getElementById('card-answer').innerHTML = card.answer;
    
    // Сброс состояния карточки
    document.querySelector('.card-front').classList.remove('hidden');
    document.querySelector('.card-back').classList.add('hidden');
}

function flipCard() {
    const front = document.querySelector('.card-front');
    const back = document.querySelector('.card-back');
    
    if (front.classList.contains('hidden')) {
        front.classList.remove('hidden');
        back.classList.add('hidden');
    } else {
        front.classList.add('hidden');
        back.classList.remove('hidden');
    }
}

function nextCard() {
    currentCardIndex++;
    showCard();
}

// Режим теста
function startTestMode(className = null) {
    if (className) {
        currentTestQuestions = [...testQuestions[className]];
    } else {
        // Случайный режим
        currentTestQuestions = [
            ...testQuestions.acids,
            ...testQuestions.hydroxides,
            ...testQuestions.salts
        ];
        if (typeof shuffleArray !== 'undefined') {
            currentTestQuestions = shuffleArray(currentTestQuestions);
        } else {
            currentTestQuestions.sort(() => Math.random() - 0.5);
        }
    }
    
    currentTestIndex = 0;
    testScore = 0;
    showTestQuestion();
}

function showTestQuestion() {
    if (currentTestIndex >= currentTestQuestions.length) {
        // Тест завершен
        document.getElementById('test-question-text').textContent = 
            `Тест завершен! Ваш результат: ${testScore}/${currentTestQuestions.length}`;
        document.getElementById('test-options').innerHTML = '';
        document.getElementById('test-feedback').classList.add('hidden');
        return;
    }
    
    const question = currentTestQuestions[currentTestIndex];
    document.getElementById('test-question-text').textContent = question.question;
    document.getElementById('test-score').textContent = testScore;
    document.getElementById('test-total').textContent = currentTestIndex + 1;
    
    // Перемешиваем варианты ответов
    let options = [...question.options];
    if (typeof shuffleArray !== 'undefined') {
        options = shuffleArray(options);
    } else {
        options.sort(() => Math.random() - 0.5);
    }
    
    const optionsHtml = options.map((option, index) => {
        const originalIndex = question.options.indexOf(option);
        return `
            <button class="option-btn" onclick="selectTestOption(${originalIndex}, ${question.correct})">
                ${String.fromCharCode(1040 + index)}. ${option}
            </button>
        `;
    }).join('');
    
    document.getElementById('test-options').innerHTML = optionsHtml;
    document.getElementById('test-feedback').classList.add('hidden');
}

function selectTestOption(selectedIndex, correctIndex) {
    const options = document.querySelectorAll('.option-btn');
    const feedback = document.getElementById('test-feedback');
    
    options.forEach((btn, index) => {
        btn.disabled = true;
        const btnOriginalIndex = currentTestQuestions[currentTestIndex].options.indexOf(
            btn.textContent.split('. ')[1]
        );
        
        if (btnOriginalIndex === correctIndex) {
            btn.classList.add('correct');
        } else if (btnOriginalIndex === selectedIndex && selectedIndex !== correctIndex) {
            btn.classList.add('incorrect');
        }
    });
    
    if (selectedIndex === correctIndex) {
        testScore++;
        feedback.textContent = '✓ Правильно!';
        feedback.className = 'test-feedback correct';
    } else {
        feedback.textContent = `✗ Неправильно. Правильный ответ: ${currentTestQuestions[currentTestIndex].options[correctIndex]}`;
        feedback.className = 'test-feedback incorrect';
    }
    
    feedback.classList.remove('hidden');
}

function nextTestQuestion() {
    currentTestIndex++;
    showTestQuestion();
}

// Режим цепочек
function showDifficultySelector() {
    document.querySelector('.difficulty-selector').classList.remove('hidden');
    document.getElementById('chain-mode').classList.add('hidden');
}

function startChainMode(difficulty) {
    currentDifficulty = difficulty;
    currentChains = [...reactionChains[difficulty]];
    if (typeof shuffleArray !== 'undefined') {
        currentChains = shuffleArray(currentChains);
    } else {
        currentChains.sort(() => Math.random() - 0.5);
    }
    currentChainIndex = 0;
    
    document.querySelector('.difficulty-selector').classList.add('hidden');
    document.getElementById('chain-mode').classList.remove('hidden');
    
    showChain();
}

function showChain() {
    if (currentChainIndex >= currentChains.length) {
        currentChainIndex = 0;
        if (typeof shuffleArray !== 'undefined') {
            currentChains = shuffleArray(currentChains);
        } else {
            currentChains.sort(() => Math.random() - 0.5);
        }
    }
    
    const chain = currentChains[currentChainIndex];
    document.getElementById('chain-question-text').textContent = 
        `${chain.description}\nОт: ${chain.start} → До: ${chain.end}`;
    document.getElementById('chain-input').value = '';
    document.getElementById('chain-feedback').classList.add('hidden');
    document.getElementById('chain-answer').classList.add('hidden');
}

async function checkChain() {
    const userInput = document.getElementById('chain-input').value.trim();
    const chain = currentChains[currentChainIndex];
    const feedback = document.getElementById('chain-feedback');
    
    if (!userInput) {
        feedback.textContent = 'Пожалуйста, введите цепочку реакций';
        feedback.className = 'chain-feedback incorrect';
        feedback.classList.remove('hidden');
        return;
    }
    
    // Простая проверка (можно улучшить)
    const normalizedUser = normalizeEquation(userInput);
    const normalizedAnswer = normalizeEquation(chain.answer);
    
    // Проверка через ИИ (упрощенная версия - в реальности нужен API)
    const aiCheck = await checkChainWithAI(userInput, chain.answer);
    
    if (aiCheck.isCorrect || normalizedUser === normalizedAnswer) {
        feedback.textContent = '✓ Правильно! Цепочка составлена верно.';
        feedback.className = 'chain-feedback correct';
    } else {
        feedback.textContent = `✗ Неправильно. ${aiCheck.feedback || 'Попробуйте еще раз.'}`;
        feedback.className = 'chain-feedback incorrect';
    }
    
    feedback.classList.remove('hidden');
}

function normalizeEquation(eq) {
    return eq
        .replace(/\s+/g, ' ')
        .replace(/→/g, '->')
        .replace(/↑/g, '')
        .replace(/↓/g, '')
        .toLowerCase()
        .trim();
}

// Проверка через ИИ (улучшенная версия)
async function checkChainWithAI(userInput, correctAnswer) {
    const chain = currentChains[currentChainIndex];
    const userLower = userInput.toLowerCase().trim();
    
    // Нормализация для сравнения
    const normalizeForCheck = (str) => {
        return str
            .toLowerCase()
            .replace(/\s+/g, ' ')
            .replace(/→/g, '->')
            .replace(/↑/g, '')
            .replace(/↓/g, '')
            .replace(/\([^)]*\)/g, '') // Убираем индексы растворимости
            .trim();
    };
    
    const normalizedUser = normalizeForCheck(userInput);
    const normalizedAnswer = normalizeForCheck(correctAnswer);
    
    // Точное совпадение
    if (normalizedUser === normalizedAnswer) {
        return {
            isCorrect: true,
            feedback: 'Отлично! Цепочка составлена абсолютно верно!'
        };
    }
    
    // Проверка наличия начального и конечного вещества
    const hasStart = userLower.includes(chain.start.toLowerCase());
    const hasEnd = userLower.includes(chain.end.toLowerCase());
    
    if (!hasStart) {
        return {
            isCorrect: false,
            feedback: `В цепочке должно присутствовать начальное вещество: ${chain.start}`
        };
    }
    
    if (!hasEnd) {
        return {
            isCorrect: false,
            feedback: `В цепочке должно присутствовать конечное вещество: ${chain.end}`
        };
    }
    
    // Проверка наличия стрелки реакции
    const hasArrow = /[→->=]/.test(userInput);
    if (!hasArrow) {
        return {
            isCorrect: false,
            feedback: 'Используйте стрелку (→ или ->) для обозначения реакции'
        };
    }
    
    // Извлечение веществ из ответа пользователя
    const userSubstances = extractSubstances(userInput);
    const correctSubstances = extractSubstances(correctAnswer);
    
    // Проверка основных веществ
    const mainSubstances = correctSubstances.filter(s => 
        s.toLowerCase() !== 'h2o' && 
        s.toLowerCase() !== 'h2' && 
        s.toLowerCase() !== 'co2'
    );
    
    const foundMainSubstances = mainSubstances.filter(cs => 
        userSubstances.some(us => us.toLowerCase() === cs.toLowerCase())
    );
    
    if (foundMainSubstances.length >= mainSubstances.length * 0.7) {
        // Проверка структуры реакции
        const hasReactionStructure = checkReactionStructure(userInput, correctAnswer);
        
        if (hasReactionStructure) {
            return {
                isCorrect: true,
                feedback: 'Цепочка составлена правильно! Небольшие различия в записи допустимы.'
            };
        }
    }
    
    // Детальная обратная связь
    const missingSubstances = mainSubstances.filter(cs => 
        !userSubstances.some(us => us.toLowerCase() === cs.toLowerCase())
    );
    
    let feedback = 'Проверьте цепочку. ';
    if (missingSubstances.length > 0) {
        feedback += `Возможно, не хватает веществ: ${missingSubstances.join(', ')}. `;
    }
    feedback += 'Сверьтесь с правильным ответом или попробуйте еще раз.';
    
    return {
        isCorrect: false,
        feedback: feedback
    };
}

function checkReactionStructure(userInput, correctAnswer) {
    // Проверка наличия реагентов и продуктов
    const userParts = userInput.split(/[→->=]/).map(p => p.trim());
    const correctParts = correctAnswer.split(/[→->=]/).map(p => p.trim());
    
    if (userParts.length < 2) return false;
    
    // Проверяем, что есть реагенты и продукты
    const userHasReactants = userParts[0].length > 0;
    const userHasProducts = userParts[1].length > 0;
    
    return userHasReactants && userHasProducts;
}

function extractSubstances(equation) {
    // Простое извлечение веществ (можно улучшить)
    const substances = [];
    const parts = equation.split(/[→->=]/);
    parts.forEach(part => {
        const matches = part.match(/[A-Z][a-z]?\d*[A-Z]?[a-z]?\d*/g);
        if (matches) {
            substances.push(...matches);
        }
    });
    return substances;
}

function showAnswer() {
    const chain = currentChains[currentChainIndex];
    const answerDiv = document.getElementById('chain-answer');
    answerDiv.innerHTML = `<h4>Правильный ответ:</h4><div class="equation">${chain.answer}</div>`;
    answerDiv.classList.remove('hidden');
}

function nextChain() {
    currentChainIndex++;
    showChain();
}

// Режим теории
function showTheory(className = null) {
    const theoryContent = document.getElementById('theory-content');
    
    if (className && theoryData[className]) {
        theoryContent.innerHTML = `
            <h3>${theoryData[className].title}</h3>
            ${theoryData[className].content}
        `;
    } else {
        // Показать всю теорию
        let allTheory = '';
        Object.keys(theoryData).forEach(key => {
            allTheory += `
                <h3>${theoryData[key].title}</h3>
                ${theoryData[key].content}
            `;
        });
        theoryContent.innerHTML = allTheory;
    }
}

// Обработчики для главного меню
document.addEventListener('DOMContentLoaded', function() {
    // Инициализация приложения
    showSection('main-menu');
});

// Режим случайных заданий
function startRandomMode() {
    const modes = ['cards', 'test', 'chains'];
    const randomMode = typeof getRandomElement !== 'undefined' 
        ? getRandomElement(modes) 
        : modes[Math.floor(Math.random() * modes.length)];
    
    if (randomMode === 'cards') {
        showSection('cards');
        startCardsMode();
    } else if (randomMode === 'test') {
        showSection('test');
        startTestMode();
    } else if (randomMode === 'chains') {
        showSection('chains');
        const difficulties = ['easy', 'medium', 'hard'];
        const difficulty = typeof getRandomElement !== 'undefined'
            ? getRandomElement(difficulties)
            : difficulties[Math.floor(Math.random() * difficulties.length)];
        startChainMode(difficulty);
    }
}

// Экспорт функций для использования в HTML
window.showSection = showSection;
window.startMode = startMode;
window.flipCard = flipCard;
window.nextCard = nextCard;
window.selectTestOption = selectTestOption;
window.nextTestQuestion = nextTestQuestion;
window.startChainMode = startChainMode;
window.showDifficultySelector = showDifficultySelector;
window.checkChain = checkChain;
window.showAnswer = showAnswer;
window.nextChain = nextChain;
window.startRandomMode = startRandomMode;

