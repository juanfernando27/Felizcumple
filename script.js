// Clase principal de la aplicación
class BirthdayApp {
    constructor() {
        this.audioManager = new AudioManager();
        this.gallery = new Gallery3D();
        this.messages = new Messages();
        this.timeline = new InteractiveTimeline();
        this.memoryGame = new MemoryGame();
        this.quiz = new LoveQuiz();
        this.letter = new LoveLetter();
        this.gifts = new VirtualGifts();
        this.surprise = new SurpriseSystem();
        this.achievements = new AchievementSystem();
        this.particles = new ParticleSystem();
        this.cursor = new CustomCursor();
        this.themeManager = new ThemeManager();
        
        this.init();
    }

    init() {
        // Inicializar todos los componentes
        this.audioManager.init();
        this.gallery.init();
        this.messages.init();
        this.timeline.init();
        this.memoryGame.init();
        this.quiz.init();
        this.letter.init();
        this.gifts.init();
        this.surprise.init();
        this.achievements.init();
        this.particles.init();
        this.cursor.init();
        this.themeManager.init();
        
        // Configuraciones generales
        this.setupSmoothScrolling();
        this.setupStartButton();
        this.setupScrollEffects();
        this.setupTypewriter();
        this.setupTimeCounter();
        
        console.log('🎉 Birthday App completamente inicializada');
    }

    setupSmoothScrolling() {
        const navLinks = document.querySelectorAll('.nav-links a');
        
        navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = link.getAttribute('href');
                const targetSection = document.querySelector(targetId);
                
                if (targetSection) {
                    const offsetTop = targetSection.offsetTop - 80;
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                }
            });
        });
    }

    setupStartButton() {
        const startBtn = document.getElementById('start-btn');
        
        startBtn.addEventListener('click', () => {
            // Animación del botón
            startBtn.style.transform = 'scale(0.95)';
            setTimeout(() => {
                startBtn.style.transform = 'scale(1)';
            }, 150);
            
            // Desplazarse a la sección de mensajes
            const messagesSection = document.getElementById('mensajes');
            const offsetTop = messagesSection.offsetTop - 80;
            
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
            
            // Efectos visuales
            this.particles.createHearts(20, document.getElementById('particles-hero'));
            this.audioManager.playSound('celebration');
            
            // Desbloquear logro
            this.achievements.unlock('startedCelebration');
        });
    }

    setupScrollEffects() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    
                    // Efectos de partículas al hacer scroll
                    if (entry.target.id === 'mensajes') {
                        this.particles.createFloatingHearts(10, document.getElementById('particles-messages'));
                    }
                }
            });
        }, observerOptions);

        const fadeElements = document.querySelectorAll('.message-card, .timeline-item, .gift-box');
        fadeElements.forEach(el => {
            observer.observe(el);
        });
    }

    setupTypewriter() {
        const texts = [
            "Feliz Cumpleaños Mi Amor",
            "Eres Mi Razón de Ser",
            "Te Amo Con Todo Mi Corazón",
            "Mi Vida Eres Tú"
        ];
        
        const typewriter = new Typewriter(
            document.getElementById('typewriter-text'),
            texts,
            80
        );
        typewriter.start();
    }

    setupTimeCounter() {
        const startDate = new Date('2024-12-29'); // Cambia por tu fecha
        const timeCounter = new TimeCounter(startDate);
        timeCounter.init();
    }
}


// Sistema de Audio
class AudioManager {
    constructor() {
        this.backgroundMusic = null;
        this.sounds = {};
        this.isMuted = false;
    }

    init() {
        this.createBackgroundMusic();
        this.createSoundEffects();
        this.setupAudioControls();
    }

    createBackgroundMusic() {
        // En una implementación real, cargarías archivos de audio
        this.backgroundMusic = {
            play: () => console.log('🎵 Reproduciendo música de fondo'),
            pause: () => console.log('⏸️ Música pausada'),
            volume: 0.3
        };
    }

    createSoundEffects() {
        this.sounds = {
            click: { play: () => console.log('🔊 Sonido de click') },
            heart: { play: () => console.log('💗 Sonido de corazón') },
            celebration: { play: () => console.log('🎉 Sonido de celebración') },
            achievement: { play: () => console.log('🏆 Sonido de logro') }
        };
    }

    setupAudioControls() {
        const audioToggle = document.getElementById('audio-toggle');
        
        audioToggle.addEventListener('click', () => {
            this.isMuted = !this.isMuted;
            audioToggle.textContent = this.isMuted ? '🔇' : '🔊';
            
            if (this.isMuted) {
                this.backgroundMusic.pause();
            } else {
                this.backgroundMusic.play();
            }
        });
    }

    playSound(soundName) {
        if (!this.isMuted && this.sounds[soundName]) {
            this.sounds[soundName].play();
        }
    }
}

// Galería 3D
class Gallery3D {
    constructor() {
        this.currentIndex = 0;
        this.images = [];
        this.carousel = document.getElementById('carousel');
        this.totalItems = 0;
    }

    init() {
        this.loadImages();
        this.setupGalleryControls();
        this.renderCarousel();
    }

    loadImages() {
        for (let i = 1; i <= 22; i++) {
            this.images.push(`Imagenes/foto${i}.jpg`);
        }
        this.totalItems = this.images.length;
    }

