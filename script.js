let para2 = document.querySelector('.p2')

para2.addEventListener('click', ()=>{
    para2.style.backgroundColor = 'orange'
})

let form = document.querySelector('form')
form.addEventListener('submit', function(dets){
    dets.preventDefault();
})