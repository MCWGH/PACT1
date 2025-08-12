let numeroSecreto = 6;
let numeroUsuario;
while(numeroUsuario != numeroSecreto){
    numeroUsuario = prompt("Me indicas un numero entre el 1 y el 10");

    //Comparación
    if (numeroUsuario == numeroSecreto){
        alert(`Acertaste, el número correcto es: ${numeroUsuario}`);
    }else {
        if(numeroUsuario>numeroSecreto){
            alert("El numero secreto es menor intenta nuevamente");
        }else{
            alert("El numero secreto es mayor intenta nuevamente");
        }
    //console.log tipo banderas
}}