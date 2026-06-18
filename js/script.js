// Data untuk Animasi Ketik
const nameToType = "Nama Lengkap Anda"; // Ganti dengan NAMA LENGKAP Anda
const roles = [
    "Web Developer.",
    "UI/UX Designer.",
    "Fullstack Engineer.",
    "Creative Freelancer."
];

// Elemen DOM
const typedNameElement = document.querySelector('.typed-name');
const typedRoleElement = document.querySelector('.typed-role');

// State untuk animasi role
let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;

// Fungsi untuk mengetik Nama
function typeName() {
    if (!typedNameElement) return; // Pastikan elemen ada

    if (typedNameElement.textContent.length < nameToType.length) {
        typedNameElement.textContent += nameToType.charAt(typedNameElement.textContent.length);
        setTimeout(typeName, 80); // Kecepatan mengetik nama
    } else {
        setTimeout(typeRole, 1000); // Setelah nama, mulai animasi role
    }
}

// Fungsi untuk mengetik dan menghapus Role
function typeRole() {
    if (!typedRoleElement) return; // Pastikan elemen