    renderCarousel() {
        this.carousel.innerHTML = '';
        
        this.images.forEach((src, index) => {
            const item = document.createElement('div');
            item.className = 'carousel-item';
            item.style.transform = this.calculateTransform(index);
            
            const img = document.createElement('img');
            img.src = src;
            img.alt = `Nuestro recuerdo ${index + 1}`;
            img.loading = 'lazy';
            
            item.appendChild(img);
            this.carousel.appendChild(item);
        });
    }

    calculateTransform(index) {
        const angle = (index / this.totalItems) * 360;
        const radius = 500; // Radio del carousel
        const x = Math.sin(angle * Math.PI / 180) * radius;
        const z = Math.cos(angle * Math.PI / 180) * radius;
        const rotation = angle;
        
        return `rotateY(${rotation}deg) translateZ(${z}px) translateX(${x}px)`;
    }

    setupGalleryControls() {
        const prevBtn = document.getElementById('prev-btn');
        const nextBtn = document.getElementById('next-btn');
        
        prevBtn.addEventListener('click', () => {
            this.rotateCarousel('prev');
        });
        
        nextBtn.addEventListener('click', () => {
            this.rotateCarousel('next');
        });
    }

    rotateCarousel(direction) {
        const angle = 360 / this.totalItems;
        this.currentIndex = direction === 'next' 
            ? (this.currentIndex + 1) % this.totalItems
            : (this.currentIndex - 1 + this.totalItems) % this.totalItems;
        
        const rotation = -this.currentIndex * angle;
        this.carousel.style.transform = `rotateY(${rotation}deg)`;
    }
}

// Sistema de Mensajes
class Messages {
    constructor() {
        this.container = document.querySelector('.messages-container');
        this.messages = [];
    }

    init() {
        this.loadMessages();
        this.setupQuoteAPI();
    }

    loadMessages() {
        const predefinedMessages = [
            {
                title: "Mi Razón de Ser",
                content: "Eres la luz que ilumina mis días y la razón por la que mi corazón late con fuerza. Feliz cumpleaños, amor mío.",
                date: "Hoy"
            },
            {
                title: "Eres Mi Sueño",
                content: "Cada día a tu lado supera mis sueños más bonitos. Gracias por existir y por ser tan especial.",
                date: "Hoy"
            },
            {
                title: "Nuestra Historia",
                content: "Desde el primer momento supe que eras especial. Nuestra historia es mi tesoro más preciado.",
                date: "Siempre"
            },
            {
                title: "Mi Promesa",
                content: "Prometo amarte, cuidarte y hacerte feliz cada día de mi vida. Eres mi todo.",
                date: "Para siempre"
            },
            {
                title: "Tu Sonrisa",
                content: "Tu sonrisa es el regalo más hermoso que puedo recibir. Que hoy esté llena de alegría.",
                date: "Hoy y siempre"
            },
            {
                title: "Nuestro Futuro",
                content: "Espero crear miles de recuerdos más a tu lado. El futuro es brillante contigo.",
                date: "Por venir"
            }
        ];
        
        this.messages = predefinedMessages;
        this.renderMessages();
    }

    renderMessages() {
        this.container.innerHTML = '';
        
        this.messages.forEach((message, index) => {
            const messageCard = document.createElement('div');
            messageCard.className = 'message-card';
            messageCard.style.animationDelay = `${index * 0.1}s`;
            
            messageCard.innerHTML = `
                <h3>${message.title}</h3>
                <p>${message.content}</p>
                <small>${message.date}</small>
            `;
            
            this.container.appendChild(messageCard);
        });
    }

    setupQuoteAPI() {
        const quoteContainer = document.getElementById('daily-quote');
        
        // Frases románticas predefinidas (fallback)
        const romanticQuotes = [
            {
                content: "El amor no se mide por la cantidad de tiempo que pasas con alguien, sino por la calidad de ese tiempo.",
                author: "Anónimo"
            },
            {
                content: "Amar no es mirarse el uno al otro, sino mirar juntos en la misma dirección.",
                author: "Antoine de Saint-Exupéry"
            },
            {
                content: "El mejor amor es aquel que despierta el alma y nos hace aspirar a más.",
                author: "Nicholas Sparks"
            }
        ];
        
        const randomQuote = romanticQuotes[Math.floor(Math.random() * romanticQuotes.length)];
        quoteContainer.innerHTML = `
            <blockquote>"${randomQuote.content}"</blockquote>
            <cite>- ${randomQuote.author}</cite>
        `;
    }
}

// Línea de Tiempo Interactiva
class InteractiveTimeline {
    constructor() {
        this.container = document.getElementById('interactive-timeline');
        this.memories = [];
        this.draggedItem = null;
    }

    init() {
        this.loadMemories();
        this.setupDragAndDrop();
    }

