const userStatus = document.getElementById('userStatus');
let currentUser = null;

function loginAsGuest() {
    const guestName = `Guest${Math.floor(Math.random() * 1000)}`;
    currentUser = guestName;
    userStatus.textContent = `Logged in as ${guestName}`;
    // No server needed; Chatango handles guest login
    alert(`Logged in as ${guestName}! Join the chat with this name!`);
}

function loginWithX() {
    // Simulated X login - users can use their X handle in Chatango
    const xUsername = prompt('Enter your X username (e.g., @futureaiFuture) to use in chat:');
    if (xUsername) {
        currentUser = xUsername;
        userStatus.textContent = `Logged in as ${xUsername} (via X)`;
        alert(`Logged in as ${xUsername}! Join the chat with this name!`);
    } else {
        alert('Login cancelled.');
    }
}