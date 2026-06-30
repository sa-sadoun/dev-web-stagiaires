// script.js
const tasks = [
    {
        id: 1,
        title: "Fondations : HTML & CSS",
        desc: "Comprendre les balises HTML sémantiques et styliser les pages avec CSS. (Voir les supports : Introduction.pptx, HTTP.pptx, HTML CSS)",
        module: "Phase 1",
        deadline: "Fin Semaine 1",
        urgent: false,
        completed: false
    },
    {
        id: 2,
        title: "Exercices Pratiques : HTML CSS",
        desc: "Réaliser les exercices dans le dossier 'Exercices/HTML CSS' pour valider les acquis.",
        module: "Phase 1",
        deadline: "Fin Semaine 1",
        urgent: false,
        completed: false
    },
    {
        id: 3,
        title: "Logique : Variables et Conditions",
        desc: "Introduction à JavaScript et à l'algorithmique. Maîtriser les conditions (if, else, switch).",
        module: "Phase 2",
        deadline: "Semaine 2",
        urgent: false,
        completed: false
    },
    {
        id: 4,
        title: "Exercices Pratiques : Conditions",
        desc: "Résoudre les algorithmes dans le dossier 'Exercices/Conditions'.",
        module: "Phase 2",
        deadline: "Semaine 2",
        urgent: false,
        completed: false
    },
    {
        id: 5,
        title: "Logique : Les Boucles",
        desc: "Automatiser les tâches répétitives avec les boucles (for, while) en JavaScript.",
        module: "Phase 2",
        deadline: "Semaine 3",
        urgent: false,
        completed: false
    },
    {
        id: 6,
        title: "Exercices Pratiques : Boucles",
        desc: "Faire les exercices du dossier 'Exercices/Boucles'.",
        module: "Phase 2",
        deadline: "Semaine 3",
        urgent: false,
        completed: false
    },
    {
        id: 7,
        title: "Découverte : Node.js & Back-end",
        desc: "Comprendre le fonctionnement d'un serveur avec Node.js et lire la présentation Node.pptx.",
        module: "Phase 3",
        deadline: "Semaine 4",
        urgent: false,
        completed: false
    },
    {
        id: 8,
        title: "Projet 0 : Initiation",
        desc: "Mettre en place le premier mini-projet d'intégration. Voir dossier 'Exercices/Projet0'.",
        module: "Projets",
        deadline: "Fin Semaine 4",
        urgent: false,
        completed: false
    },
    {
        id: 9,
        title: "Projet 1 : Application Dynamique",
        desc: "Développer une application interactive en utilisant JS. Voir dossier 'Exercices/Projet1'.",
        module: "Projets",
        deadline: "Semaine 5",
        urgent: true,
        completed: false
    },
    {
        id: 10,
        title: "Projet 2 : Projet Final (Full-Stack)",
        desc: "Créer un projet complet incluant une base de données et la sécurité. Référence : 'Fiche de projets.docx'.",
        module: "Projets",
        deadline: "Semaine 6",
        urgent: true,
        completed: false
    }
];

const checklistContainer = document.getElementById('checklist');
const progressBarFill = document.getElementById('progress-bar-fill');
const progressText = document.getElementById('progress-text');

// Load saved progress from LocalStorage
const savedProgress = JSON.parse(localStorage.getItem('proformy_progress')) || {};
tasks.forEach(task => {
    if (savedProgress[task.id] !== undefined) {
        task.completed = savedProgress[task.id];
    }
});

function renderTasks() {
    checklistContainer.innerHTML = '';
    
    tasks.forEach((task, index) => {
        const delay = index * 0.1; // staggered animation
        const taskEl = document.createElement('div');
        taskEl.className = `task-item ${task.completed ? 'completed' : ''}`;
        taskEl.style.animationDelay = `${delay}s`;
        
        taskEl.innerHTML = `
            <div class="task-checkbox-container">
                <input type="checkbox" class="task-checkbox" id="task-${task.id}" ${task.completed ? 'checked' : ''} onchange="toggleTask(${task.id})">
            </div>
            <div class="task-content">
                <label for="task-${task.id}" style="cursor: pointer; display: block;">
                    <h3 class="task-title">${task.title}</h3>
                </label>
                <p class="task-desc">${task.desc}</p>
                <div class="task-meta">
                    <span class="badge module">📦 ${task.module}</span>
                    <span class="deadline ${task.urgent && !task.completed ? 'urgent' : ''}">
                        ⏳ Deadline : ${task.deadline}
                    </span>
                </div>
            </div>
        `;
        checklistContainer.appendChild(taskEl);
    });
    
    updateProgress();
}

window.toggleTask = function(id) {
    const task = tasks.find(t => t.id === id);
    if (task) {
        task.completed = !task.completed;
        // Save to local storage
        savedProgress[id] = task.completed;
        localStorage.setItem('proformy_progress', JSON.stringify(savedProgress));
        
        renderTasks(); // Re-render to update styles
    }
}

function updateProgress() {
    const total = tasks.length;
    const completed = tasks.filter(t => t.completed).length;
    const percentage = Math.round((completed / total) * 100);
    
    progressBarFill.style.width = `${percentage}%`;
    progressText.innerText = `${percentage}%`;
    
    // Add success glow when 100%
    if (percentage === 100) {
        progressBarFill.style.boxShadow = "0 0 20px #10b981";
    } else {
        progressBarFill.style.boxShadow = "none";
    }
}

// Initial render
document.addEventListener('DOMContentLoaded', renderTasks);
