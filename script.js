const addBtn = document.getElementById('add')

// Add new note
addBtn.addEventListener('click', () => addNewNote())

function addNewNote(text = '') {
  const note = document.createElement('div')
  note.classList.add('note')

  note.innerHTML = `
    <div class="tools">
      <button class="edit"><i class="fas fa-edit"></i></button>
      <button class="delete"><i class="fas fa-trash-alt"></i></button>
    </div>
    <div class="main ${text ? "" : "hidden"}"></div>
    <textarea class="${text ? "hidden" : ""}"></textarea>
  `

  const editBtn = note.querySelector('.edit')
  const deleteBtn = note.querySelector('.delete')
  const main = note.querySelector('.main')
  const textArea = note.querySelector('textarea')

  // set text values
  textArea.value = text
  main.innerText = text

  // delete note
  deleteBtn.addEventListener('click', () => {
    note.remove()
    updateLS()
  })

  // edit note
  editBtn.addEventListener('click', () => {
    main.classList.toggle('hidden')
    textArea.classList.toggle('hidden')
  })

  // typing inside textarea
  textArea.addEventListener('input', (e) => {
    const { value } = e.target
    main.innerText = value
    updateLS()
  })

  document.body.appendChild(note)
}

// Save notes to localStorage
function updateLS() {
  const notesText = document.querySelectorAll('textarea')
  const notes = []
  notesText.forEach(note => notes.push(note.value))
  localStorage.setItem('notes', JSON.stringify(notes))
}

// Load notes on page load
const savedNotes = JSON.parse(localStorage.getItem('notes'))
if (savedNotes) {
  savedNotes.forEach(note => addNewNote(note))
}
