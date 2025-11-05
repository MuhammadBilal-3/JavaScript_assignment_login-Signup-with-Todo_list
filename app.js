function showSignup() {
  document.getElementById('signup-form').classList.add('active');
  document.getElementById('login-form').classList.remove('active');
  document.getElementById('todo-section').classList.remove('active');
}

function showLogin() {
  document.getElementById('login-form').classList.add('active');
  document.getElementById('signup-form').classList.remove('active');
  document.getElementById('todo-section').classList.remove('active');
}


function signup() {
  const name = document.getElementById('signupName').value.trim();
  const email = document.getElementById('signupEmail').value.trim();
  const pass = document.getElementById('signupPassword').value;
  const confirm = document.getElementById('signupConfirm').value;
  const alertBox = document.getElementById('signupAlert');

  alertBox.classList.remove('success');
  alertBox.textContent = '';

  if (!name || !email || !pass || !confirm) {
    alertBox.textContent = "All fields are required!";
    return;
  }

  if (!email.includes('@') || !email.includes('.')) {
    alertBox.textContent = "Enter a valid email!";
    return;
  }

  if (pass.length < 8) {
    alertBox.textContent = "Password must be at least 8 characters!";
    return;
  }

  if (pass !== confirm) {
    alertBox.textContent = "Passwords do not match!";
    return;
  }

  localStorage.setItem('user', JSON.stringify({ name, email, pass }));
  alertBox.textContent = "Signup successful! Please login.";
  alertBox.classList.add('success');
  setTimeout(showLogin, 1500);
}


function login() {
  const email = document.getElementById('loginEmail').value.trim();
  const pass = document.getElementById('loginPassword').value;
  const alertBox = document.getElementById('loginAlert');

  alertBox.classList.remove('success');
  alertBox.textContent = '';

  if (!email || !pass) {
    alertBox.textContent = "Please fill all fields!";
    return;
  }

  const user = JSON.parse(localStorage.getItem('user'));
  if (!user) {
    alertBox.textContent = "No user found! Please sign up first.";
    return;
  }

  if (email === user.email && pass === user.pass) {
    alertBox.textContent = "Login successful!";
    alertBox.classList.add('success');
    setTimeout(showTodo, 1000);
  } else {
    alertBox.textContent = "Incorrect email or password!";
  }
}


function showTodo() {
  document.getElementById('login-form').classList.remove('active');
  document.getElementById('signup-form').classList.remove('active');
  document.getElementById('todo-section').classList.add('active');
  loadTasks();
}


function addTask() {
  const input = document.getElementById('todoInput');
  const task = input.value.trim();
  if (!task) return;

  let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
  tasks.push(task);
  localStorage.setItem('tasks', JSON.stringify(tasks));
  input.value = '';
  loadTasks();
}


function loadTasks() {
  const list = document.getElementById('todoList');
  list.innerHTML = '';
  let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

  tasks.forEach((t, i) => {
    let li = document.createElement('li');
    li.innerHTML = `
      <span>${t}</span>
      <div class="btn-group">
        <button class="edit-btn" onclick="edit(this)">Edit</button>
        <button class="delete-btn" onclick="deleteTask(${i})">Delete</button>
      </div>
    `;
    list.appendChild(li);
  });
}


function removeTask(btn) {
  btn.parentElement.parentElement.remove();
}


function deleteTask(index) {
  let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
  tasks.splice(index, 1);
  localStorage.setItem('tasks', JSON.stringify(tasks));
  loadTasks();
}


function logout() {
  showLogin();
}