const clima = {
    temperatura: 28,
    vento: 15
}

const paragrafoTemperatura = document.querySelector("#temperatura")

paragrafoTemperatura.textContent = `Temperatura: ${clima.temperatura} °C`

const paragrafoVento = document.querySelector("#vento")

paragrafoVento.textContent = `Vento: ${clima.vento} km/h`
