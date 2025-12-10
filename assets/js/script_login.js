const correctUsername = "astronaut";
const correctPassword = "apollo11";

document.getElementById('loginBtn').addEventListener('click', () => {
  const username = document.getElementById('username').value.trim();
  const password = document.getElementById('password').value;

  if(username === correctUsername && password === correctPassword) {
    loginScreen.style.display = 'none';
    terminal.style.display = 'block';

    
    document.body.style.background = "#000";

    typeWishes();
  } else {
    alert('Niepoprawny login lub hasło!');
  }
});