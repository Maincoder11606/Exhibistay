// Clean JavaScript - No countdown timer
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM loaded - initializing functionality');

    // ===== MOBILE MENU TOGGLE =====
    const mobileMenu = document.querySelector('.mobile-menu');
    const navMenu = document.querySelector('nav ul');
    
    if (mobileMenu && navMenu) {
        mobileMenu.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            console.log('Mobile menu clicked');
            navMenu.classList.toggle('show');
        });

        // Close menu when clicking outside
        document.addEventListener('click', function(e) {
            if (!e.target.closest('nav') && !e.target.closest('.mobile-menu')) {
                navMenu.classList.remove('show');
            }
        });

        // Close menu when clicking on links (mobile)
        if (window.innerWidth <= 768) {
            const navLinks = document.querySelectorAll('nav ul li a');
            navLinks.forEach(link => {
                link.addEventListener('click', function() {
                    navMenu.classList.remove('show');
                });
            });
        }
    }

    // ===== SERVICE SELECTION FUNCTIONALITY =====
    const serviceOptions = document.querySelectorAll('.service-option');
    const bookingForms = document.querySelectorAll('.booking-form');
    
    if (serviceOptions.length > 0 && bookingForms.length > 0) {
        console.log('Initializing service selection');
        
        serviceOptions.forEach(option => {
            option.addEventListener('click', function() {
                const service = this.getAttribute('data-service');
                
                // Remove active class from all options
                serviceOptions.forEach(opt => opt.classList.remove('active'));
                // Add active class to clicked option
                this.classList.add('active');
                
                // Hide all forms
                bookingForms.forEach(form => form.classList.remove('active'));
                // Show selected form
                const targetForm = document.getElementById(service + 'Form');
                if (targetForm) {
                    targetForm.classList.add('active');
                }
            });
        });

        // ===== FORM SUBMISSION WITH FORMSUBMIT.CO =====
        const forms = document.querySelectorAll('form');
        forms.forEach(form => {
            form.addEventListener('submit', function(e) {
                // Basic validation - check required fields
                const requiredFields = form.querySelectorAll('[required]');
                let isValid = true;
                
                requiredFields.forEach(field => {
                    if (!field.value.trim()) {
                        isValid = false;
                        field.style.borderColor = 'red';
                    } else {
                        field.style.borderColor = '#ddd';
                    }
                });
                
                if (!isValid) {
                    e.preventDefault();
                    alert('Please fill in all required fields marked with *.');
                    return;
                }
                
                // Add loading state for better UX
                const submitBtn = form.querySelector('button[type="submit"]');
                if (submitBtn) {
                    const originalText = submitBtn.innerHTML;
                    const originalDisabled = submitBtn.disabled;
                    
                    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';
                    submitBtn.disabled = true;
                    form.classList.add('form-submit-processing');
                    
                    // Re-enable after 8 seconds (in case submission fails)
                    setTimeout(() => {
                        submitBtn.innerHTML = originalText;
                        submitBtn.disabled = originalDisabled;
                        form.classList.remove('form-submit-processing');
                    }, 8000);
                }
                
                // If form has FormSubmit.co action, let it submit naturally
                // Otherwise, prevent default and show success message
                const formAction = form.getAttribute('action');
                if (!formAction || !formAction.includes('formsubmit.co')) {
                    e.preventDefault();
                    
                    const serviceName = form.querySelector('h3')?.textContent || 'Service';
                    alert(`Thank you for your ${serviceName} request! We will contact you within 24 hours with the best options.`);
                    form.reset();
                    
                    // Reset to hotel form for booking forms
                    if (form.classList.contains('booking-form')) {
                        serviceOptions.forEach(opt => opt.classList.remove('active'));
                        bookingForms.forEach(f => f.classList.remove('active'));
                        const hotelOption = document.querySelector('.service-option[data-service="hotel"]');
                        const hotelForm = document.getElementById('hotelForm');
                        
                        if (hotelOption && hotelForm) {
                            hotelOption.classList.add('active');
                            hotelForm.classList.add('active');
                        }
                    }
                }
                // If form has FormSubmit.co, it will submit naturally
            });
        });
    }

    // ===== LEGACY FORM VALIDATION (Fallback) =====
    // Handle forms that might not have FormSubmit.co setup
    const legacyBookingForm = document.getElementById('bookingForm');
    if (legacyBookingForm && !legacyBookingForm.classList.contains('booking-form')) {
        legacyBookingForm.addEventListener('submit', function(e) {
            // Check if this form has FormSubmit.co action
            const formAction = this.getAttribute('action');
            if (!formAction || !formAction.includes('formsubmit.co')) {
                e.preventDefault();
                const name = document.getElementById('name')?.value;
                const email = document.getElementById('email')?.value;
                const phone = document.getElementById('phone')?.value;
                const departure = document.getElementById('departure')?.value;
                const destination = document.getElementById('destination')?.value;
                
                if (name && email && phone && departure && destination) {
                    alert('Thank you for your booking request! We will contact you shortly to confirm your travel plans.');
                    this.reset();
                } else {
                    alert('Please fill in all required fields marked with *.');
                }
            }
        });
    }

    // Contact form fallback
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            // Check if this form has FormSubmit.co action
            const formAction = this.getAttribute('action');
            if (!formAction || !formAction.includes('formsubmit.co')) {
                e.preventDefault();
                const name = document.getElementById('contactName')?.value;
                const email = document.getElementById('contactEmail')?.value;
                const message = document.getElementById('message')?.value;
                
                if (name && email && message) {
                    alert('Thank you for your message! We will get back to you soon.');
                    this.reset();
                } else {
                    alert('Please fill in all required fields marked with *.');
                }
            }
        });
    }

    // ===== DATE INPUT SETUP =====
    const today = new Date().toISOString().split('T')[0];
    const dateInputs = document.querySelectorAll('input[type="date"]');
    dateInputs.forEach(input => {
        input.setAttribute('min', today);
    });
    console.log('Date inputs initialized with min date:', today);

    console.log('All functionality initialized successfully');
});