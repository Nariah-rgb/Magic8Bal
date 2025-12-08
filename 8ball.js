function shakeMagic8Ball() {
    const question = prompt("What is your question for the Magic 8 Ball?")

    if (question === null) {
        document.getElementById('response-text').innerText = 'Please Ask a Question!';
        document.getElementById('response-text').classList = 'lead text-danger';
        document.getElementById('response-img').src = 'default-image.jpg'
        return;
    }


    if (!question.trim()) {
        alert('Please enter a valid question!')
        return
    }


    const randomNumber = Math.floor(Math.random() * 8)
    let answer, image, color

    switch (randomNumber) {
        case 0:
            answer = 'Yes'
            image = '8-ball.png'
            color = 'text-success'
            break
        case 1:
            answer = 'No'
            image = '8-ball.png'
            color = 'text-danger'
            break
        case 2:
            answer = 'Maybe'
            image = '8-ball.png'
            color = 'text-warning'
            break
        case 3:
            answer = 'Ask again later'
            image = '8-ball.png'
            color = 'text-secondary'
            break
        case 4:
            answer = 'Cannot predict now'
            image = '8-ball.png'
            color = 'text-muted'
            break
        case 5:
            answer = "Don't count on it"
            image = '8-ball.png'
            color = 'text-danger'
            break
        case 6:
            answer = 'Most likely'
            image = '8-ball.png'
            color = 'text-success'
            break
        case 7:
            answer = 'Outlook not so good'
            image = '8-ball.png'
            color = 'text-danger'
            break
        default:
            break
    }

  const responseText = document.getElementById('response-text');

// set text color + size BEFORE animation
responseText.className = `display-4 ${color}`;

// animate the typed answer
typeWriter(responseText, answer, 45);

    responseText.classList = `display-4 ${color}`
    document.getElementById('response-img').src = `${image}`


// ...existing code...
document.addEventListener('DOMContentLoaded', () => {
  const form = document.querySelector('#questionForm') || document.querySelector('form');
  const answerEl = document.querySelector('#answer') || document.querySelector('.answer');

  if (!form || !answerEl) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    // Put your answer-text logic here (replace the line below)
    answerEl.textContent = 'It is certain.';

    // retrigger animation
    answerEl.classList.remove('animate__animated', 'animate__shakeX');
    void answerEl.offsetWidth; // force reflow
    answerEl.classList.add('animate__animated', 'animate__shakeX');

    // cleanup after animation
    const onEnd = () => {
      answerEl.classList.remove('animate__animated', 'animate__shakeX');
      answerEl.removeEventListener('animationend', onEnd);
    };
    answerEl.addEventListener('animationend', onEnd);
  });
});
// ...existing code...

}

function typeWriter(element, text, speed = 50) {
    element.textContent = "";
    let i = 0;

    function typing() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(typing, speed);
        }
    }

    typing();
}