    loadMemories() {
        this.memories = [
            {
                id: 1,
                date: "Diciembre 29 del 2024",
                title: "Nuestro Primer Encuentro",
                description: "El día que nuestras vidas cambiaron para siempre. Recuerdo cada detalle de ese momento mágico.",
                image: "Imagenes/foto1.jpg"
            },
            {
                id: 2,
                date: "Junio 27 2025",
                title: "Nuestra Primera Aventura",
                description: "Ese viaje inolvidable donde descubrimos lo bien que encajamos juntos en cualquier situación.",
                image: "Imagenes/foto2.jpg"
            },
            {
                id: 3,
                date: "No me acuerdo xD",
                title: "Momentos Especiales",
                description: "Cada risa, cada abrazo, cada mirada... todos son tesoros que guardo en mi corazón.",
                image: "Imagenes/foto3.jpg"
            },
            {
                id: 4,
                date: "Octubre 2025",
                title: "Un dia antes de la tragedia pero hermoso",
                description: "Desde entonces se el amor que intes or mi",
                image: "Imagenes/foto4.jpg"
            },
            {
                id: 5,
                date: "Nuestra primera historia",
                title: "San Valentín Especial",
                description: "El día del amor se convirtió en nuestra tradición más hermosa.",
                image: "Imagenes/foto5.jpg"
            },
            {
                id: 6,
                date: "Foto graciosa jijijija",
                title: "Aventuras de Verano",
                description: "Días llenos de sol, risas y recuerdos inolvidables a tu lado.",
                image: "Imagenes/foto6.jpg"
            }
        ];
        
        this.renderTimeline();
        this.updateMemoryCount();
    }

    renderTimeline() {
        this.container.innerHTML = '';
        
        this.memories.forEach((memory, index) => {
            const timelineItem = document.createElement('div');
            timelineItem.className = 'timeline-item';
            timelineItem.setAttribute('data-id', memory.id);
            timelineItem.setAttribute('draggable', 'true');
            timelineItem.style.animationDelay = `${index * 0.2}s`;
            
            timelineItem.innerHTML = `
                <div class="timeline-content">
                    <div class="timeline-image">
                        <img src="${memory.image}" alt="${memory.title}">
                    </div>
                    <div class="timeline-text">
                        <h3>${memory.title}</h3>
                        <div class="timeline-date">${memory.date}</div>
                        <p>${memory.description}</p>
                    </div>
                </div>
            `;
            
            this.container.appendChild(timelineItem);
        });
    }

    setupDragAndDrop() {
        let draggedItem = null;

        this.container.addEventListener('dragstart', (e) => {
            if (e.target.classList.contains('timeline-item')) {
                draggedItem = e.target;
                setTimeout(() => {
                    e.target.classList.add('dragging');
                }, 0);
            }
        });

        this.container.addEventListener('dragend', (e) => {
            if (e.target.classList.contains('timeline-item')) {
                e.target.classList.remove('dragging');
                draggedItem = null;
            }
        });

        this.container.addEventListener('dragover', (e) => {
            e.preventDefault();
            const afterElement = this.getDragAfterElement(this.container, e.clientY);
            const draggable = document.querySelector('.dragging');
            
            if (draggable && afterElement) {
                this.container.insertBefore(draggable, afterElement);
            } else if (draggable) {
                this.container.appendChild(draggable);
            }
        });
    }

    getDragAfterElement(container, y) {
        const draggableElements = [...container.querySelectorAll('.timeline-item:not(.dragging)')];
        
        return draggableElements.reduce((closest, child) => {
            const box = child.getBoundingClientRect();
            const offset = y - box.top - box.height / 2;
            
            if (offset < 0 && offset > closest.offset) {
                return { offset: offset, element: child };
            } else {
                return closest;
            }
        }, { offset: Number.NEGATIVE_INFINITY }).element;
    }

    updateMemoryCount() {
        const countElement = document.getElementById('memory-count');
        countElement.textContent = this.memories.length;
    }
}

// Juego de Memoria
class MemoryGame {
    constructor() {
        this.grid = document.getElementById('memory-grid');
        this.cards = [];
        this.flippedCards = [];
        this.matchedPairs = 0;
        this.attempts = 0;
        this.gameTime = 0;
        this.timer = null;
        this.isPlaying = false;
    }

    init() {
        this.createCards();
        this.setupGame();
        this.setupResetButton();
    }

    createCards() {
        const symbols = ['💖', '🎂', '🎁', '🎉', '💝', '🌟'];
        this.cards = [...symbols, ...symbols]; // Duplicar para hacer parejas
    }

    setupGame() {
        this.shuffleCards();
        this.renderGrid();
    }

    shuffleCards() {
        for (let i = this.cards.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [this.cards[i], this.cards[j]] = [this.cards[j], this.cards[i]];
        }
    }

    renderGrid() {
        this.grid.innerHTML = '';
        
        this.cards.forEach((symbol, index) => {
            const card = document.createElement('div');
            card.className = 'memory-card';
            card.setAttribute('data-index', index);
            card.setAttribute('data-symbol', symbol);
            
            card.innerHTML = `
                <div class="card-front">?</div>
                <div class="card-back">${symbol}</div>
            `;
            
            card.addEventListener('click', () => this.flipCard(card));
            this.grid.appendChild(card);
        });
    }

    flipCard(card) {
        if (!this.isPlaying) {
            this.startGame();
        }
        
        if (this.flippedCards.length < 2 && !card.classList.contains('flipped') && !card.classList.contains('matched')) {
            card.classList.add('flipped');
            this.flippedCards.push(card);
            
            if (this.flippedCards.length === 2) {
                this.checkMatch();
            }
        }
    }

