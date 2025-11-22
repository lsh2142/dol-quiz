document.addEventListener('DOMContentLoaded', () => {
    const startBtn = document.getElementById('start-btn');
    const nextBtn = document.getElementById('next-btn');
    const prevBtn = document.getElementById('prev-btn');
    const retryBtn = document.getElementById('retry-btn');

    const welcomeScreen = document.getElementById('welcome-screen');
    const quizScreen = document.getElementById('quiz-screen');
    const resultScreen = document.getElementById('result-screen');
    const questionArea = document.getElementById('question-area');

    // --- 퀴즈 데이터 ---
    // multiple-choice의 options에 image 속성을 추가하여 이미지 경로를 지정할 수 있습니다.
    const quizzes = [
        {
            question: "Q1. 다음 중 예준이의 100일 사진은 무엇일까요?",
            type: "multiple-choice",
            options: [
                { text: "", image: "images/yejun_100_1.jpg" },
                { text: "", image: "images/yejun_100_2.jpg" },
                { text: "", image: "images/yejun_100_3.jpg" },
                { text: "", image: "images/yejun_100_4.jpg" }                
            ]
        },
        {
            question: "Q2. 예준이가 태어났을 때 몸무게는 얼마였을까요?",
            type: "subjective",
        },
        {
            question: "Q3. 예준이가 들으면 춤추는 노래 맞추기",
            type: "subjective",
        },
        {
            question: "Q4. 예준이의 이름 후보가 아니었던 것은?",
            type: "multiple-choice",
            options: [
                { text: "하준"},
                { text: "로운"},
                { text: "도윤"},
                { text: "가람"}
            ]
        },
        {
            question: "Q5. 다음중 우리가 한번도 쓰지 않은 장난감은?",
            type: "multiple-choice",
            options: [
                { text: "미끄럼틀", image: "images/designskin.jpg" },
                { text: "국민문짝", image: "images/basic_door.png" },
                { text: "아기체육관", image: "images/baby_gym.jpg" },
                { text: "모빌", image: "images/tiny_mobil.jpg" }                
            ]
        },
        {
            question: "Q6. 다음중 예준이가 잠잘때 하는 행동이 아닌것은?",
            type: "multiple-choice",
            options: [
                { text: "눈비비기"},
                { text: "귀만지기"},
                { text: "머리 쥐어뜯기"},
                { text: "코 후비기"}
            ]
        }, 
        {
            question: "Q7. 다음중 예준이가 안먹어본 식재료는?",
            type: "multiple-choice",
            options: [
                { text: "파프리카"},
                { text: "치커리"},
                { text: "우엉"},
                { text: "아스파라거스"}
            ]
        },
        {
            question: "Q8. 예준이가 혼자 물건을 붙잡고 일어선날? (UpDown)",
            question_img : "images/yejun_standup.jpg",
            type: "subjective",            
        },
        

    ];

    let currentQuizIndex = 0;
    let selectedAnswer = null;

    startBtn.addEventListener('click', startQuiz);
    nextBtn.addEventListener('click', handleNextQuestion);
    prevBtn.addEventListener('click', handlePrevQuestion);
    retryBtn.addEventListener('click', startQuiz);

    function startQuiz() {
        currentQuizIndex = 0;
        welcomeScreen.classList.add('hidden');
        resultScreen.classList.add('hidden');
        quizScreen.classList.remove('hidden');
        showQuestion();
    }

    function showQuestion() {
        selectedAnswer = null;
        const quiz = quizzes[currentQuizIndex];
        questionArea.innerHTML = `<h3>${quiz.question}</h3>`;

        if (quiz.question_img) {
            const img = document.createElement('img');
            img.src = quiz.question_img;
            img.alt = "질문 이미지";
            img.className = 'question-image';
            questionArea.appendChild(img);
        }

        if (quiz.type === 'multiple-choice') {
            const optionsGrid = document.createElement('div');
            optionsGrid.className = 'options-grid';
            quiz.options.forEach((option, index) => {
                const button = document.createElement('button');
                button.className = 'option-btn';
                
                if (option.image) {
                    const img = document.createElement('img');
                    img.src = option.image;
                    img.alt = option.text;
                    button.appendChild(img);
                } else {
                    button.classList.add('no-image');
                }
                
                const textSpan = document.createElement('span');
                textSpan.textContent = `${index + 1}. ${option.text}`;
                button.appendChild(textSpan);

                button.addEventListener('click', () => selectOption(button, option.text));
                optionsGrid.appendChild(button);
            });
            questionArea.appendChild(optionsGrid);
        } else { // subjective
            const input = document.createElement('input');
            input.type = 'text';
            input.id = 'subjective-input';
            input.placeholder = '정답을 입력하세요';
            questionArea.appendChild(input);
        }

        // 버튼 텍스트 및 보이기/숨기기 처리
        prevBtn.style.display = currentQuizIndex === 0 ? 'none' : 'inline-block';
        nextBtn.textContent = currentQuizIndex === quizzes.length - 1 ? "퀴즈 종료" : "다음 문제";
    }

    function selectOption(button, optionText) {
        const buttons = document.querySelectorAll('.option-btn');
        buttons.forEach(btn => btn.classList.remove('selected'));
        button.classList.add('selected');
        selectedAnswer = optionText;
    }

    function handleNextQuestion() {
        if (currentQuizIndex < quizzes.length - 1) {
            currentQuizIndex++;
            showQuestion();
        } else {
            showResult();
        }
    }

    function handlePrevQuestion() {
        if (currentQuizIndex > 0) {
            currentQuizIndex--;
            showQuestion();
        }
    }

    function showResult() {
        quizScreen.classList.add('hidden');
        resultScreen.classList.remove('hidden');
    }
});
