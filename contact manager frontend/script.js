document.getElementById('contactForm').addEventListener('submit', async function(e) {
  e.preventDefault();

  const name = document.getElementById('name').value;
  const email = document.getElementById('email').value;
  const phone = document.getElementById('phone').value;

  const res = await fetch('http://localhost:5000/contacts', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, email, phone })
  });

  if (res.ok) {
    alert('Contact added!');
    loadContacts(); // refresh list
  } else {
    alert('Error adding contact');
  }

  document.getElementById('contactForm').reset();
});

async function loadContacts() {
  const res = await fetch('http://localhost:5000/contacts');
  const contacts = await res.json();

  const list = document.getElementById('contactList');
  list.innerHTML = '';

  contacts.forEach(contact => {
    const li = document.createElement('li');
    li.textContent = `${contact.name} - ${contact.email} - ${contact.phone}`;
    list.appendChild(li);
  });
}

window.onload = loadContacts;
