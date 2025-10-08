window.onload = function() {
 const saved = localStorage.getItem('tasks');
 if (saved) {
 document.getElementById('taskList').innerHTML = saved;
 }
};

function addTask() {
 const input = document.getElementById('taskInput');
 const text = input.value.trim();
 if (!text) return;

 const li = document.createElement('li');
 li.innerHTML = `${text} <button onclick="removeTask(this)">❌</button>`;
 document.getElementById('taskList').appendChild(li);
 input.value = '';
 saveTasks();
}

function removeTask(btn) {
 btn.parentElement.remove();
 saveTasks();
}

function saveTasks() {
 const tasks = document.getElementById('taskList').innerHTML;
 localStorage.setItem('tasks', tasks);
}

if ('serviceWorker' in navigator) {
 navigator.serviceWorker.register('sw.js')
 .then(() => console.log('Service Worker Registered'))
 .catch(err => console.error('SW Error', err));
}