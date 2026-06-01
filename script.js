// Function to show a specific page and hide others
function showPage(pageId) {
    // 1. Hide all pages
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => {
        page.classList.remove('active');
        // Ensure overlay specific logic is reset
        if(page.classList.contains('overlay')) {
            page.style.display = 'none'; 
        }
    });
    // 2. Show the requested page
    const selectedPage = document.getElementById(pageId);
    if (selectedPage) {
        selectedPage.classList.add('active');
        
        // If it's an overlay (Login/Register), we use Flex to center it
        if(selectedPage.classList.contains('overlay')) {
            selectedPage.style.display = 'flex';
        }
    }
}
// Handle Login Form
function handleLogin(event) {
    event.preventDefault(); // Prevent page reload
    const email = event.target.querySelector('input[type="email"]').value;
    alert(`Login Successful!\nWelcome back, ${email}`);
    showPage('home'); // Redirect to home after login
}
// Handle Registration Form
function handleRegister(event) {
    event.preventDefault();
    const name = event.target.querySelector('input[type="text"]').value;
    alert(`Registration Successful!\nWelcome to StayEasy, ${name}!`);
    showPage('login'); // Redirect to login
}

// Handle Room Selection from Search Page
function selectRoom(roomName, price) {
    // 1. Switch to Booking Page
    showPage('booking');
    
    // 2. Pre-fill the room name
    const roomInput = document.getElementById('selectedRoomInput');
    roomInput.value = `${roomName} - $${price}/month`;
}
// Handle Booking Submission
function handleBooking(event) {
    event.preventDefault();
    const room = document.getElementById('selectedRoomInput').value;
    const date = event.target.querySelector('input[type="date"]').value;
    
    if(!room) {
        alert("Please select a room from the Search page first!");
        showPage('search');
        return;
    }
    alert(`Booking Confirmed!\nRoom: ${room}\nCheck-in: ${date}\n\nThank you for choosing StayEasy!`);
    showPage('home');
}
// Simple Filter Logic (Dummy)
function filterRooms() {
    const location = document.getElementById('locationFilter').value;
    const price = document.getElementById('priceFilter').value;
    alert(`Filter applied:\nLocation: ${location || 'Any'}\nPrice: ${price || 'Any'}\n\n(This would filter the database in a real app)`);
}
// Initialize: Show Home by default
document.addEventListener('DOMContentLoaded', () => {
    showPage('home');
});