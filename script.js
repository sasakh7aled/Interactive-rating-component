const ratingButtons = document.querySelectorAll('.rating-btn');
const submitButton = document.querySelector('.submit-btn');
const thankYouCard = document.querySelector('.thank-you-card');
const selectedRating = document.getElementById('selected-rating');
const ratingForm = document.querySelector('.rating-form');

let currentRating = null;

ratingButtons.forEach(button => {
  button.addEventListener('click', () => {
    currentRating = button.dataset.rating;
    ratingButtons.forEach(btn => btn.classList.remove('active'));
    button.classList.add('active');
  });
});

ratingForm.addEventListener('submit', (e) => {
  e.preventDefault();
  if (currentRating) {
    selectedRating.textContent = currentRating;
    document.querySelector('.rating-card').hidden = true;
    thankYouCard.hidden = false;
  }
});
