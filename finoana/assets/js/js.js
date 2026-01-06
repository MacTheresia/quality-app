$(document).ready(function(){
    $('.finoana').slick({
        slidesToShow: 4,
        slidesToScroll: 1,
        autoplay: true,
            /*dots:true,*/
            speed:800,
        autoplaySpeed: 1000,
        prevArrow:'',
        nextArrow:'',
      });
    
    /*
      var boutton = document.getElementById('mode');
      var body = document.body;
    
      boutton.addEventListener('click', function(){
          setTimeout((function(){
              body.style.backgroundColor = "red";
          }),2000);
          setTimeout((function(){
            body.style.backgroundColor = "green";
        }),4000);
        setTimeout((function(){
            body.style.backgroundColor = "yellow";
        }),6000);
      })*/
    
      //boutton mode nuit//
      const checkbox = document.querySelector('.checkbox');
      const body = document.body;
      const mode = document.querySelector(".mode i");
      checkbox.addEventListener('change', () => {
        if (checkbox.checked) {
            body.style.backgroundColor = "#254252";
            mode.className = "fas fa-moon moon";
        }
        else{
            body.style.backgroundColor = 'wheat';
            mode.className = "fas fa-sun mode_color";
        }
      })
});

