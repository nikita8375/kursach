let user = []

function showReg() {
    
    document.getElementById('loginForm').classList.add('hidden')
    document.getElementById('regForm').classList.remove('hidden')
}

function showLogin() {
    
    document.getElementById('regForm').classList.add('hidden')
    document.getElementById('loginForm').classList.remove('hidden')
}

function register() {
    const name = document.getElementById('regName').value
    const email = document.getElementById('regEmail').value
    const password = document.getElementById('regPass').value
}