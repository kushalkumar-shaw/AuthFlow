$(document).ready(function() {
    // Cache DOM elements
    const $formSlider = $('.form-slider');
    const $toggleSlider = $('#toggle-slider');
    const $btnLogin = $('#btn-login');
    const $btnSignup = $('#btn-signup');

    // Handle Login Button Click
    $btnLogin.on('click', function(e) {
        e.preventDefault();
        
        // Update active class on buttons
        $btnLogin.addClass('active');
        $btnSignup.removeClass('active');
        
        // Slide the toggle button background using animate()
        $toggleSlider.animate({ left: '0%' }, 300);
        
        // Slide the forms to show Login using animate()
        // marginLeft 0% shows the first half (Login Form)
        $formSlider.animate({ marginLeft: '0%' }, 400);
    });

    // Handle Sign Up Button Click
    $btnSignup.on('click', function(e) {
        e.preventDefault();
        
        // Update active class on buttons
        $btnSignup.addClass('active');
        $btnLogin.removeClass('active');
        
        // Slide the toggle button background to the right
        $toggleSlider.animate({ left: '50%' }, 300);
        
        // Slide the forms to show Signup using animate()
        // marginLeft -100% shows the second half (Registration Form)
        $formSlider.animate({ marginLeft: '-100%' }, 400);
    });
    
    // Optional: form submission animation for demo purposes
    $('.form').on('submit', function(e) {
        e.preventDefault();
        const action = $(this).attr('id') === 'login-form' ? 'Logged in' : 'Registered';
        
        // Add a simple button animation to show success
        const $btn = $(this).find('.submit-btn');
        const originalText = $btn.text();
        
        $btn.text('Success!');
        $btn.css({
            'background': 'linear-gradient(135deg, #10b981, #059669)',
            'box-shadow': '0 8px 25px rgba(16, 185, 129, 0.5)'
        });
        
        // Reset after 2 seconds
        setTimeout(() => {
            $btn.text(originalText);
            $btn.css({
                'background': '',
                'box-shadow': ''
            });
            // Reset forms
            e.target.reset();
        }, 2000);
    });
});
