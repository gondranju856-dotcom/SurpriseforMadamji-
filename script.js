document.addEventListener("DOMContentLoaded", () => {

    /* =====================================================
       MUSIC
    ===================================================== */

    const bgMusic = document.getElementById("bgMusic");


    /* =====================================================
       BASIC ELEMENTS
    ===================================================== */

    const openBtn =
        document.getElementById("openBtn");

    const welcome =
        document.getElementById("welcome");

    const surprise =
        document.getElementById("surprise");

    const story =
        document.getElementById("story");

    const typingText =
        document.getElementById("typingText");

    const nextBtn =
        document.getElementById("nextBtn");

    const storyCards =
        document.querySelectorAll(".story-card");

    const storyButtons =
        document.querySelectorAll(".story-next");


    /* =====================================================
       OPEN SURPRISE + MUSIC
    ===================================================== */

    if (openBtn) {

        openBtn.addEventListener("click", () => {

            /*
              Start music only after the user's tap.
              This is important for mobile browsers.
            */

            if (bgMusic) {

                bgMusic.volume = 0.45;

                bgMusic.loop = true;

                bgMusic.play()
                    .then(() => {
                        console.log("Music started ❤️");
                    })
                    .catch((error) => {
                        console.log(
                            "Music could not start:",
                            error
                        );
                    });
            }


            if (welcome) {
                welcome.style.display = "none";
            }


            if (surprise) {
                surprise.style.display = "flex";
            }


            startTyping();

            createHearts();
            createPetals();
            createSparkles();

        });

    }


    /* =====================================================
       TYPEWRITER
    ===================================================== */

    const message =
        "Akanksha, even though we're far away from each other, I wanted to create something that could travel that distance for me. Something small, but made especially for you. ❤️";

    let index = 0;


    function startTyping() {

        if (!typingText) return;

        typingText.innerHTML = "";

        index = 0;

        typeCharacter();

    }


    function typeCharacter() {

        if (!typingText) return;


        if (index < message.length) {

            typingText.innerHTML +=
                message.charAt(index);

            index++;

            setTimeout(
                typeCharacter,
                45
            );

        }

    }


    /* =====================================================
       SHOW STORY
    ===================================================== */

    if (nextBtn) {

        nextBtn.addEventListener("click", () => {

            if (surprise) {
                surprise.style.display = "none";
            }


            if (story) {
                story.style.display = "flex";
            }

        });

    }


    /* =====================================================
       STORY CARDS
    ===================================================== */

    let currentStory = 0;


    storyButtons.forEach((button) => {

        button.addEventListener("click", () => {

            if (storyCards[currentStory]) {

                storyCards[currentStory]
                    .classList.remove("active");

            }


            currentStory++;


            if (storyCards[currentStory]) {

                storyCards[currentStory]
                    .classList.add("active");

            }

        });

    });


    /* =====================================================
       FLOATING HEARTS
    ===================================================== */

    function createHearts() {

        const container =
            document.querySelector(".hearts");

        if (!container) return;


        const symbols = [
            "❤️",
            "💕",
            "💗",
            "💖",
            "💓"
        ];


        setInterval(() => {

            const heart =
                document.createElement("span");


            heart.classList.add(
                "floating-heart"
            );


            heart.innerHTML =
                symbols[
                    Math.floor(
                        Math.random() *
                        symbols.length
                    )
                ];


            heart.style.left =
                Math.random() * 100 + "vw";


            heart.style.fontSize =
                15 +
                Math.random() * 25 +
                "px";


            heart.style.animationDuration =
                5 +
                Math.random() * 5 +
                "s";


            container.appendChild(heart);


            setTimeout(() => {

                heart.remove();

            }, 10000);

        }, 500);

    }


    /* =====================================================
       FALLING PETALS
    ===================================================== */

    function createPetals() {

        const container =
            document.querySelector(".petals");

        if (!container) return;


        setInterval(() => {

            const petal =
                document.createElement("span");


            petal.classList.add(
                "falling-petal"
            );


            petal.innerHTML = "🌸";


            petal.style.left =
                Math.random() * 100 + "vw";


            petal.style.fontSize =
                12 +
                Math.random() * 15 +
                "px";


            petal.style.animationDuration =
                5 +
                Math.random() * 5 +
                "s";


            container.appendChild(petal);


            setTimeout(() => {

                petal.remove();

            }, 10000);

        }, 700);

    }


    /* =====================================================
       SPARKLES
    ===================================================== */

    function createSparkles() {

        const container =
            document.querySelector(".stars");

        if (!container) return;


        setInterval(() => {

            const sparkle =
                document.createElement("span");


            sparkle.classList.add(
                "sparkle"
            );


            sparkle.innerHTML = "✦";


            sparkle.style.left =
                Math.random() * 100 + "vw";


            sparkle.style.top =
                Math.random() * 100 + "vh";


            sparkle.style.fontSize =
                8 +
                Math.random() * 15 +
                "px";


            container.appendChild(sparkle);


            setTimeout(() => {

                sparkle.remove();

            }, 3000);

        }, 250);

    }


    /* =====================================================
       SHOW BOUQUET
    ===================================================== */

    const bouquetBtn =
        document.getElementById("bouquetBtn");

    const bouquet =
        document.getElementById("bouquet");


    if (bouquetBtn) {

        bouquetBtn.addEventListener("click", () => {

            if (story) {
                story.style.display = "none";
            }


            if (bouquet) {
                bouquet.style.display = "flex";
            }


            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        });

    }


    /* =====================================================
       PERSONAL LETTER
    ===================================================== */

    const letterBtn =
        document.getElementById("letterBtn");

    const letterSection =
        document.getElementById("letter");

    const openLetterBtn =
        document.getElementById("openLetterBtn");

    const envelope =
        document.getElementById("envelope");

    const letterPaper =
        document.getElementById("letterPaper");


    if (letterBtn) {

        letterBtn.addEventListener("click", () => {

            if (bouquet) {
                bouquet.style.display = "none";
            }


            if (letterSection) {
                letterSection.style.display = "flex";
            }


            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        });

    }


    /* =====================================================
       OPEN LETTER
    ===================================================== */

    if (openLetterBtn) {

        openLetterBtn.addEventListener("click", () => {

            if (envelope) {
                envelope.style.display = "none";
            }


            openLetterBtn.style.display = "none";


            if (letterPaper) {
                letterPaper.style.display = "block";
            }

        });

    }


    /* =====================================================
       FINAL SURPRISE
    ===================================================== */

    /*
       IMPORTANT:
       finalBtn is declared ONLY ONCE here.
    */

    const finalBtn =
        document.getElementById("finalBtn");

    const finalSection =
        document.getElementById("final");

    const foreverBtn =
        document.getElementById("foreverBtn");

    const finalAnswer =
        document.getElementById("finalAnswer");


    /* =====================================================
       SHOW FINAL SURPRISE
    ===================================================== */

    if (finalBtn) {

        finalBtn.addEventListener("click", () => {

            if (letterSection) {
                letterSection.style.display = "none";
            }


            if (finalSection) {
                finalSection.style.display = "flex";
            }


            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        });

    }


    /* =====================================================
       FINAL ANSWER
    ===================================================== */

    if (foreverBtn) {

        foreverBtn.addEventListener("click", () => {

            if (finalAnswer) {

                finalAnswer.innerHTML =
                    "Then keep this little piece of my heart with you. ❤️🫂";

            }


            foreverBtn.innerHTML =
                "Suraj ❤️ Akanksha";


            createFinalHearts();


            /*
               After the final romantic message,
               open the funny quiz.
            */

            setTimeout(() => {

                showQuiz();

            }, 1800);

        });

    }


    /* =====================================================
       FINAL HEARTS
    ===================================================== */

    function createFinalHearts() {

        const container =
            document.querySelector(".final-section");

        if (!container) return;


        for (let i = 0; i < 25; i++) {

            const heart =
                document.createElement("span");


            heart.innerHTML = "❤️";


            heart.style.position =
                "absolute";


            heart.style.left =
                Math.random() * 100 + "%";


            heart.style.bottom =
                "-30px";


            heart.style.fontSize =
                15 +
                Math.random() * 25 +
                "px";


            heart.style.animation =
                "finalHeartFloat " +
                (3 + Math.random() * 4) +
                "s linear forwards";


            heart.style.pointerEvents =
                "none";


            container.appendChild(heart);


            setTimeout(() => {

                heart.remove();

            }, 8000);

        }

    }


    /* =====================================================
       PREMIUM SPARKLE TRAIL
    ===================================================== */

    document.addEventListener(
        "mousemove",
        (event) => {

            if (window.innerWidth <= 600) {
                return;
            }


            const sparkle =
                document.createElement("span");


            sparkle.className =
                "magic-sparkle";


            sparkle.innerHTML = "✦";


            sparkle.style.left =
                event.clientX + "px";


            sparkle.style.top =
                event.clientY + "px";


            document.body.appendChild(
                sparkle
            );


            setTimeout(() => {

                sparkle.remove();

            }, 800);

        }
    );


    /* =====================================================
       REPLAY
    ===================================================== */

    const replayBtn =
        document.getElementById("replayBtn");


    if (replayBtn) {

        replayBtn.addEventListener(
            "click",
            () => {

                window.location.reload();

            }
        );

    }


    /* =====================================================
       PART 10 - FUNNY QUIZ
    ===================================================== */


    /*
       IMPORTANT:
       DO NOT DECLARE finalBtn AGAIN HERE.
    */


    const quizSection =
        document.getElementById("quiz");

    const quizCard =
        document.getElementById("quizCard");

    const questionNumber =
        document.getElementById("questionNumber");

    const question =
        document.getElementById("question");

    const answers =
        document.getElementById("answers");

    const quizFeedback =
        document.getElementById("quizFeedback");

    const quizResult =
        document.getElementById("quizResult");

    const punishmentBtn =
        document.getElementById("punishmentBtn");

    const punishment =
        document.getElementById("punishment");

    const seriousBtn =
        document.getElementById("seriousBtn");


    /* =====================================================
       QUIZ QUESTIONS
    ===================================================== */

    const quizQuestions = [

        {
            question:
                "Who loves whom more? 👀❤️",

            answers: [
                "A) Suraj ❤️",
                "B) Akanksha ❤️",
                "C) Obviously both 😌"
            ],

            messages: [
                "Correct! 😎❤️ Suraj already knew that.",
                "Nice try, Madam Ji. 😂❤️",
                "Hmm... diplomatic answer. Accepted. 😌❤️"
            ]
        },


        {
            question:
                "When Akanksha says 'I'm not angry'... what does it mean? 😭",

            answers: [
                "A) She's actually fine 😇",
                "B) Danger is approaching 🚨",
                "C) Suraj should run 🏃",
                "D) Suraj's time has come 💀"
            ],

            messages: [
                "HAHA... absolutely not. 😂",
                "Correct! 🚨😂 Survival mode activated.",
                "Excellent survival instincts. 🏃😂",
                "You already know the situation. 💀😂"
            ]
        },


        {
            question:
                "Who is more possessive? 👀",

            answers: [
                "A) Suraj 😌",
                "B) Akanksha 👀",
                "C) Both 💀"
            ],

            messages: [
                "Hmm... questionable answer. 👀😂",
                "Okay Madam Ji, we see you. 😂❤️",
                "CORRECT. Nobody is safe. 💀❤️"
            ]
        },


        {
            question:
                "What should Suraj do when Akanksha says 'I'm hungry'? 🍕",

            answers: [
                "A) Ignore her ❌",
                "B) Say 'okay' ❌",
                "C) Find food immediately ✅",
                "D) Run away 🏃"
            ],

            messages: [
                "WRONG! You want Suraj to sleep outside? 😂",
                "Absolutely not. ❌😂",
                "GOOD BOY! 🥳🍕❤️",
                "Running won't save you. 😂"
            ]
        },


        {
            question:
                "What is Akanksha's official status? 👀",

            answers: [
                "A) Normal person",
                "B) Suraj's favourite person ❤️",
                "C) Professional overthinker 😂",
                "D) All of the above 💀❤️"
            ],

            messages: [
                "Technically... no. 😂",
                "CORRECT! ❤️🏆",
                "Okay that's definitely true. 😂",
                "THE MOST CORRECT ANSWER. 💀❤️"
            ]
        }

    ];


    /* =====================================================
       QUIZ VARIABLES
    ===================================================== */

    let currentQuestion = 0;

    let scoreValue = 0;


    /* =====================================================
       SHOW QUIZ
    ===================================================== */

    function showQuiz() {

        if (!quizSection) {
            return;
        }


        quizSection.style.display =
            "flex";


        if (finalSection) {

            finalSection.style.display =
                "none";

        }


        if (quizCard) {

            quizCard.style.display =
                "block";

        }


        if (quizResult) {

            quizResult.style.display =
                "none";

        }


        if (punishment) {

            punishment.style.display =
                "none";

        }


        currentQuestion = 0;

        scoreValue = 0;


        showQuestion();


        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    }


    /* =====================================================
       SHOW QUESTION
    ===================================================== */

    function showQuestion() {

        const q =
            quizQuestions[currentQuestion];


        if (!q) {
            return;
        }


        if (questionNumber) {

            questionNumber.innerHTML =
                "Question " +
                (currentQuestion + 1) +
                " / " +
                quizQuestions.length;

        }


        if (question) {

            question.innerHTML =
                q.question;

        }


        if (answers) {

            answers.innerHTML = "";

        }


        if (quizFeedback) {

            quizFeedback.innerHTML = "";

        }


        q.answers.forEach(
            (answer, index) => {

                const button =
                    document.createElement(
                        "button"
                    );


                button.className =
                    "answerBtn";


                button.innerHTML =
                    answer;


                button.addEventListener(
                    "click",
                    () => {

                        /*
                           Prevent multiple clicks
                           while moving to next question.
                        */

                        const allButtons =
                            answers.querySelectorAll(
                                ".answerBtn"
                            );


                        allButtons.forEach(
                            (btn) => {
                                btn.disabled = true;
                            }
                        );


                        if (quizFeedback) {

                            quizFeedback.innerHTML =
                                q.messages[index];

                        }


                        /*
                           Keep your original
                           scoring system.
                        */

                        scoreValue += 20;


                        setTimeout(() => {

                            currentQuestion++;


                            if (
                                currentQuestion <
                                quizQuestions.length
                            ) {

                                showQuestion();

                            } else {

                                finishQuiz();

                            }

                        }, 1200);

                    }
                );


                answers.appendChild(
                    button
                );

            }
        );

    }


    /* =====================================================
       FINISH QUIZ
    ===================================================== */

    function finishQuiz() {

        if (quizCard) {

            quizCard.style.display =
                "none";

        }


        if (quizResult) {

            quizResult.style.display =
                "block";

        }


        const score =
            document.getElementById(
                "score"
            );


        if (score) {

            score.innerHTML =
                scoreValue +
                " / 100";

        }

    }


    /* =====================================================
       PUNISHMENT
    ===================================================== */

    if (punishmentBtn) {

        punishmentBtn.addEventListener(
            "click",
            () => {

                if (quizResult) {

                    quizResult.style.display =
                        "none";

                }


                if (punishment) {

                    punishment.style.display =
                        "block";

                }

            }
        );

    }


    /* =====================================================
       SERIOUS RELATIONSHIP PART
    ===================================================== */

    if (seriousBtn) {

        seriousBtn.addEventListener(
            "click",
            () => {

                alert(
                    "Okay Madam Ji... ❤️\n\n" +
                    "Now comes the serious part. 🥹❤️\n\n" +
                    "When we finally meet...\n" +
                    "• What is the first thing you want to do together? 🫂\n\n" +
                    "• What is one thing you want us to promise each other? ❤️\n\n" +
                    "• What kind of memories do you want us to create together? 🌸\n\n" +
                    "• And most importantly...\n" +
                    "When distance is finally gone, will you still choose Suraj? ❤️"
                );

            }
        );

    }

});
                           