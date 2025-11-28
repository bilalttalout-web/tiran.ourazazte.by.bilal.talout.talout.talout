const modal = document.getElementById('bookingModal');
const modalTitle = document.getElementById('modalTitle');
const datesContainer = document.getElementById('datesContainer');
const slotsContainer = document.getElementById('slotsContainer');

let currentField = '';
let selectedDate = null;
let selectedTime = null;

// Generate next 7 days
function getNextDays() {
    const days = [];
    const today = new Date();
    
    for (let i = 0; i < 7; i++) {
        const date = new Date(today);
        date.setDate(today.getDate() + i);
        days.push({
            dayName: date.toLocaleDateString('en-US', { weekday: 'short' }),
            dayNumber: date.getDate(),
            fullDate: date.toLocaleDateString('en-GB') // DD/MM/YYYY
        });
    }
    return days;
}

// Generate time slots (10:00 to 23:00)
function getSlots() {
    const slots = [];
    for (let i = 10; i < 23; i++) {
        slots.push(`${i}:00 - ${i + 1}:00`);
    }
    return slots;
}

function openBooking(fieldName) {
    currentField = fieldName;
    modalTitle.textContent = `Book ${fieldName}`;
    modal.style.display = 'flex';
    setTimeout(() => modal.classList.add('show'), 10);
    
    renderDates();
    renderSlots(); // Reset slots
}

function closeBooking() {
    modal.classList.remove('show');
    setTimeout(() => {
        modal.style.display = 'none';
        currentField = '';
        selectedDate = null;
        selectedTime = null;
    }, 300);
}

function renderDates() {
    datesContainer.innerHTML = '';
    const days = getNextDays();
    
    days.forEach((day, index) => {
        const dateEl = document.createElement('div');
        dateEl.className = `date-card ${index === 0 ? 'active' : ''}`;
        if (index === 0) selectedDate = day.fullDate; // Default to today
        
        dateEl.innerHTML = `
            <div class="day">${day.dayName}</div>
            <div class="date">${day.dayNumber}</div>
        `;
        
        dateEl.onclick = () => {
            document.querySelectorAll('.date-card').forEach(el => el.classList.remove('active'));
            dateEl.classList.add('active');
            selectedDate = day.fullDate;
            renderSlots(); // Re-render slots (could be randomized availability in real app)
        };
        
        datesContainer.appendChild(dateEl);
    });
}

function renderSlots() {
    slotsContainer.innerHTML = '';
    const slots = getSlots();
    
    slots.forEach(time => {
        const slotEl = document.createElement('div');
        slotEl.className = 'time-slot';
        slotEl.textContent = time;
        
        slotEl.onclick = () => {
            if (confirm(`Confirm booking for ${currentField}\nDate: ${selectedDate}\nTime: ${time}?`)) {
                bookSlot(time);
            }
        };
        
        slotsContainer.appendChild(slotEl);
    });
}

function bookSlot(time) {
    const phoneNumber = '212779985378'; // WhatsApp number
    const message = `Hello, I would like to book an appointment.\n\nField: ${currentField}\nDate: ${selectedDate}\nTime: ${time}`;
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
    
    window.open(whatsappUrl, '_blank');
    closeBooking();
}

// Close modal when clicking outside
window.onclick = function(event) {
    if (event.target == modal) {
        closeBooking();
    }
}
