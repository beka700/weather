let apiKey = "f6c633486cde5a1e7dd29e8fa552bb83"    // ключ 
let url = "https://api.openweathermap.org/data/2.5/weather" // бекенд данный ссылкасы


async function bakc( city ){
    try{
        const res = await fetch( `${url}?q=${city}&units=metric&lang=en&appid=${apiKey}` )
        if( !res.ok ){
            alert( 'город не найден' )
        }
        const data = res.json()
        return data
    }
    catch( error ){
        console.log( 'ошибка при запросе данных' );        
    }
}

function gradus( gr ){
    if( gr >= 0 ){
        return './img/snow.svg'
    }
    else if( gr < 15 && gr <= 30 ){
        return './img/rain.svg'
    }
    else{
        return './img/sunny.svg'
    }
}

