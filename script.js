// Adicionar mais membros da família
document.getElementById('addMember').addEventListener('click', function() {
    const familyMembers = document.getElementById('familyMembers');
    const newMember = document.createElement('div');
    newMember.className = 'family-member';
    newMember.innerHTML = `
        <input type="text" placeholder="Nome" required class="name">
        <input type="number" placeholder="Idade" required class="age" min="0">
    `;
    familyMembers.appendChild(newMember);
});

// Formulário de confirmação
document.getElementById('confirmationForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const nameInputs = document.querySelectorAll('.name');
    const ageInputs = document.querySelectorAll('.age');
    const guests = [];
    
    for (let i = 0; i < nameInputs.length; i++) {
        guests.push({
            name: nameInputs[i].value,
            age: ageInputs[i].value
        });
    }
    
    // Salvar no localStorage
    const savedGuests = JSON.parse(localStorage.getItem('partyGuests')) || [];
    savedGuests.push({
        family: guests,
        date: new Date().toLocaleString()
    });
    localStorage.setItem('partyGuests', JSON.stringify(savedGuests));
    
    alert('Presença confirmada com sucesso! Obrigado.');
    document.getElementById('confirmationForm').reset();
    document.getElementById('familyMembers').innerHTML = `
        <div class="family-member">
            <input type="text" placeholder="Nome" required class="name">
            <input type="number" placeholder="Idade" required class="age" min="0">
        </div>
    `;
});

// Área administrativa
document.getElementById('adminBtn').addEventListener('click', function() {
    document.getElementById('adminSection').style.display = 'block';
});

document.getElementById('loginBtn').addEventListener('click', function() {
    const password = document.getElementById('adminPassword').value;
    if (password === 'bemi2311') {
        document.getElementById('passwordPrompt').style.display = 'none';
        document.getElementById('guestList').style.display = 'block';
        
        // Carregar lista de convidados
        const savedGuests = JSON.parse(localStorage.getItem('partyGuests')) || [];
        const guestList = document.getElementById('guestListContent');
        guestList.innerHTML = '';
        
        if (savedGuests.length === 0) {
            guestList.innerHTML = '<p>Nenhum convidado confirmado ainda.</p>';
        } else {
            savedGuests.forEach((group, index) => {
                const groupDiv = document.createElement('div');
                groupDiv.className = 'guest-item';
                groupDiv.innerHTML = `<strong>Família ${index + 1}</strong> (confirmado em ${group.date})<br>`;
                
                const membersList = document.createElement('ul');
                group.family.forEach(member => {
                    membersList.innerHTML += `<li>${member.name} - ${member.age} anos</li>`;
                });
                
                groupDiv.appendChild(membersList);
                guestList.appendChild(groupDiv);
            });
        }
    } else {
        alert('Senha incorreta!');
    }
});