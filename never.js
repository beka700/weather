let inp = document.querySelector( 'input' )
let btn = document.querySelector( 'button' )

async function joy(){
    let ren = inp.value
    if( !ren ){
        alert( 'введите название города' )
    }
    else{
        let result = await bakc( ren )
        renderCity( result )
    }
    inp.value = ''
}
btn.addEventListener( 'click', joy )