    checkMatch() {
        this.attempts++;
        document.getElementById('attempts').textContent = this.attempts;
        
        const [card1, card2] = this.flippedCards;
        const symbol1 = card1.getAttribute('data-symbol');
        const symbol2 = card2.getAttribute('data-symbol');
        
        if (symbol1 === symbol2) {
            card1.classList.add('matched');
            card2.classList.add('matched');
            this.matchedPairs++;
            document.getElementById('matches').textContent = this.matchedPairs;
            
            if (this.matchedPairs === this.cards.length / 2) {
                this.endGame();
            }
        } else {
            setTimeout(() => {
                card1.classList.remove('flipped');
                card2.classList.remove('flipped');
            }, 1000);
        }
        
        setTimeout(() => {
            this.flippedCards = [];
        }, 1000);
    }

    startGame() {
        this.isPlaying = true;
        this.timer = setInterval(() => {
            this.gameTime++;
            document.getElementById('game-time').textContent = this.gameTime;
        }, 1000);
    }

    endGame() {
        clearInterval(this.timer);
        this.isPlaying = false;
        
        // Desbloquear logro
        if (typeof app !== 'undefined') {
            app.achievements.unlock('completedMemoryGame');
        }
        
        setTimeout(() => {
            alert(`¡Felicidades! Completaste el juego en ${this.attempts} intentos y ${this.gameTime} segundos.`);
        }, 500);
    }

    setupResetButton() {
        const resetBtn = document.getElementById('reset-game');
        resetBtn.addEventListener('click', () => this.resetGame());
    }

    resetGame() {
        clearInterval(this.timer);
        this.flippedCards = [];
        this.matchedPairs = 0;
        this.attempts = 0;
        this.gameTime = 0;
        this.isPlaying = false;
        
        document.getElementById('attempts').textContent = '0';
        document.getElementById('matches').textContent = '0';
        document.getElementById('game-time').textContent = '0';
        
        this.setupGame();
    }
}

// Quiz de Amor
class LoveQuiz {
    constructor() {
        this.questions = [];
        this.currentQuestion = 0;
        this.score = 0;
        this.quizStarted = false;
    }

    init() {
        this.loadQuestions();
        this.setupQuiz();
    }

    loadQuestions() {
        this.questions = [
            {
                question: "¿Cuál es nuestro lugar favorito?",
                options: ["La playa", "Las montañas", "Nuestra casa", "El café del centro"],
                correct: 2
            },
            {
                question: "¿Qué película vimos en nuestra primera cita?",
                options: ["Titanic", "Pelicula de Manes German que no me acuerdo el nombre", "Una película de terror", "Una comedia romántica"],
                correct: 1
            },
            {
                question: "¿Cuál es mi comida favorita que tú preparas?",
                options: ["Lasagna", "Pasta", "Pizza casera", "Ensalada especial"],
                correct: 1
            },
            {
                question: "¿Dónde nos conocimos?",
                options: ["En la universidad", "En un concierto", "Instagram", "En el trabajo"],
                correct: 2
            },
            {
                question: "¿Qué canción es 'nuestra canción'?",
                options: ["Perfect - Ed Sheeran", "Bésame Mucho", "Amor Eterno", "Te Amo"],
                correct: 0
            }
        ];
    }

    setupQuiz() {
        this.showQuestion();
        this.setupRetryButton();
    }

    showQuestion() {
        if (this.currentQuestion >= this.questions.length) {
            this.showResults();
            return;
        }

        const question = this.questions[this.currentQuestion];
        document.getElementById('current-question').textContent = question.question;
        
        const optionsContainer = document.getElementById('quiz-options');
        optionsContainer.innerHTML = '';
        
        question.options.forEach((option, index) => {
            const optionElement = document.createElement('div');
            optionElement.className = 'quiz-option';
            optionElement.textContent = option;
            optionElement.addEventListener('click', () => this.selectAnswer(index));
            optionsContainer.appendChild(optionElement);
        });
        
        this.updateProgress();
    }

    selectAnswer(selectedIndex) {
        const question = this.questions[this.currentQuestion];
        const options = document.querySelectorAll('.quiz-option');
        
        options.forEach((option, index) => {
            if (index === question.correct) {
                option.classList.add('correct');
            } else if (index === selectedIndex && index !== question.correct) {
                option.classList.add('incorrect');
            }
            option.style.pointerEvents = 'none';
        });
        
        if (selectedIndex === question.correct) {
            this.score++;
        }
        
        setTimeout(() => {
            this.currentQuestion++;
            this.showQuestion();
        }, 2000);
    }

    updateProgress() {
        const progress = (this.currentQuestion / this.questions.length) * 100;
        document.getElementById('quiz-progress').innerHTML = 
            `<div class="quiz-progress-bar" style="width: ${progress}%"></div>`;
    }

