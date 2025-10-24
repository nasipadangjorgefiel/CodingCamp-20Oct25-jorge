// Menampilkan prompt untuk nama di Home
window.onload = function () {
  const name = prompt("Masukkan nama Anda:");
  const welcomeText = document.getElementById("welcome-text");
  if (name) {
    welcomeText.textContent = `Hi ${name}, Welcome To Website`;
  }
  updateTime();
};

// Update waktu saat ini
function updateTime() {
  const now = new Date();
  document.getElementById("currentTime").textContent = now.toString();
}

// Validasi dan tampilkan hasil form
document.getElementById("messageForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const message = document.getElementById("messageText").value.trim();

  // Validasi sederhana
  if (!name || !email || !phone || !message) {
    alert("Semua field harus diisi!");
    return;
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    alert("Format email tidak valid!");
    return;
  }

  if (isNaN(phone)) {
    alert("Nomor HP hanya boleh angka!");
    return;
  }

  // Tampilkan hasil ke box kanan
  document.getElementById("resultName").textContent = name;
  document.getElementById("resultEmail").textContent = email;
  document.getElementById("resultPhone").textContent = phone;
  document.getElementById("resultMessage").textContent = message;
  updateTime();
});
