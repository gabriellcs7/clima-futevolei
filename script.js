const paragrafoTemperatura = document.querySelector("#temperatura")
const paragrafoVento = document.querySelector("#vento")
const paragrafoStatus = document.querySelector("#status")

const url = "https://api.open-meteo.com/v1/forecast?latitude=-7.12&longitude=-34.86&current=temperature_2m,wind_speed_10m"

async function buscarClima() {
    paragrafoStatus.textContent = "Carregando clima..."

    const resposta = await fetch(url)
    const dados = await resposta.json()

    paragrafoTemperatura.textContent = `Temperatura: ${dados.current.temperature_2m} °C`
    paragrafoVento.textContent = `Vento: ${dados.current.wind_speed_10m} km/h`

    paragrafoStatus.textContent = ""
}

buscarClima()