    showResults() {
        document.getElementById('quiz-options').classList.add('hidden');
        document.getElementById('current-question').classList.add('hidden');
        document.getElementById('quiz-progress').classList.add('hidden');
        
        const resultContainer = document.getElementById('quiz-result');
        const scoreElement = document.getElementById('quiz-score');
        const messageElement = document.getElementById('quiz-message');
        
        resultContainer.classList.remove('hidden');
        scoreElement.textContent = `Puntuación: ${this.score}/${this.questions.length}`;
        
        if (this.score === this.questions.length) {
            messageElement.textContent = "¡Perfecto! Eres el amor de mi vida y lo sabes todo sobre nosotros 💖";
            if (typeof app !== 'undefined') {
                app.achievements.unlock('perfectQuiz');
            }
        } else if (this.score >= this.questions.length * 0.7) {
            messageElement.textContent = "¡Muy bien! Conoces muy bien nuestra relación 💕";
        } else {
            messageElement.textContent = "¡Buen intento! Tenemos que crear más recuerdos juntos 😊";
        }
    }

    setupRetryButton() {
        const retryBtn = document.getElementById('retry-quiz');
        retryBtn.addEventListener('click', () => this.resetQuiz());
    }

    resetQuiz() {
        this.currentQuestion = 0;
        this.score = 0;
        
        document.getElementById('quiz-options').classList.remove('hidden');
        document.getElementById('current-question').classList.remove('hidden');
        document.getElementById('quiz-progress').classList.remove('hidden');
        document.getElementById('quiz-result').classList.add('hidden');
        
        this.showQuestion();
    }
}

// Carta de Amor Interactiva
class LoveLetter {
    constructor() {
        this.letterBody = document.getElementById('letter-body');
        this.letterDate = document.getElementById('letter-date');
        this.letterSeal = document.getElementById('letter-seal');
    }

    init() {
        this.setupDate();
        this.setupSaveButton();
        this.setupPrintButton();
        this.setupSealEffect();
    }

