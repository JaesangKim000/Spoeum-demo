var myCarousel = document.querySelector('#carousel_1');
var carousel = new bootstrap.Carousel(myCarousel, {
  interval: 100000,
  pause: false,
});

let goToRegisterButton = document.querySelectorAll('.goToRegister');
goToRegisterButton &&
  goToRegisterButton.forEach((_button) => {
    _button.addEventListener('click', () => {
      location.href = './register_home.html';
    });
  });
