const createBtn = document.querySelector('.create-note-btn')
const inputTitle = document.querySelector('.note-input-title')
const inputText = document.querySelector('.note-input-text')
const listNotes = document.querySelector('.notes-list')

const noteForm = document.querySelector('.note-form')
let noteData = []
init()
createBtn.addEventListener('click', (event ) => {
    event.preventDefault()
    if (!inputTitle.value.trim() || !inputText.value.trim()){
        alert('Заполните все поля')

    }else{
    createNote(inputTitle.value, inputText.value)
    }
})

function init() {
    const saved = localStorage.getItem('notes');
    noteData = saved ? JSON.parse(saved) : []; 
    loadNotes();
}
function saveNotes() {
    localStorage.setItem('notes', JSON.stringify(noteData));
}

function createNote(title, text){
    noteData.push({id: Date.now(), title: title, text: text})
    saveNotes()
    loadNotes()
    inputTitle.value = '' 
    inputText.value = ''
}
function loadNotes(){
    if (noteData.length === 0) {
    listNotes.innerHTML = '<li class="empty-notes">Нет заметок</li>';
    return;
}
    let notes = ``
    noteData.forEach((el) => {
        notes += `<li class='note'><p class="note-title">${escapeHtml(el.title)}</p><button id="${escapeHtml(el.id)}" class="note-text-btn">Посмотреть текст заметки</button> <button id="${el.id}" class="delete-btn">Удалить заметку</button></li>`
    })
    listNotes.innerHTML = notes  
}
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}
listNotes.addEventListener('click', (event)=> {
            if (event.target.classList.contains('delete-btn')){
            event.preventDefault()
            let newNoteData = noteData.filter(array => array.id !== Number(event.target.id))
            noteData = newNoteData
            saveNotes()
            loadNotes()
        }
        if (event.target.classList.contains('note-text-btn')){
            event.preventDefault()
            let needNote = noteData.find(note => note.id === Number(event.target.id))
            if (needNote){
                noteForm.innerHTML = `<h2>${escapeHtml(needNote.title)}</h2><p>${escapeHtml(needNote.text)}</p><button class="close-note" type="submit">Скрыть заметку</button>`
                noteForm.classList.add('active')
            }
        }
})
    
noteForm.addEventListener('click', (event) => {
    if (event.target.classList.contains('close-note')) {
        event.preventDefault();
        noteForm.innerHTML = '';
        noteForm.classList.remove('active');
    }
});