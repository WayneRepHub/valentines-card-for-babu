$(document).ready(function() {
  // Envelope open/close functionality
  $('#open').on('click', function() {
    $('#envelope').removeClass('close').addClass('open');
    resetNoButton();
    resetToOriginalMessage();
    resetLetterPosition();
  });

  $('#reset').on('click', function() {
    $('#envelope').removeClass('open').addClass('close');
    resetNoButton();
    resetToOriginalMessage();
    resetLetterPosition();
  });

  // Yes button click handler
  $('.yes-btn').on('click', function(e) {
    e.stopPropagation();
    
    // Hide all letter content except the response container
    $('.words').hide();
    
    // Show thank you message (without pulsating)
    $('.response-buttons').hide();
    $('.response-container').append('<div class="thank-you-message">Thank you :3</div>');
    $('.thank-you-message').fadeIn();
    
    // Move letter back to original position (translateY(0))
    moveLetterToOriginalPosition();
    
    // Trigger hearts animation when Yes is clicked
    triggerHeartsAnimation();
  });

  // No button click handler
  $('.no-btn').on('click', function(e) {
    e.stopPropagation();
    moveNoButton();
  });

  // Function to move letter back to original position
  function moveLetterToOriginalPosition() {
    $('.letter').css({
      'transform': 'translateY(0px)',
      'transition': 'transform 0.6s ease-in-out'
    });
  }

  // Function to reset letter position to normal open position
  function resetLetterPosition() {
    if ($('#envelope').hasClass('open')) {
      $('.letter').css({
        'transform': 'translateY(-250px)',
        'transition': 'all 0.6s ease-in-out'
      });
    } else {
      $('.letter').css({
        'transform': 'translateY(0px)',
        'transition': 'all 0.6s ease-in-out'
      });
    }
  }

  // Function to trigger hearts animation when Yes is clicked
  function triggerHeartsAnimation() {
    // Remove existing celebration hearts first
    $('.celebration-heart').remove();
    
    // Create multiple hearts with different animations that actually float up
    for(let i = 0; i < 20; i++) {
      createFloatingHeart(i);
    }
  }

  // Function to create floating hearts that actually go up
  function createFloatingHeart(index) {
    const heart = $('<div class="celebration-heart"></div>');
    
    // Add directly to body for proper positioning
    $('body').append(heart);
    
    // Get viewport dimensions
    const viewportHeight = $(window).height();
    const viewportWidth = $(window).width();
    
    // Random starting position around the envelope
    const envelope = $('#envelope');
    const envelopeOffset = envelope.offset();
    const envelopeWidth = envelope.width();
    
    // Start near the envelope
    const startLeft = (envelopeOffset.left + (Math.random() * envelopeWidth)) + 'px';
    const startTop = (envelopeOffset.top + envelope.height() - 50) + 'px';
    
    // Random properties
    const randomScale = 0.3 + Math.random() * 0.7;
    const randomDuration = 3 + Math.random() * 4;
    const randomDelay = Math.random() * 0.5;
    
    // Set initial styles
    heart.css({
      position: 'fixed',
      left: startLeft,
      top: startTop,
      width: '30px',
      height: '30px',
      opacity: 0,
      zIndex: 9999,
      pointerEvents: 'none'
    });
    
    // Create heart shape
    const heartShape = $('<div class="heart-shape"></div>');
    heart.append(heartShape);
    
    // Random heart color
    const colors = ['#e60073', '#ff1493', '#ff69b4', '#ff0066', '#ff3366', '#ff007f'];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    
    // Set heart shape styles
    heartShape.css({
      position: 'absolute',
      width: '100%',
      height: '100%',
      backgroundColor: randomColor,
      transform: 'rotate(-45deg)'
    });
    
    // Create pseudo-elements for heart shape
    const before = $('<div class="heart-before"></div>');
    const after = $('<div class="heart-after"></div>');
    
    heartShape.append(before, after);
    
    before.css({
      position: 'absolute',
      content: '""',
      width: '100%',
      height: '100%',
      backgroundColor: randomColor,
      borderRadius: '50%',
      top: '-50%',
      left: '0'
    });
    
    after.css({
      position: 'absolute',
      content: '""',
      width: '100%',
      height: '100%',
      backgroundColor: randomColor,
      borderRadius: '50%',
      top: '0',
      left: '50%'
    });
    
    // Animate after delay
    setTimeout(function() {
      // Random end position (go up and possibly sideways)
      const endTop = -100 - Math.random() * 300; // Go above viewport
      const horizontalMove = (Math.random() * 200) - 100; // Move -100px to +100px sideways
      
      heart.animate({
        top: endTop + 'px',
        left: '+=' + horizontalMove + 'px',
        opacity: 1
      }, {
        duration: randomDuration * 1000,
        easing: 'ease-out'
      });
      
      // Fade out at the end
      setTimeout(function() {
        heart.animate({
          opacity: 0
        }, 1000, function() {
          heart.remove();
        });
      }, (randomDuration - 1) * 1000);
      
    }, randomDelay * 1000);
  }

// Function to move No button with minimal movement
function moveNoButton() {
  const $noBtn = $('.no-btn');
  const $responseButtons = $('.response-buttons');
  
  // Get current position
  const currentPosition = $noBtn.position();
  
  // Add moving class
  $noBtn.addClass('moving');
  
  // MOVEMENT RULES:
  // Left: 0 or negative only (0 to -0.3px)
  // Up: 20-40 pixels (always up)
  
  // Generate left movement: 0 or slightly negative
  const moveLeft = Math.random() > 0 ? -(Math.random() * 0) : 0; // 60% chance 0, 40% chance -0.3 to 0
  
  // Generate up movement: 20 to 40 pixels up
  const moveUp = -(20 + Math.floor(Math.random() * 21)); // -20 to -40 pixels
  
  // Calculate new position
  let newTop = currentPosition.top + moveUp;
  
  // Apply the movement
  $noBtn.css({
    position: 'relative',
    top: newTop + 'px',
    transition: 'all 0.12s ease-out'
  });
  
  // ALWAYS change text to one of the options
  const textOptions = ['NO', 'Nope', 'Try Again', 'Nah', 'Choose Again', 'Say Yes'];
  const currentText = $noBtn.text();
  
  // Get a new text that's different from current
  let newText;
  do {
    newText = textOptions[Math.floor(Math.random() * textOptions.length)];
  } while (newText === currentText && textOptions.length > 1);
  
  $noBtn.text(newText);
  
  // Optional: Different color for "Say Yes"
  if (newText === 'Say Yes') {
    $noBtn.css('background-color', '#ff6b6b');
  }
}

// Function to reset No button to original position
function resetNoButton() {
  const $noBtn = $('.no-btn');
  $noBtn.removeClass('moving');
  $noBtn.css({
    position: 'relative',
    left: '0',
    top: '0',
    transition: 'all 0.2s ease'
  });
  $noBtn.text('No'); // Reset to "No"
  $noBtn.css('background-color', '#ff4444');
}

  // Function to reset to original message
  function resetToOriginalMessage() {
    $('.words').show();
    $('.response-buttons').show();
    $('.thank-you-message').remove();
    $('.celebration-heart').remove();
  }

  // Prevent letter clicks from closing envelope
  $('.letter').on('click', function(e) {
    e.stopPropagation();
  });
});