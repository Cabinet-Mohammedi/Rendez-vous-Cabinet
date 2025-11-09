// Patient form submission
if(document.getElementById('rdvForm')){
  const form = document.getElementById('rdvForm');
  form.addEventListener('submit', e => {
    e.preventDefault();
    const nom = document.getElementById('nom').value.trim();
    const tel = document.getElementById('tel').value.trim();
    if(!nom || !tel) return alert('Veuillez remplir tous les champs.');

    const rdvRef = db.ref('rendezvous');
    rdvRef.once('value', snapshot => {
      const count = snapshot.numChildren() + 1;
      const date = new Date().toLocaleDateString();
      const newRdv = { numero: count, nom, tel, date };

      rdvRef.push(newRdv);
      alert(`✅ Rendez-vous enregistré !\nVotre numéro : ${count}.\nIl reste ${count-1} patients avant vous.`);
      form.reset();
    });
  });
}

// Medecin page - afficher RDV
if(document.getElementById('rdvTable')){
  const tableBody = document.querySelector('#rdvTable tbody');
  const rdvRef = db.ref('rendezvous');
  rdvRef.on('value', snapshot => {
    tableBody.innerHTML = '';
    snapshot.forEach(child => {
      const rdv = child.val();
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td>${rdv.numero}</td>
        <td>${rdv.nom}</td>
        <td>${rdv.tel}</td>
        <td>${rdv.date}</td>
        <td><button onclick="deleteRdv('${child.key}')">Supprimer</button></td>
      `;
      tableBody.appendChild(tr);
    });
  });
}

function deleteRdv(key){
  if(confirm('Voulez-vous vraiment supprimer ce rendez-vous ?')){
    db.ref('rendezvous/' + key).remove();
  }
}