    setupDate() {
        const today = new Date();
        this.letterDate.textContent = today.toLocaleDateString('es-ES', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    }

    setupSaveButton() {
        const saveBtn = document.getElementById('save-letter');
        saveBtn.addEventListener('click', () => {
            const letterContent = this.letterBody.innerHTML;
            localStorage.setItem('loveLetter', letterContent);
            
            // Mostrar notificación
            this.showNotification('Carta guardada correctamente 💝');
            
            // Desbloquear logro
            if (typeof app !== 'undefined') {
                app.achievements.unlock('savedLoveLetter');
            }
        });
    }

    setupPrintButton() {
        const printBtn = document.getElementById('print-letter');
        printBtn.addEventListener('click', () => {
            window.print();
        });
    }

    setupSealEffect() {
        this.letterSeal.addEventListener('click', () => {
            this.letterSeal.style.animation = 'pulse 0.5s ease';
            setTimeout(() => {
                this.letterSeal.style.animation = '';
            }, 500);
        });
    }

    showNotification(message) {
        const notification = document.createElement('div');
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: var(--primary-color);
            color: white;
            padding: 1rem 2rem;
            border-radius: 10px;
            box-shadow: var(--shadow);
            z-index: 1002;
            transform: translateX(400px);
            transition: transform 0.5s cubic-bezier(0.68, -0.55, 0.265, 1.55);
        `;
        notification.textContent = message;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 100);
        
        setTimeout(() => {
            notification.style.transform = 'translateX(400px)';
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 500);
        }, 3000);
    }
}

// Regalos Virtuales
class VirtualGifts {
    constructor() {
        this.gifts = document.querySelectorAll('.gift-box');
        this.giftMessage = document.getElementById('gift-message');
    }

    init() {
        this.setupGiftInteractions();
    }

    setupGiftInteractions() {
        this.gifts.forEach(gift => {
            gift.addEventListener('click', () => {
                const giftType = gift.getAttribute('data-gift');
                this.openGift(giftType);
            });
        });

        document.getElementById('close-gift').addEventListener('click', () => {
            this.closeGift();
        });
    }

    openGift(giftType) {
        const gifts = {
            flores: {
                title: "💐 Ramo de Flores Eternas",
                description: "Flores tan hermosas y especiales como tú. Que nunca se marchiten, como mi amor por ti."
            },
            chocolate: {
                title: "🍫 Caja de Chocolates del Amor",
                description: "Dulces momentos para endulzar tu día, como endulzas mi vida cada día."
            },
            joya: {
                title: "💎 Joyería del Corazón",
                description: "Una joya tan valiosa como lo eres tú para mí. Brillas más que cualquier diamante."
            },
            viaje: {
                title: "✈️ Viaje Romántico",
                description: "Una aventura juntos hacia donde quieras. El mundo es nuestro para explorar."
            },
            cena: {
                title: "🍽️ Cena Especial",
                description: "Una velada romántica solo para nosotros, con tu comida favorita y mucha compañía."
            },
            poema: {
                title: "📜 Poema de Amor",
                description: "Versos que nacen de mi corazón para describir lo que siento por ti."
            }
        };

        const gift = gifts[giftType];
        document.getElementById('gift-title').textContent = gift.title;
        document.getElementById('gift-description').textContent = gift.description;
        
        this.giftMessage.classList.remove('hidden');
        
        // Efectos visuales
        if (typeof app !== 'undefined') {
            app.particles.createHearts(5, this.giftMessage);
        }
        
        // Desbloquear logro
        if (typeof app !== 'undefined') {
            app.achievements.unlock(`opened${giftType.charAt(0).toUpperCase() + giftType.slice(1)}Gift`);
        }
    }

    closeGift() {
        this.giftMessage.classList.add('hidden');
    }
}

// Sistema de Sorpresas
class SurpriseSystem {
    constructor() {
        this.surpriseBtn = document.getElementById('surprise-btn');
        this.surpriseContent = document.getElementById('surprise-content');
        this.fireworksContainer = document.getElementById('fireworks-container');
    }

    init() {
        this.setupSurpriseButton();
        this.setupExportButtons();
    }

    setupSurpriseButton() {
        this.surpriseBtn.addEventListener('click', () => {
            this.revealSurprise();
        });
    }

    revealSurprise() {
        // Ocultar botón con animación
        this.surpriseBtn.style.transform = 'scale(0)';
        setTimeout(() => {
            this.surpriseBtn.style.display = 'none';
        }, 300);
        
        // Mostrar contenido
        setTimeout(() => {
            this.surpriseContent.classList.remove('hidden');
            this.surpriseContent.style.animation = 'fadeInUp 1s ease';
        }, 500);
        
        // Efectos especiales
        this.launchFireworks();
        this.createConfetti();
        
        // Reproducir sonido
        if (typeof app !== 'undefined') {
            app.audioManager.playSound('celebration');
        }
        
        // Desbloquear logro final
        if (typeof app !== 'undefined') {
            app.achievements.unlock('finalSurprise');
            app.achievements.showAchievementsList();
        }
        
        // Mostrar AR experience después de 3 segundos
        setTimeout(() => {
            this.showARExperience();
        }, 3000);
    }

    launchFireworks() {
        for (let i = 0; i < 15; i++) {
            setTimeout(() => {
                this.createFirework();
            }, i * 300);
        }
    }

    createFirework() {
        const firework = document.createElement('div');
        firework.style.cssText = `
            position: absolute;
            width: 5px;
            height: 5px;
            border-radius: 50%;
            background: ${this.getRandomColor()};
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            box-shadow: 0 0 10px 2px currentColor;
            z-index: 1;
        `;
        
        this.fireworksContainer.appendChild(firework);
        
        // Animación de explosión
        const explosion = firework.animate([
            { transform: 'scale(1)', opacity: 1 },
            { transform: 'scale(0)', opacity: 0 }
        ], {
            duration: 1000,
            easing: 'ease-out'
        });
        
        explosion.onfinish = () => {
            this.createParticles(firework.style.left, firework.style.top, firework.style.backgroundColor);
            firework.remove();
        };
    }

    createParticles(x, y, color) {
        for (let i = 0; i < 12; i++) {
            const particle = document.createElement('div');
            particle.style.cssText = `
                position: absolute;
                width: 3px;
                height: 3px;
                border-radius: 50%;
                background: ${color};
                left: ${x};
                top: ${y};
                box-shadow: 0 0 5px 1px currentColor;
                z-index: 1;
            `;
            
            this.fireworksContainer.appendChild(particle);
            
            const angle = (i / 12) * Math.PI * 2;
            const distance = 50 + Math.random() * 50;
            
            particle.animate([
                { transform: 'translate(0, 0) scale(1)', opacity: 1 },
                { transform: `translate(${Math.cos(angle) * distance}px, ${Math.sin(angle) * distance}px) scale(0)`, opacity: 0 }
            ], {
                duration: 1000 + Math.random() * 500,
                easing: 'cubic-bezier(0.215, 0.61, 0.355, 1)'
            }).onfinish = () => {
                particle.remove();
            };
        }
    }

    createConfetti() {
        const confettiContainer = document.getElementById('confetti-container');
        const colors = ['#e84393', '#fd79a8', '#fab1a0', '#74b9ff', '#a29bfe', '#ffeaa7'];
        
        for (let i = 0; i < 150; i++) {
            setTimeout(() => {
                const confetti = document.createElement('div');
                confetti.className = 'confetti';
                confetti.style.cssText = `
                    width: ${Math.random() * 10 + 5}px;
                    height: ${Math.random() * 10 + 5}px;
                    background: ${colors[Math.floor(Math.random() * colors.length)]};
                    position: absolute;
                    top: -20px;
                    left: ${Math.random() * 100}%;
                    border-radius: ${Math.random() > 0.5 ? '50%' : '0'};
                    transform: rotate(${Math.random() * 360}deg);
                `;
                
                confettiContainer.appendChild(confetti);
                
                confetti.animate([
                    { transform: 'translateY(0) rotate(0deg)', opacity: 1 },
                    { transform: `translateY(100vh) rotate(${Math.random() * 720}deg)`, opacity: 0 }
                ], {
                    duration: Math.random() * 3000 + 2000,
                    easing: 'cubic-bezier(0.215, 0.61, 0.355, 1)'
                }).onfinish = () => {
                    confetti.remove();
                };
            }, i * 20);
        }
    }

    getRandomColor() {
        const colors = ['#e84393', '#fd79a8', '#fab1a0', '#74b9ff', '#a29bfe', '#ffeaa7'];
        return colors[Math.floor(Math.random() * colors.length)];
    }

    showARExperience() {
        const arExperience = document.getElementById('ar-experience');
        arExperience.classList.remove('hidden');
        
        // Generar QR code (simulado)
        const qrContainer = document.getElementById('qrcode');
        qrContainer.innerHTML = '<div style="width:200px;height:200px;background:#f0f0f0;display:flex;align-items:center;justify-content:center;border-radius:10px;">QR Code<br>Para una sorpresa especial</div>';
        
        document.getElementById('close-ar').addEventListener('click', () => {
            arExperience.classList.add('hidden');
        });
    }

    setupExportButtons() {
        document.getElementById('export-btn').addEventListener('click', () => {
            this.exportAsPDF();
        });
        
        document.getElementById('share-btn').addEventListener('click', () => {
            this.shareExperience();
        });
    }

    exportAsPDF() {
        // En una implementación real, usarías una librería como jsPDF
        alert('📄 Esta función exportaría la página como PDF para guardar el recuerdo');
    }

    shareExperience() {
        if (navigator.share) {
            navigator.share({
                title: 'Feliz Cumpleaños Mi Amor',
                text: 'Mira la página especial que creé para ti',
                url: window.location.href
            });
        } else {
            alert('📤 Comparte el enlace de esta página con tus seres queridos');
        }
    }
}

// Sistema de Logros
class AchievementSystem {
    constructor() {
        this.achievements = {
            startedCelebration: { unlocked: false, name: "Inicio de la Celebración", description: "Comenzaste esta experiencia especial" },
            completedMemoryGame: { unlocked: false, name: "Maestro de la Memoria", description: "Completaste el juego de memoria" },
            perfectQuiz: { unlocked: false, name: "Experto en Amor", description: "Obtuviste puntuación perfecta en el quiz" },
            savedLoveLetter: { unlocked: false, name: "Escritor Romántico", description: "Guardaste tu carta de amor" },
            openedFloresGift: { unlocked: false, name: "Amante de las Flores", description: "Abriste el regalo de flores" },
            openedChocolateGift: { unlocked: false, name: "Dulce Conocedor", description: "Abriste el regalo de chocolates" },
            openedJoyaGift: { unlocked: false, name: "Joyero del Amor", description: "Abriste el regalo de joyería" },
            finalSurprise: { unlocked: false, name: "Sorpresa Final", description: "Descubriste la gran sorpresa" }
        };
    }

    init() {
        this.loadAchievements();
    }

    loadAchievements() {
        const saved = localStorage.getItem('achievements');
        if (saved) {
            const savedAchievements = JSON.parse(saved);
            Object.keys(this.achievements).forEach(key => {
                if (savedAchievements[key]) {
                    this.achievements[key].unlocked = true;
                }
            });
        }
    }

    unlock(achievementKey) {
        if (this.achievements[achievementKey] && !this.achievements[achievementKey].unlocked) {
            this.achievements[achievementKey].unlocked = true;
            this.saveAchievements();
            this.showAchievementNotification(achievementKey);
        }
    }

    saveAchievements() {
        const saveData = {};
        Object.keys(this.achievements).forEach(key => {
            saveData[key] = this.achievements[key].unlocked;
        });
        localStorage.setItem('achievements', JSON.stringify(saveData));
    }

    showAchievementNotification(achievementKey) {
        const achievement = this.achievements[achievementKey];
        const notification = document.getElementById('achievement-notification');
        const achievementText = document.getElementById('achievement-text');
        
        achievementText.textContent = achievement.name;
        notification.classList.remove('hidden');
        notification.classList.add('show');
        
        // Reproducir sonido
        if (typeof app !== 'undefined') {
            app.audioManager.playSound('achievement');
        }
        
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => {
                notification.classList.add('hidden');
            }, 500);
        }, 3000);
    }

    showAchievementsList() {
        const achievementsList = document.getElementById('achievements-list');
        achievementsList.innerHTML = '';
        
        Object.keys(this.achievements).forEach(key => {
            const achievement = this.achievements[key];
            const li = document.createElement('li');
            li.className = achievement.unlocked ? 'unlocked' : '';
            li.textContent = `${achievement.unlocked ? '✅' : '🔒'} ${achievement.name} - ${achievement.description}`;
            achievementsList.appendChild(li);
        });
    }
}

// Sistema de Partículas
class ParticleSystem {
    constructor() {
        this.particles = [];
    }

    init() {
        // El sistema de partículas está listo para usar
    }

    createHearts(count, container) {
        for (let i = 0; i < count; i++) {
            setTimeout(() => {
                const heart = document.createElement('div');
                heart.innerHTML = '❤️';
                heart.style.cssText = `
                    position: absolute;
                    font-size: ${Math.random() * 20 + 10}px;
                    left: ${Math.random() * 100}%;
                    top: 100%;
                    opacity: 0.7;
                    z-index: 5;
                    pointer-events: none;
                `;
                
                container.appendChild(heart);
                
                const animation = heart.animate([
                    { transform: 'translateY(0) rotate(0deg)', opacity: 0.7 },
                    { transform: `translateY(-${Math.random() * 300 + 200}px) rotate(${Math.random() * 360}deg)`, opacity: 0 }
                ], {
                    duration: Math.random() * 3000 + 2000,
                    easing: 'cubic-bezier(0.215, 0.61, 0.355, 1)'
                });
                
                animation.onfinish = () => {
                    heart.remove();
                };
            }, i * 200);
        }
    }

    createFloatingHearts(count, container) {
        for (let i = 0; i < count; i++) {
            const heart = document.createElement('div');
            heart.innerHTML = '💖';
            heart.style.cssText = `
                position: absolute;
                font-size: ${Math.random() * 15 + 10}px;
                left: ${Math.random() * 100}%;
                top: ${Math.random() * 100}%;
                opacity: ${Math.random() * 0.5 + 0.2};
                z-index: 1;
                pointer-events: none;
                animation: float ${Math.random() * 6 + 4}s infinite ease-in-out;
                animation-delay: ${Math.random() * 5}s;
            `;
            
            container.appendChild(heart);
        }
    }
}

// Cursor Personalizado
class CustomCursor {
    constructor() {
        this.cursor = document.querySelector('.custom-cursor');
        this.follower = document.querySelector('.cursor-follower');
    }

    init() {
        this.setupCursorMovement();
        this.setupCursorEffects();
    }

    setupCursorMovement() {
        document.addEventListener('mousemove', (e) => {
            this.cursor.style.left = e.clientX + 'px';
            this.cursor.style.top = e.clientY + 'px';
            
            setTimeout(() => {
                this.follower.style.left = e.clientX + 'px';
                this.follower.style.top = e.clientY + 'px';
            }, 100);
        });
    }

    setupCursorEffects() {
        const interactiveElements = document.querySelectorAll('button, .gift-box, .memory-card, .quiz-option, .nav-links a');
        
        interactiveElements.forEach(el => {
            el.addEventListener('mouseenter', () => {
                this.cursor.style.transform = 'scale(1.5)';
                this.follower.style.transform = 'scale(2)';
            });
            
            el.addEventListener('mouseleave', () => {
                this.cursor.style.transform = 'scale(1)';
                this.follower.style.transform = 'scale(1)';
            });
        });
    }
}

// Gestor de Temas
class ThemeManager {
    constructor() {
        this.isNightMode = false;
        this.themeToggle = document.getElementById('theme-toggle');
    }

    init() {
        this.loadTheme();
        this.setupThemeToggle();
    }

    loadTheme() {
        const savedTheme = localStorage.getItem('theme');
        this.isNightMode = savedTheme === 'night';
        this.applyTheme();
    }

    setupThemeToggle() {
        this.themeToggle.addEventListener('click', () => {
            this.toggleTheme();
        });
    }

    toggleTheme() {
        this.isNightMode = !this.isNightMode;
        this.applyTheme();
        this.saveTheme();
    }

    applyTheme() {
        if (this.isNightMode) {
            document.body.classList.add('night-mode');
            this.themeToggle.textContent = '☀️';
        } else {
            document.body.classList.remove('night-mode');
            this.themeToggle.textContent = '🌙';
        }
    }

    saveTheme() {
        localStorage.setItem('theme', this.isNightMode ? 'night' : 'day');
    }
}

// Efecto de Máquina de Escribir
class Typewriter {
    constructor(element, texts, speed = 50) {
        this.element = element;
        this.texts = texts;
        this.speed = speed;
        this.currentTextIndex = 0;
        this.currentCharIndex = 0;
        this.isDeleting = false;
    }

    start() {
        this.type();
    }

    type() {
        const currentText = this.texts[this.currentTextIndex];
        
        if (this.isDeleting) {
            this.element.innerHTML = currentText.substring(0, this.currentCharIndex - 1);
            this.currentCharIndex--;
        } else {
            this.element.innerHTML = currentText.substring(0, this.currentCharIndex + 1);
            this.currentCharIndex++;
        }
        
        if (!this.isDeleting && this.currentCharIndex === currentText.length) {
            setTimeout(() => {
                this.isDeleting = true;
                this.type();
            }, 2000);
        } else if (this.isDeleting && this.currentCharIndex === 0) {
            this.isDeleting = false;
            this.currentTextIndex = (this.currentTextIndex + 1) % this.texts.length;
            setTimeout(() => this.type(), 500);
        } else {
            setTimeout(() => this.type(), this.isDeleting ? this.speed / 2 : this.speed);
        }
    }
}

// Contador de Tiempo Juntos
class TimeCounter {
    constructor(startDate) {
        this.startDate = startDate;
        this.counterElement = document.getElementById('time-counter');
    }

    init() {
        this.updateCounter();
        setInterval(() => this.updateCounter(), 1000);
    }

    updateCounter() {
        const now = new Date();
        const diff = now - this.startDate;
        
        const years = Math.floor(diff / (1000 * 60 * 60 * 24 * 365));
        const months = Math.floor((diff % (1000 * 60 * 60 * 24 * 365)) / (1000 * 60 * 60 * 24 * 30));
        const days = Math.floor((diff % (1000 * 60 * 60 * 24 * 30)) / (1000 * 60 * 60 * 24));
        
        this.counterElement.innerHTML = `
            <div class="time-unit">
                <span class="time-number">${years}</span>
                <span class="time-label">Años</span>
            </div>
            <div class="time-unit">
                <span class="time-number">${months}</span>
                <span class="time-label">Meses</span>
            </div>
            <div class="time-unit">
                <span class="time-number">${days}</span>
                <span class="time-label">Días</span>
            </div>
        `;
    }
}

// Inicializar la aplicación cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
    window.app = new BirthdayApp();
});