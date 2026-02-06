document.addEventListener('DOMContentLoaded', () => {
    const heartsContainer = document.getElementById('hearts-container');
    const nameContainer = document.getElementById('name-container');
    const textContainer = document.getElementById('text-container');
    const container = document.getElementById('container');

    const numWhiteHearts = 20;

    for (let i = 0; i < numWhiteHearts; i++) {
        const heart = document.createElement('div');
        heart.classList.add('heart', 'white');
        heart.style.left = `${Math.random() * 100}vw`;
        heart.style.top = `${Math.random() * 100}vh`;
        heart.style.animationDelay = `${Math.random() * 2}s`;
        heartsContainer.appendChild(heart);
    }

    setTimeout(() => {
        const name = 'musky';
        const letters = {
            'm': [
                {x: 0, y: 50}, {x: 0, y: 25}, {x: 0, y: 0}, {x: 12.5, y: 12.5}, {x: 25, y: 25}, {x: 37.5, y: 12.5}, {x: 50, y: 0}, {x: 50, y: 25}, {x: 50, y: 50}
            ],
            'u': [
                {x: 0, y: 0}, {x: 0, y: 25}, {x: 0, y: 50}, {x: 25, y: 50}, {x: 50, y: 50}, {x: 50, y: 25}, {x: 50, y: 0}
            ],
            's': [
                {x: 50, y: 0}, {x: 25, y: 0}, {x: 0, y: 25}, {x: 25, y: 50}, {x: 50, y: 50}
            ],
            'k': [
                {x: 0, y: 0}, {x: 0, y: 25}, {x: 0, y: 50}, {x: 25, y: 25}, {x: 50, y: 0}, {x: 50, y: 50}
            ],
            'y': [
                {x: 0, y: 0}, {x: 25, y: 25}, {x: 50, y: 0}, {x: 25, y: 50}
            ]
        };

        let currentX = -150;
        for (let i = 0; i < name.length; i++) {
            const letter = name[i];
            const coordinates = letters[letter];
            if (coordinates) {
                coordinates.forEach(coord => {
                    const heart = document.createElement('div');
                    heart.classList.add('heart', 'red');
                    heart.style.left = `${currentX + coord.x}px`;
                    heart.style.top = `${coord.y}px`;
                    heart.style.opacity = '1';
                    nameContainer.appendChild(heart);
                });
                currentX += 70;
            }
        }
        nameContainer.style.opacity = '1';
    }, 4000);

    setTimeout(() => {
        textContainer.textContent = 'Happy Rose Day';
    }, 6000);


    function createRose(x, y) {
        const rose = document.createElement('div');
        rose.classList.add('rose');
        rose.style.left = `${x}px`;
        rose.style.top = `${y}px`;
        container.appendChild(rose);

        setTimeout(() => {
            rose.remove();
        }, 3000);
    }

    container.addEventListener('touchstart', (e) => {
        for (let i = 0; i < e.touches.length; i++) {
            createRose(e.touches[i].clientX, e.touches[i].clientY);
        }
    });

    container.addEventListener('mousedown', (e) => {
        createRose(e.clientX, e.clientY);
    });
});
