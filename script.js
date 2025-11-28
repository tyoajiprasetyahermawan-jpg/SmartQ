// Show Role Page
function goToRolePage() {
    document.getElementById("loginPage").classList.remove("active");
    document.getElementById("rolePage").classList.add("active");
}

// Login button
document.getElementById("loginBtn").addEventListener("click", goToRolePage);

// Social buttons
document.getElementById("googleBtn").addEventListener("click", goToRolePage);
document.getElementById("facebookBtn").addEventListener("click", goToRolePage);

// Role selections
document.getElementById("usahaBtn").addEventListener("click", () => {
    alert("Pelaku Usaha dipilih!");
});

document.getElementById("pelangganBtn").addEventListener("click", () => {
    alert("Pelanggan dipilih!");
});
