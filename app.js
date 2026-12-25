// Gestion des notes avec localStorage
const STORAGE_KEY = 'myNotes';
let notes = [];

// Éléments DOM
const noteTitleInput = document.getElementById('noteTitle');
const noteContentInput = document.getElementById('noteContent');
const addNoteBtn = document.getElementById('addNoteBtn');
const notesList = document.getElementById('notesList');
const emptyState = document.getElementById('emptyState');

// Charger les notes depuis localStorage
function loadNotes() {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
        notes = JSON.parse(saved);
        renderNotes();
    }
}

// Sauvegarder les notes dans localStorage
function saveNotes() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
}

// Ajouter une nouvelle note
function addNote() {
    const title = noteTitleInput.value.trim();
    const content = noteContentInput.value.trim();

    if (!title && !content) {
        alert('Veuillez entrer un titre ou un contenu pour la note.');
        return;
    }

    const note = {
        id: Date.now(),
        title: title || 'Sans titre',
        content: content || '',
        date: new Date().toLocaleString('fr-FR')
    };

    notes.unshift(note);
    saveNotes();
    renderNotes();

    // Réinitialiser le formulaire
    noteTitleInput.value = '';
    noteContentInput.value = '';
    noteTitleInput.focus();
}

// Supprimer une note
function deleteNote(id) {
    notes = notes.filter(note => note.id !== id);
    saveNotes();
    renderNotes();
}

// Afficher les notes
function renderNotes() {
    notesList.innerHTML = '';

    if (notes.length === 0) {
        emptyState.style.display = 'block';
        return;
    }

    emptyState.style.display = 'none';

    notes.forEach(note => {
        const noteCard = document.createElement('div');
        noteCard.className = 'note-card';

        const noteTitle = document.createElement('h3');
        noteTitle.textContent = note.title;

        const noteDate = document.createElement('div');
        noteDate.className = 'note-date';
        noteDate.textContent = note.date;

        const noteContent = document.createElement('p');
        noteContent.textContent = note.content;

        const deleteBtn = document.createElement('button');
        deleteBtn.className = 'btn btn-delete';
        deleteBtn.textContent = 'Supprimer';
        deleteBtn.onclick = () => deleteNote(note.id);

        noteCard.appendChild(noteTitle);
        noteCard.appendChild(noteDate);
        if (note.content) {
            noteCard.appendChild(noteContent);
        }
        noteCard.appendChild(deleteBtn);

        notesList.appendChild(noteCard);
    });
}

// Événements
addNoteBtn.addEventListener('click', addNote);

// Permettre Ctrl+Enter pour ajouter une note
noteContentInput.addEventListener('keydown', (e) => {
    if (e.ctrlKey && e.key === 'Enter') {
        addNote();
    }
});

// Initialisation
loadNotes();
