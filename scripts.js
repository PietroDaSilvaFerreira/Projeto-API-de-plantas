const myKey = "sk-fuH06931f4cbb2aaa13828"
const inputSearch = document.querySelector(".search-plant-input")
const buttonSearch = document.querySelector(".button-search")
const errorText = document.querySelector(".div-text-error")
const divLoader = document.querySelector(".div-loader")
const btnVoltarTopo = document.querySelector(".scroll-top")
const principalMain = document.querySelector(".principal-conteiner")

buttonSearch.addEventListener("click", () => {
    if (inputSearch.value.trim() === "") {
        errorText.style.display = "flex"
    } else {
        errorText.style.display = "none"
        searchPlant(inputSearch.value)
    }
})
inputSearch.addEventListener("keydown", (event) => {
    if (inputSearch.value === "") {
        errorText.style.display = "flex"
    } else {
        errorText.style.display = "none"
        if (event.key === 'Enter') {
            searchPlant(inputSearch.value)
        }
    }
})

async function searchPlant(plant) {
    divLoader.style.display = "flex"
    const url = `https://perenual.com/api/v2/species-list?key=${myKey}&q=${plant}`;

    try {
        const resposta = await fetch(url);
        const dados = await resposta.json();
        mostrarPlantas(dados)
        divLoader.style.display = "none"
    } catch (erro) {
        divLoader.style.display = "none"
        errorText.style.display = "flex"
    }
}

function mostrarPlantas(plantDados) {
    principalMain.innerHTML = "";
    console.log(plantDados)

    if (!plantDados.data || plantDados.data.length === 0) {
        errorText.style.display = "flex";
        return;
    }

    const results = document.querySelector(".every-results")
    results.style.opacity = "1"
    results.innerHTML = `<p class="results"><strong>Plantas Encontradas:</strong> ${plantDados.data.length}</p>`
    plantDados.data.forEach((planta) => {
        const plantCard = document.createElement('div')
        const thumbnail = document.createElement('img')
        const commonName = document.createElement('p')
        const family = document.createElement('p')
        const speciesEpithet = document.createElement('p')
        const maisSobre = document.createElement('p')

        plantCard.classList.add('div-plantCard')
        thumbnail.classList.add('thumbnail')
        commonName.classList.add('common-name')
        family.classList.add('family')
        speciesEpithet.classList.add('species-epithet')
        maisSobre.classList.add('more-about')

        thumbnail.src = planta.default_image?.thumbnail || "http://plone.ufpb.br/labeet/contents/paginas/acervo-brazinst/copy_of_cordofones/udecra/sem-imagem.jpg/@@images/image.jpeg"
        commonName.textContent = planta.common_name || "Nome comum não encontrado"
        family.textContent = planta.family || "Não encontrada"
        speciesEpithet.textContent = planta.species_epithet || "Epíteto da espécie não encontrado"
        maisSobre.textContent = "Mais sobre..."

        principalMain.appendChild(plantCard)
        plantCard.appendChild(thumbnail)
        plantCard.appendChild(commonName)
        plantCard.appendChild(family)
        plantCard.appendChild(speciesEpithet)
        plantCard.appendChild(maisSobre)

        maisSobre.addEventListener("click", () => {
            const informationsPlant = {
                imgPlant: planta.default_image?.thumbnail || "http://plone.ufpb.br/labeet/contents/paginas/acervo-brazinst/copy_of_cordofones/udecra/sem-imagem.jpg/@@images/image.jpeg",
                commonName: planta.common_name || "Nome comum não encontrado",
                family: planta.family || "Não encontrada",
                speciesEpithet: planta.species_epithet || "Epíteto da espécie não encontrado",
                cultivar: planta.cultivar || "Não encontrada",
                genus: planta.genus || "Não encontrado",
                hybrid: planta.hybrid || "Não",
                otherNames: planta.other_name || ["Nenhum outro nome"],
                scientificName: planta.scientific_name || ["Nenhum outro nome"],
                subspecies: planta.subspecies || "Nenhuma"
            }
            sessionStorage.setItem("informationsPlant", JSON.stringify(informationsPlant))
            window.open('about:blank', '_blank').location.href = 'moreaboutplants.html'
        })
    })
}

window.onscroll = function () {
    scrollTopFunction();
};

function scrollTopFunction() {
    if (document.body.scrollTop > 250 || document.documentElement.scrollTop > 250) {
        btnVoltarTopo.style.display = "flex";
    } else {
        btnVoltarTopo.style.display = "none";
    }
}

btnVoltarTopo.addEventListener("click", function () {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    })

})
