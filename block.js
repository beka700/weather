let weatherApp = document.querySelector( '.weather-app' )

function renderCity( data ){
    weatherApp.innerHTML = ''
    let weatherCard = document.createElement( 'div' )
    weatherCard.classList.add( 'weather-card' )

    let info = document.createElement( 'div' )
    info.classList.add( 'info' )

    let weatherIcon = document.createElement( 'div' )
    weatherIcon.classList.add( 'weatherIcon' )

    let temp = Math.round( data.main.temp )
    let icon = gradus( temp )

    let h2 = `<h2> ${ data.name } </h2>`
    let temper = ` <p class="temperatura"> ${ temp } °C </p> `
    let desk = ` <p class="description"> ${ data.weather[0].description } </p> `
    let speed = ` <p class="speed"> ${ data.wind.speed } km/h </p> `

    info.innerHTML = h2 + temper + desk + speed
    weatherIcon.innerHTML = ` <img src="${ icon }" />`

    weatherCard.append( info, weatherIcon )
    weatherApp.append( weatherCard )
}