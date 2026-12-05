const paragrafoTemperatura = document.querySelector("#temperatura")
const paragrafoVento = document.querySelector("#vento")
const paragrafoStatus = document.querySelector("#status")

const url = "https://api.open-meteo.com/v1/forecast?latitude=-7.12&longitude=-34.86&current=temperature_2m,wind_speed_10m&hourly=precipitation_probability,wind_speed_10m&timezone=auto"

async function buscarClima() {
    paragrafoStatus.textContent = "Carregando clima..."

    try {
        const resposta = await fetch(url)

        if (!resposta.ok) {
            throw new Error(`Erro da API: ${resposta.status}`)   
        }
    

    const dados = await resposta.json()
    console.log(dados.hourly)

    paragrafoTemperatura.textContent = `Temperatura: ${dados.current.temperature_2m} °C`
    paragrafoVento.textContent = `Vento: ${dados.current.wind_speed_10m} km/h`

    paragrafoStatus.textContent = ""

    } catch (erro) {
        paragrafoStatus.textContent = "Não foi possível carregar o clima. Recarregue a página para tentar novamente"
        console.error(erro)
    }
}

buscarClima()