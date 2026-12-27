// Numéro qui reçoit les demandes de réservation
var TEL = '+261383354022';

document.querySelectorAll('[data-fin]').forEach(function (e) {
  if (Date.now() > new Date(e.dataset.fin)) e.hidden = true;
});

var form = document.getElementById('resa');
var now = new Date();
form.date.min = new Date(now - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);

form.addEventListener('submit', function (ev) {
  ev.preventDefault();
  var jour = new Date(form.date.value + 'T12:00').toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' });
  var n = Number(form.pers.value);
  var texte = 'Bonjour, je souhaite réserver une table pour ' + n + (n > 1 ? ' personnes' : ' personne') +
    ' le ' + jour + ' à ' + form.heure.value.replace(':', 'h') + ', au nom de ' + form.nom.value.trim() + '. Merci de me confirmer.';
  form.querySelector('.note').textContent = 'Si rien ne s’ouvre, envoyez ce message au +261 38 33 540 22 : « ' + texte + ' »';
  location.href = 'sms:' + TEL + '?&body=' + encodeURIComponent(texte);
});

// Diaporama des plats : une photo toutes les 5 secondes
var show = document.querySelector('.show');
var photos = show.querySelectorAll('img');
var bouton = show.querySelector('.pause');
var index = 0, minuteur = null;

function suivante() {
  photos[index].classList.remove('on');
  index = (index + 1) % photos.length;
  photos[index].classList.add('on');
}
function lecture(active) {
  clearInterval(minuteur);
  minuteur = active ? setInterval(suivante, 5000) : null;
  bouton.textContent = active ? 'Pause' : 'Voir les autres plats';
}
bouton.addEventListener('click', function () {
  if (!minuteur) suivante();
  lecture(!minuteur);
});
lecture(!matchMedia('(prefers-reduced-motion: reduce)').matches);
