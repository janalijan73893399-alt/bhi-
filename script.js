let userName = '';

// Page Badalne Ka Function
function nextStep(step) {
    // Sab steps hide karo
    document.querySelectorAll('.step').forEach(s => s.classList.remove('active'));
    
    if(step === 1) {
        document.getElementById('step1').classList.add('active');
        document.getElementById('nameInput').value = '';
    }
    else if(step === 2) {
        userName = document.getElementById('nameInput').value.trim();
        if(userName === '') {
            alert('Please enter your name first!');
            document.getElementById('step1').classList.add('active');
            return;
        }
        document.getElementById('welcomeName').innerText = `Hello ${userName}!`;
        document.getElementById('step2').classList.add('active');
    }
    else if(step === 3) {
        document.getElementById('finalName').innerText = `Dear ${userName}`;
        document.getElementById('giftMessage').innerText = `${userName}, Long Life & Happiness!`;
        document.getElementById('step3').classList.add('active');
    }
    window.scrollTo(0,0);
}

// Gift Box Click
function openGift() {
    alert('Surprise! Teddy is waiting for you 💝');
}

// Teddy Ki Awaz
function speakMessage() {
    const msg = new SpeechSynthesisUtterance(`${userName}, long life and happiness! Teddy loves you!`);
    msg.lang = 'en-US';
    speechSynthesis.speak(msg);
}

// Enter Key Se Bhi Chal Jaye
document.addEventListener('DOMContentLoaded', function() {
    document.getElementById('nameInput').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') { 
            nextStep(2); 
        }
    });
});