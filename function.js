        // To-Do List Functionality
        let tasks = [];
        let nextId = 1;
        let currentEditId = null;

        function addTask() {
            const input = document.getElementById('taskInput');
            const taskText = input.value.trim();
            
            if (taskText) {
                const task = {
                    id: nextId++,
                    text: taskText,
                    completed: false
                };
                tasks.push(task);
                renderTasks();
                input.value = '';
                input.focus();
            }
        }

        function deleteTask(id) {
            tasks = tasks.filter(task => task.id !== id);
            renderTasks();
        }

        function openEditModal(id) {
            const task = tasks.find(task => task.id === id);
            if (!task) return;
            
            currentEditId = id;
            document.getElementById('editTaskInput').value = task.text;
            document.getElementById('editModal').classList.remove('hidden');
        }

        function closeEditModal() {
            document.getElementById('editModal').classList.add('hidden');
            currentEditId = null;
        }

        function saveEditedTask() {
            const newText = document.getElementById('editTaskInput').value.trim();
            if (newText !== '' && currentEditId !== null) {
                const task = tasks.find(task => task.id === currentEditId);
                if (task) {
                    task.text = newText;
                    renderTasks();
                    showNotification('Task updated successfully!');
                }
            }
            closeEditModal();
        }

        function toggleComplete(id) {
            const task = tasks.find(task => task.id === id);
            if (task) {
                task.completed = !task.completed;
                renderTasks();
            }
        }

        function renderTasks() {
            const taskList = document.getElementById('taskList');
            if (tasks.length === 0) {
                taskList.innerHTML = '<p class="text-gray-500 text-center py-4">No tasks yet. Add one above!</p>';
                return;
            }

            taskList.innerHTML = tasks.map(task => `
                <div class="flex items-center justify-between bg-gray-50 p-3 rounded-lg border ${task.completed ? 'bg-green-50 border-green-200' : 'border-gray-200'}">
                    <div class="flex items-center">
                        <input type="checkbox" ${task.completed ? 'checked' : ''} 
                               onclick="toggleComplete(${task.id})" 
                               class="h-5 w-5 text-indigo-600 rounded focus:ring-indigo-500">
                        <span class="ml-3 ${task.completed ? 'line-through text-gray-500' : 'text-gray-800'}">
                            ${task.text.replace(/</g, '&lt;').replace(/>/g, '&gt;')}
                        </span>
                    </div>
                    <div class="flex space-x-2">
                        <button onclick="openEditModal(${task.id})" 
                                class="text-blue-600 hover:text-blue-800 p-1">
                            <i class="fas fa-edit"></i>
                        </button>
                        <button onclick="deleteTask(${task.id})" 
                                class="text-red-600 hover:text-red-800 p-1">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </div>
            `).join('');
        }

        function showNotification(message) {
            const notification = document.getElementById('notification');
            notification.textContent = message;
            notification.classList.remove('translate-y-full');
            notification.classList.add('translate-y-0');
            
            setTimeout(() => {
                notification.classList.remove('translate-y-0');
                notification.classList.add('translate-y-full');
            }, 3000);
        }

        // Calculator Functionality
        let display = document.getElementById('display');
        let currentInput = '0';
        let operator = null;
        let previousInput = null;
        let shouldResetDisplay = false;

        function appendToDisplay(value) {
            if (currentInput === '0' || shouldResetDisplay) {
                currentInput = '';
                shouldResetDisplay = false;
            }
            
            if (value === '.' && currentInput.includes('.')) {
                return;
            }
            
            currentInput += value;
            updateDisplay();
        }

        function clearDisplay() {
            currentInput = '0';
            operator = null;
            previousInput = null;
            shouldResetDisplay = false;
            updateDisplay();
        }

        function calculate() {
            if (operator === null || shouldResetDisplay) return;
            
            let result;
            const prev = parseFloat(previousInput);
            const current = parseFloat(currentInput);
            
            if (isNaN(prev) || isNaN(current)) return;
            
            switch (operator) {
                case '+':
                    result = prev + current;
                    break;
                case '-':
                    result = prev - current;
                    break;
                case '*':
                    result = prev * current;
                    break;
                case '/':
                    if (current === 0) {
                        currentInput = 'Error';
                        updateDisplay();
                        return;
                    }
                    result = prev / current;
                    break;
                default:
                    return;
            }
            
            // Handle floating point precision
            result = Math.round(result * 100000000) / 100000000;
            
            currentInput = result.toString();
            operator = null;
            previousInput = null;
            shouldResetDisplay = true;
            updateDisplay();
        }

        function updateDisplay() {
            display.value = currentInput;
        }

        // Handle operators
        document.querySelectorAll('button').forEach(button => {
            button.addEventListener('click', () => {
                const value = button.textContent;
                if (['+', '−', '×', '÷'].includes(value)) {
                    const opMap = {'+': '+', '−': '-', '×': '*', '÷': '/'};
                    const op = opMap[value];
                    
                    if (operator !== null && !shouldResetDisplay) {
                        calculate();
                    }
                    
                    operator = op;
                    previousInput = currentInput;
                    shouldResetDisplay = true;
                }
            });
        });

        // Digital Clock Functionality
        function updateClock() {
            const timezone = document.getElementById('timezoneSelect').value;
            let now;
            
            if (timezone === 'local') {
                now = new Date();
            } else {
                try {
                    now = new Date(new Date().toLocaleString('en-US', { timeZone: timezone }));
                } catch (e) {
                    now = new Date();
                }
            }
            
            const hours = now.getHours().toString().padStart(2, '0');
            const minutes = now.getMinutes().toString().padStart(2, '0');
            const seconds = now.getSeconds().toString().padStart(2, '0');
            
            const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
            const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
            
            document.getElementById('clock').textContent = `${hours}:${minutes}:${seconds}`;
            document.getElementById('date').textContent = `${months[now.getMonth()]} ${now.getDate()}, ${now.getFullYear()}`;
            document.getElementById('day').textContent = days[now.getDay()];
        }

        // Initialize
        document.addEventListener('DOMContentLoaded', () => {
            display = document.getElementById('display');
            renderTasks();
            updateClock();
            setInterval(updateClock, 1000);
            
            // Allow Enter key to add tasks
            document.getElementById('taskInput').addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    addTask();
                }
            });
            
            // Allow Enter key in edit modal
            document.getElementById('editTaskInput').addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    saveEditedTask();
                }
            });
        });

        // Keyboard support for calculator
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                if (!document.getElementById('editModal').classList.contains('hidden')) {
                    closeEditModal();
                } else {
                    clearDisplay();
                }
            } else if (/[0-9]/.test(e.key)) {
                appendToDisplay(e.key);
            } else if (e.key === '.') {
                appendToDisplay('.');
            } else if (e.key === '+') {
                operator = '+';
                previousInput = currentInput;
                shouldResetDisplay = true;
            } else if (e.key === '-') {
                operator = '-';
                previousInput = currentInput;
                shouldResetDisplay = true;
            } else if (e.key === '*') {
                operator = '*';
                previousInput = currentInput;
                shouldResetDisplay = true;
            } else if (e.key === '/') {
                operator = '/';
                previousInput = currentInput;
                shouldResetDisplay = true;
            } else if (e.key === 'Enter' || e.key === '=') {
                calculate();
            } else if (e.key === 'c' || e.key === 'C') {
                clearDisplay();
            }
        });

        // Close modal when clicking outside
        document.getElementById('editModal').addEventListener('click', (e) => {
            if (e.target.id === 'editModal') {
                closeEditModal();
            }
        });