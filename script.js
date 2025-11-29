// Global elements
const modal = document.getElementById('appointmentModal');
const whatsappPopup = document.getElementById('whatsappPopup');
const mainNav = document.getElementById('mainNav');

// ----------------------------------------------------
// Navigation & Modal Functions
// ----------------------------------------------------

/**
 * Toggles the visibility of the mobile navigation menu.
 */
function toggleMenu() {
    mainNav.classList.toggle('active');
}

/**
 * Toggles the visibility of the Appointment Modal.
 */
function toggleAppointmentModal() {
    modal.style.display = modal.style.display === 'block' ? 'none' : 'block';
}

/**
 * Toggles the visibility of the WhatsApp Popup.
 */
function togglePopup() {
    whatsappPopup.style.display = whatsappPopup.style.display === 'block' ? 'none' : 'block';
}

// Close the modal when the user clicks anywhere outside of it
window.onclick = function(event) {
    if (event.target == modal) {
        toggleAppointmentModal();
    }
    // Also close the mobile menu if clicking outside of it
    if (event.target != mainNav && event.target.closest('.hamburger') === null) {
        mainNav.classList.remove('active');
    }
}

// ----------------------------------------------------
// Testimonial Slider Logic
// ----------------------------------------------------
let slideIndex = 1;
const slides = document.querySelectorAll('.testimonials .slide');
const prevButton = document.querySelector('.slider-buttons .prev');
const nextButton = document.querySelector('.slider-buttons .next');

/**
 * Changes the current testimonial slide.
 * @param {number} n - The number of slides to move (1 for next, -1 for previous).
 */
function plusSlides(n) {
    showSlides(slideIndex += n);
}

/**
 * Displays the specified slide.
 * @param {number} n - The index of the slide to show.
 */
function showSlides(n) {
    let i;
    
    if (slides.length === 0) return;

    // Wrap around logic
    if (n > slides.length) {
        slideIndex = 1;
    }
    if (n < 1) {
        slideIndex = slides.length;
    }

    // Hide all slides
    for (i = 0; i < slides.length; i++) {
        slides[i].classList.remove('active');
    }

    // Show the current slide
    slides[slideIndex - 1].classList.add('active');
}

// Event listeners and auto-slide for testimonials
if (slides.length > 0) {
    showSlides(slideIndex);
    prevButton.addEventListener('click', () => plusSlides(-1));
    nextButton.addEventListener('click', () => plusSlides(1));
    
    // Optional: Auto-slide every 5 seconds
    setInterval(() => plusSlides(1), 5000); 
}


// ----------------------------------------------------
// FAQ Accordion Logic
// ----------------------------------------------------
document.querySelectorAll('.faq-question').forEach(question => {
    question.addEventListener('click', () => {
        const answer = question.nextElementSibling;
        
        // Close all other open answers
        document.querySelectorAll('.faq-answer').forEach(item => {
            if (item !== answer && item.style.maxHeight) {
                item.style.maxHeight = null;
                item.previousElementSibling.classList.remove('active');
            }
        });

        // Toggle the clicked answer
        if (answer.style.maxHeight) {
            answer.style.maxHeight = null;
            question.classList.remove('active');
        } else {
            // Use scrollHeight to dynamically set the height for a smooth transition
            answer.style.maxHeight = answer.scrollHeight + "px";
            question.classList.add('active');
        }
    });
});

// ----------------------------------------------------
// Form Submission Logic
// ----------------------------------------------------

// Handle the appointment form inside the modal
const appointmentForm = document.querySelector('.appointment-form');
if (appointmentForm) {
    // Add the success message element dynamically
    const successMsg = document.createElement('div');
    successMsg.className = 'success-message';
    successMsg.textContent = 'Appointment confirmed! We will contact you shortly.';
    appointmentForm.parentNode.insertBefore(successMsg, appointmentForm.nextSibling);

    appointmentForm.addEventListener('submit', function(event) {
        event.preventDefault(); // Stop default browser submission

        // Simulate success
        appointmentForm.reset(); 
        appointmentForm.style.display = 'none'; 

        successMsg.style.display = 'block'; 
        
        // Hide modal and reset after 3 seconds
        setTimeout(() => {
            toggleAppointmentModal();
            appointmentForm.style.display = 'block';
            successMsg.style.display = 'none';
        }, 3000);
    });
}

// Handle the main contact form
const contactForm = document.querySelector('.contact form');
if (contactForm) {
    contactForm.addEventListener('submit', function(event) {
        event.preventDefault();
        
        // Basic confirmation - replace with real AJAX submission if needed
        alert('Thank you for your message! We will get back to you soon.');
        contactForm.reset();
    });
}