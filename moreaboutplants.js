const informationsAboutPlant = JSON.parse(sessionStorage.getItem("informationsPlant"))
const secundaryMain = document.querySelector(".secundary-conteiner")

function yourPlant() {
    const divImgPlant = document.createElement('div')
    const imgPlant = document.createElement('img')
    const commonName = document.createElement('p')
    const family = document.createElement('p')
    const genus = document.createElement('p')
    const cultivacao = document.createElement('p')
    const speciesEpithet = document.createElement('p')
    const othersNames = document.createElement('p')
    const hybrid = document.createElement('p')
    const subspecies = document.createElement('p')

    divImgPlant.classList.add('div-img-plant')
    imgPlant.classList.add('img-plant')
    commonName.classList.add('common-name')
    family.classList.add('family')
    genus.classList.add('genus')
    cultivacao.classList.add('cultivacao')
    speciesEpithet.classList.add('species-epithet')
    othersNames.classList.add('others-names')
    hybrid.classList.add('hybrid')
    subspecies.classList.add('subspecies')

    imgPlant.src = informationsAboutPlant.imgPlant
    commonName.textContent = informationsAboutPlant.commonName
    family.textContent = informationsAboutPlant.family
    genus.textContent = informationsAboutPlant.genus
    cultivacao.textContent = informationsAboutPlant.cultivar
    hybrid.textContent = informationsAboutPlant.hybrid
    othersNames.textContent = [informationsAboutPlant.otherNames, ...informationsAboutPlant.scientificName]
    speciesEpithet.textContent = informationsAboutPlant.speciesEpithet
    subspecies.textContent = informationsAboutPlant.subspecies

    secundaryMain.appendChild(divImgPlant)
    divImgPlant.appendChild(imgPlant)
    secundaryMain.appendChild(commonName)
    secundaryMain.appendChild(family)
    secundaryMain.appendChild(genus)
    secundaryMain.appendChild(cultivacao)
    secundaryMain.appendChild(speciesEpithet)
    secundaryMain.appendChild(hybrid)
    secundaryMain.appendChild(subspecies)
    secundaryMain.appendChild(othersNames)
}
yourPlant()