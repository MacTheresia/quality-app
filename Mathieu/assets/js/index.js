const kevin = document.querySelectorAll('.kevin');
const checkbox = document.querySelector('.checkbox');

checkbox.addEventListener('change', () => {
    if (checkbox.checked) {
        for(let i = 0;i<kevin.length;i++){
            kevin[i].style.backgroundColor = "#254252";
        }
    }
})