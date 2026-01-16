welcomeMessage();

function welcomeMessage() {
    let userResponse = prompt("What is your name?");

    if (userResponse === null || userResponse.trim() === "") {
        userResponse = "Guest";
    }

    document.getElementById("welcome-speech").innerText = `Welcome, ${userResponse}! to our AuroraTech Solutions website!`;
}

// function validateForm() { 
    
// }

document.getElementById("messageForm").addEventListener("submit", function(e) {
    e.preventDefault();

    // ambil nilai
    let nama = document.getElementById("nama").value;
    let jk = document.getElementById("jk").value;
    let tgl = document.getElementById("tgllahir").value;
    let pesan = document.getElementById("pesan").value;

    // tampilkan hasil
document.getElementById("outNama").textContent = nama;
document.getElementById("outJk").textContent = jk;
document.getElementById("outTgl").textContent = tgl;
document.getElementById("outPesan").textContent = pesan;

    // reset form
    document.getElementById("messageForm").reset();

});