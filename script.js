// Smoothly reveal sections as they enter the viewport.
const revealTargets = document.querySelectorAll('.date-strip, .message, .venue, .closing');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealTargets.forEach((target) => observer.observe(target));
}
const countdownTarget = new Date(
'2027-01-02T09:00:00+06:30'
).getTime();

function updateCountdown() {
const remaining = countdownTarget - Date.now();

if (remaining <= 0) {
document.querySelector('.countdown-label').textContent =
'THE CELEBRATION HAS BEGUN';

['days', 'hours', 'minutes', 'seconds'].forEach(unit => {
  document.getElementById('countdown-' + unit).textContent = '00';
});

return;
}

const days = Math.floor(remaining / 86400000);
const hours = Math.floor((remaining % 86400000) / 3600000);
const minutes = Math.floor((remaining % 3600000) / 60000);
const seconds = Math.floor((remaining % 60000) / 1000);

document.getElementById('countdown-days').textContent = days;
document.getElementById('countdown-hours').textContent = hours;
document.getElementById('countdown-minutes').textContent = minutes;
document.getElementById('countdown-seconds').textContent = seconds;
}

updateCountdown();
setInterval(updateCountdown, 1000);
