// Wait for page to load
document.addEventListener('DOMContentLoaded', function () {

    // 1. UPDATE CURRENT TIME
    function updateTime() {
        const now = new Date();
        const timeString = now.toLocaleTimeString('en-US', {
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit'
        });
        const dateString = now.toLocaleDateString('en-US', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });

        document.getElementById('current-time').textContent = timeString;
        document.getElementById('current-date').textContent = dateString;
    }

    // Update time every second
    updateTime();
    setInterval(updateTime, 1000);

    // 2. TASK MANAGEMENT
    const taskInput = document.getElementById('new-task');
    const addTaskBtn = document.getElementById('add-task');
    const taskList = document.getElementById('task-list');

    function addTask() {
        const taskText = taskInput.value.trim();
        if (taskText === '') return;

        const taskId = 'task' + Date.now();
        const taskItem = document.createElement('li');
        taskItem.className = 'task-item';
        taskItem.innerHTML = `
            <input type="checkbox" id="${taskId}">
            <label for="${taskId}">${taskText}</label>
            <span class="task-time">${new Date().getHours()}:${new Date().getMinutes().toString().padStart(2, '0')}</span>
        `;

        taskList.appendChild(taskItem);
        taskInput.value = '';
        updateTaskStats();

        // Add event listener to new checkbox
        const checkbox = taskItem.querySelector('input[type="checkbox"]');
        checkbox.addEventListener('change', updateTaskStats);
    }

    addTaskBtn.addEventListener('click', addTask);
    taskInput.addEventListener('keypress', function (e) {
        if (e.key === 'Enter') addTask();
    });

    // 3. UPDATE TASK STATISTICS
    function updateTaskStats() {
        const checkboxes = document.querySelectorAll('.task-item input[type="checkbox"]');
        const completed = Array.from(checkboxes).filter(cb => cb.checked).length;
        const total = checkboxes.length;

        document.getElementById('completed-tasks').textContent =
            `${completed}/${total} tasks completed`;

        // Update Quick Stats
        document.getElementById('tasks-done').textContent = `${completed}/${total}`;
    }

    // 4. UPDATE FOCUS PROGRESS
    const updateFocusBtn = document.getElementById('update-focus');
    const focusProgress = document.getElementById('focus-progress');
    const progressText = document.querySelector('.progress-text');

    updateFocusBtn.addEventListener('click', function () {
        let currentProgress = parseInt(focusProgress.style.width);
        if (currentProgress >= 100) currentProgress = 0;

        const newProgress = currentProgress + 20;
        focusProgress.style.width = newProgress + '%';
        progressText.textContent = newProgress + '% Complete';

        // Update JS Progress in stats
        document.getElementById('js-progress').textContent = newProgress + '%';
    });

    // 5. SAVE NOTES
    const saveNotesBtn = document.getElementById('save-notes');
    const dailyNotes = document.getElementById('daily-notes');

    saveNotesBtn.addEventListener('click', function () {
        localStorage.setItem('dailyNotes', dailyNotes.value);
        alert('Notes saved successfully!');

        // Update last update time
        document.getElementById('last-update').textContent =
            new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    });

    // Load saved notes
    const savedNotes = localStorage.getItem('dailyNotes');
    if (savedNotes) {
        dailyNotes.value = savedNotes;
    }

    // 6. ADD TIME SLOTS
    const addTimeSlotBtn = document.getElementById('add-time-slot');

    addTimeSlotBtn.addEventListener('click', function () {
        const timeSlots = document.querySelector('.time-slots');
        const lastTimeSlot = timeSlots.lastElementChild;
        const lastTime = parseInt(lastTimeSlot.getAttribute('data-time')) + 1;

        if (lastTime > 22) return; // Don't add beyond 10 PM

        const newTimeSlot = document.createElement('div');
        newTimeSlot.className = 'time-slot';
        newTimeSlot.setAttribute('data-time', lastTime);

        const displayHour = lastTime > 12 ? lastTime - 12 : lastTime;
        const amPm = lastTime >= 12 ? 'PM' : 'AM';

        newTimeSlot.innerHTML = `
            <span class="time">${displayHour}:00 ${amPm}</span>
            <input type="text" class="activity" placeholder="Add activity">
        `;

        timeSlots.appendChild(newTimeSlot);
    });

    // 7. MOTIVATIONAL QUOTES
    const quotes = [
        "The way to get started is to quit talking and begin doing. - Walt Disney",
        "Don't watch the clock; do what it does. Keep going. - Sam Levenson",
        "The future depends on what you do today. - Mahatma Gandhi",
        "It does not matter how slowly you go as long as you do not stop. - Confucius",
        "Your time is limited, don't waste it living someone else's life. - Steve Jobs",
        "The secret of getting ahead is getting started. - Mark Twain",
        "Hard work beats talent when talent doesn't work hard. - Tim Notke"
    ];

    const newQuoteBtn = document.getElementById('new-quote');
    const quoteText = document.getElementById('quote-text');

    newQuoteBtn.addEventListener('click', function () {
        const randomIndex = Math.floor(Math.random() * quotes.length);
        quoteText.textContent = quotes[randomIndex];
    });

    // 8. UPDATE CODING HOURS (Simple simulation)
    function updateCodingHours() {
        const hoursCoded = document.getElementById('hours-coded');
        let currentHours = parseFloat(hoursCoded.textContent);

        // Every 10 minutes, add a bit of coding time
        setInterval(() => {
            currentHours += 0.08; // About 5 minutes per hour
            hoursCoded.textContent = currentHours.toFixed(1);
        }, 600000); // 10 minutes

        // Reset at midnight
        const now = new Date();
        const midnight = new Date();
        midnight.setHours(24, 0, 0, 0);
        const timeUntilMidnight = midnight - now;

        setTimeout(() => {
            hoursCoded.textContent = '0.0';
        }, timeUntilMidnight);
    }

    updateCodingHours();

    // 9. UPDATE YOUTUBE LINK WITH TODAY'S TUTORIAL
    const tutorials = [
        { title: "JavaScript DOM Crash Course", url: "https://www.youtube.com/watch?v=0ik6X4DJKCc" },
        { title: "CSS Grid Complete Guide", url: "https://www.youtube.com/watch?v=9zBsdzdE4sM" },
        { title: "Flexbox in 100 Seconds", url: "https://www.youtube.com/watch?v=K74l26pE4YA" },
        { title: "HTML & CSS for Beginners", url: "https://www.youtube.com/watch?v=qz0aGYrrlhU" },
        { title: "JavaScript Array Methods", url: "https://www.youtube.com/watch?v=R8rmfD9Y5-c" }
    ];

    const youtubeLink = document.getElementById('youtube-link');
    const randomTutorial = tutorials[Math.floor(Math.random() * tutorials.length)];
    youtubeLink.textContent = randomTutorial.title;
    youtubeLink.href = randomTutorial.url;

    // 10. SAVE SCHEDULE ACTIVITIES
    const activities = document.querySelectorAll('.activity');
    activities.forEach(activity => {
        // Load saved activity
        const savedActivity = localStorage.getItem(`activity_${activity.parentElement.getAttribute('data-time')}`);
        if (savedActivity && activity.value === '') {
            activity.value = savedActivity;
        }

        // Save on change
        activity.addEventListener('change', function () {
            localStorage.setItem(`activity_${this.parentElement.getAttribute('data-time')}`, this.value);
        });
    });

    // Initialize task stats
    updateTaskStats();
});