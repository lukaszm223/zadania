const pole = document.querySelector('#pole')
const przycisk = document.querySelector('#przycisk')
const akapit = document.querySelector('#lista')
function poKliknieciu () {

    const wartosc = pole.value

    const noweZadanie = document.createElement('li')
    noweZadanie.textContent = wartosc
    
    noweZadanie.addEventListener('click', function() {
        noweZadanie.classList.toggle('wykonane')
    })

    const przyciskUsun = document.createElement('button')
    przyciskUsun.textContent = 'Usuń'

    przyciskUsun.addEventListener('click', function() {
        noweZadanie.remove()
    })

    noweZadanie.appendChild(przyciskUsun)

    lista.appendChild(noweZadanie)

    pole.value = ''
}
przycisk.addEventListener('click', poKliknieciu)