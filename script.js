document.addEventListener('DOMContentLoaded', () => {
    const button = document.getElementById('greet-button');
    const message = document.getElementById('message');

    let clickCount = 0;

    button.addEventListener('click', () => {
        clickCount++;
        message.textContent = `Button clicked ${clickCount} time${clickCount !== 1 ? 's' : ''}`;
    });
});
