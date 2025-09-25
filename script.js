// Admin Password (change this)
const ADMIN_PASSWORD = "Sachin@2007";

// Show/hide password toggle
const togglePassword = document.getElementById("togglePassword");
togglePassword.addEventListener("click", () => {
  const pwdInput = document.getElementById("adminPassword");
  if (pwdInput.type === "password") {
    pwdInput.type = "text";
    togglePassword.textContent = "🙈";
  } else {
    pwdInput.type = "password";
    togglePassword.textContent = "👁️";
  }
});

// Track users in localStorage
if (!localStorage.getItem("userCount")) {
  localStorage.setItem("userCount", 0);
}

// Increment user count for new visitor
function incrementUserCount() {
  let count = parseInt(localStorage.getItem("userCount"));
  count++;
  localStorage.setItem("userCount", count);
}

// Check admin login
function checkLogin() {
  const pwd = document.getElementById("adminPassword").value;
  if (pwd === ADMIN_PASSWORD) {
    document.getElementById("loginContainer").style.display = "none";
    document.getElementById("assistantContainer").style.display = "block";

    // Show user count
    const count = localStorage.getItem("userCount");
    document.getElementById("userCount").innerText = `Total users visited: ${count}`;
  } else {
    document.getElementById("loginMessage").innerText = "❌ Incorrect password!";
  }
}

// Increment users on every new load
incrementUserCount();

// Speak + Show Text
function speak(text) {
  document.getElementById("response").innerText = text; // show on screen

  if ('speechSynthesis' in window) {
    let msg = new window.SpeechSynthesisUtterance(text);
    msg.lang = "en-US";
    window.speechSynthesis.speak(msg);
  } else {
    console.log("❌ Speech not supported, showing text only.");
  }
}

// Speech Recognition
const recognition = new (window.SpeechRecognition || window.webkitSpeechRecognition)();
recognition.lang = "en-US";

// Track running state
recognition.onstart = () => recognition.running = true;
recognition.onend = () => recognition.running = false;

recognition.onresult = function(event) {
  let transcript = event.results[0][0].transcript.toLowerCase();
  console.log("You said: ", transcript);
  document.getElementById("response").innerText = "You said: " + transcript;
  handleCommand(transcript);
};

function startRecognition() {
  if (recognition.running) recognition.stop();
  recognition.start();
}

// Command Handler
function handleCommand(transcript) {
  // Casual conversation
  if (transcript.includes("hello") || transcript.includes("hi")) {
    speak("Hello! How can I help you today?");
    
  } else if (transcript.includes("how are you")) {
    speak("I’m fine, thank you! How about you?");
    
  } else if (transcript.includes("bye") || transcript.includes("goodbye")) {
    speak("Goodbye! Have a nice day!");
    
  }
  
  if (transcript.includes("open youtube")) {
    speak("Opening YouTube...");
    window.open("https://youtube.com", "_blank");

  } else if (transcript.includes("open whatsapp")) {
    speak("Opening WhatsApp...");
    window.open("https://wa.me/", "_blank");
    
  } else if (transcript.includes("open google")) {
    speak("Opening Google...");
    window.open("https://google.com", "_blank");

  } else if (transcript.includes("open facebook")) {
    speak("Opening Facebook...");
    window.open("https://facebook.com", "_blank");

  } else if (transcript.includes("open instagram")) {
    speak("Opening Instagram...");
    window.open("https://instagram.com", "_blank");

  } else if (transcript.includes("open twitter")) {
    speak("Opening Twitter...");
    window.open("https://twitter.com", "_blank");

  } else if (transcript.includes("open linkedin")) {
    speak("Opening LinkedIn...");
    window.open("https://linkedin.com", "_blank");

  } else if (transcript.includes("open calculator")) {
    speak("Opening Calculator...");
    window.open("https://www.google.com/search?q=calculator", "_blank");

  } else if (transcript.includes("open dialer")) {
    speak("Opening Dialer...");
    window.open("tel:", "_self");
  }
    
    // Location queries
  else if (transcript.includes("i want to go") || transcript.includes("take me to")) {
    let place = transcript.replace("i want to go", "").replace("take me to", "").trim();
    if (place) {
      speak(`Showing location of ${place} on Google Maps`);
      window.open(`https://www.google.com/maps/search/${encodeURIComponent(place)}`, "_blank");
    } else {
      speak("Please tell me the place you want to go.");
    }
    
    // Play songs
   }else if (transcript.includes("play")) {
    let song = transcript.replace("play", "").trim();
    if (song) {
      speak(`Playing ${song} on YouTube`);
      window.open(`https://www.youtube.com/results?search_query=${encodeURIComponent(song)}`, "_blank");
    } else {
      speak("Please tell me the song name.");
    }

  } else {
    speak("❌ Sorry, I don't understand that command.");
  }
}