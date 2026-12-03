// Small quiz engine with immediate, instructional feedback.
const quizQuestions = [
  {
    question: 'Where should your hook enter first on the next stitch?',
    options: ['Through the front loop only', 'Under or through the indicated loop', 'Beside the yarn tail', 'At random'],
    answer: 1,
    feedback: 'Correct. Follow the stitch diagram and enter at the location called for in the pattern.'
  },
  {
    question: 'What is the usual purpose of a slip knot?',
    options: ['To make the final row', 'To create the first adjustable loop', 'To count stitches', 'To fasten off'],
    answer: 1,
    feedback: 'Correct. A slip knot creates the starting loop, but it may or may not count as a stitch.'
  },
  {
    question: 'If a row is getting wider unexpectedly, what should you check?',
    options: ['The color of the yarn', 'Whether extra chains or stitches were added', 'The room temperature', 'The size of the yarn ball'],
    answer: 1,
    feedback: 'Correct. Count your stitches regularly and look for accidental extra stitches at the edges.'
  }
];

let currentQuestion = 0;
let score = 0;

const questionText = document.querySelector('[data-quiz-question]');
const optionsArea = document.querySelector('[data-quiz-options]');
const feedback = document.querySelector('[data-quiz-feedback]');
const nextButton = document.querySelector('[data-quiz-next]');

function renderQuestion() {
  const item = quizQuestions[currentQuestion];
  questionText.textContent = `Question ${currentQuestion + 1}: ${item.question}`;
  feedback.textContent = '';
  feedback.className = 'mt-3';
  nextButton.hidden = true;
  optionsArea.innerHTML = '';

  item.options.forEach((option, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'quiz-option mb-2';
    button.textContent = option;
    button.addEventListener('click', () => chooseAnswer(index, button));
    optionsArea.appendChild(button);
  });
}

function chooseAnswer(index, selectedButton) {
  const item = quizQuestions[currentQuestion];
  const buttons = optionsArea.querySelectorAll('.quiz-option');
  buttons.forEach((button) => button.disabled = true);

  if (index === item.answer) {
    score += 1;
    selectedButton.classList.add('correct');
    feedback.textContent = item.feedback;
  } else {
    selectedButton.classList.add('incorrect');
    buttons[item.answer].classList.add('correct');
    feedback.textContent = `Not quite. ${item.feedback}`;
  }

  nextButton.hidden = false;
}

if (questionText) {
  nextButton.addEventListener('click', () => {
    currentQuestion += 1;
    if (currentQuestion < quizQuestions.length) {
      renderQuestion();
    } else {
      questionText.textContent = `Finished: ${score} out of ${quizQuestions.length} correct`;
      optionsArea.innerHTML = '';
      feedback.textContent = score === quizQuestions.length
        ? 'Excellent work — you are ready to practice the basic stitches.'
        : 'Review the steps, then try the quiz again to reinforce the key techniques.';
      nextButton.textContent = 'Retake quiz';
      nextButton.onclick = () => {
        currentQuestion = 0;
        score = 0;
        nextButton.textContent = 'Next question';
        renderQuestion();
      };
    }
  });
  renderQuestion();
}
