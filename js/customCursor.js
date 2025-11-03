// Functionele component voor aangepaste cursor
function CustomCursor() {
    // State voor de huidige cursor en de vertraagde cursorpositie
    let position = { x: 0, y: 0 };
    let delayedPosition = { x: 0, y: 0 };

    // Functie om de cursorpositie bij te werken wanneer de muis beweegt
    function updateCursorPosition(e) {
        const { clientX, clientY } = e;
        // Directe positie bijwerken wanneer de muis beweegt
        position = { x: clientX, y: clientY };

        // Positie met vertraging bijwerken na 100 milliseconden
        setTimeout(() => {
            delayedPosition = {
                x: clientX,
                y: clientY,
            };
            render();
        }, 100);
    }

    // Event listener toevoegen voor het luisteren naar de muisbeweging
    document.addEventListener('mousemove', updateCursorPosition);

    // Cleanup-functie om de event listener te verwijderen bij het unmounten van de component
    function cleanup() {
        document.removeEventListener('mousemove', updateCursorPosition);
    }

    // Render functie voor het updaten van de cursorpositie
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

    // Initialiseer het renderen
    render();

    // Render het component
    return cleanup;
}

const cleanupFunction = CustomCursor();
// Call cleanupFunction when you want to unmount the component

