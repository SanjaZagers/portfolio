
function CustomCursor() {
    let position = { x: 0, y: 0 };
    let delayedPosition = { x: 0, y: 0 };

    function updateCursorPosition(e) {
        const { clientX, clientY } = e;
        position = { x: clientX, y: clientY };

        setTimeout(() => {
            delayedPosition = {
                x: clientX,
                y: clientY,
            };
            render();
        }, 100);
    }

    document.addEventListener('mousemove', updateCursorPosition);

    function cleanup() {
        document.removeEventListener('mousemove', updateCursorPosition);
    }

    function render() {
        const customCursor = document.querySelector('.custom-cursor');
        if (customCursor) {
            customCursor.style.left = `${position.x}px`;
            customCursor.style.top = `${position.y}px`;
        }

        const delayedCursor = document.querySelector('.delayed-cursor');
        if (delayedCursor) {
            delayedCursor.style.left = `${delayedPosition.x}px`;
            delayedCursor.style.top = `${delayedPosition.y}px`;
        }
    }

    render();

    return cleanup;
}

const cleanupFunction = CustomCursor();

