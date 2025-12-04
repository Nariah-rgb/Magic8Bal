function shakeMagic8Ball() {
    const question = prompt("What is your question for the Magic 8 Ball?")

    if(question === null) {
        document.getElementById('response-text').innerText= 'Please Ask a Question!';
        document.getElementById('response-text').classList = 'lead text-danger';
        document.getElementById('response-image').src = 'default-image.jpg'
        return
    }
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
        image = 'yes-image.jpg'
        color = 'text-success'
        break
        case 1:
            answer = 'No'
            image = 'no-image.jpg'
            color = 'text-danger'
            break
        case 2:
            answer = 'Maybe'
            image = 'maybe-image.jpg'
            color = 'text-warning'
            break
        case 3:
            answer = 'Ask again later'
            image = 'later-image.jpg'
            color = 'text-secondary'
            break
        case 4:
            answer = 'Cannot predict now'
            image = 'cannot-predict-image.jpg'
            color = 'text-muted'
            break
        case 5:
            answer = "Don't count on it"
            image = 'dont-count-on-it-image.jpg'
            color = 'text-danger'
            break
        case 6:
            answer = 'Most likely'
            image = 'most-likely-image.jpg'
            color = 'text-success'
            break
        case 7:
            answer = 'Outlook not so good'
            image = 'outlook-not-so-good-image.jpg'
            color = 'text-danger'
            break
            default:
            break
}

const responseText = document.getElementById('response-text')
responseText.innerText = answer
responseText.classList = `display-4 ${color}`
document.getElementById('response-image').src = image