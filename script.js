const localStorageButton = document.getElementById('localStorageButton');
const accountLoginButton = document.getElementById('accountLoginButton');
let localStorageTasks = {};
localStorageButton.addEventListener('click', function() {
    console.log("Set preference to localStorage")
    localStorage.setItem("preference", "localStorage");
    window.location.href="app.html"
});

accountLoginButton.addEventListener('click', function() {
    console.log("Set preference to accountLogin")
    localStorage.setItem("preference", "accountLogin");
    window.location.href="app.html"
});