function somar(a, b) {
    if(isNaN(a) || isNaN(b)){
        return undefined;
    }
    else{
        return a + b;
    }
}

function subtrair(a, b) {
    if(isNaN(a) || isNaN(b)){
        return undefined;
    }
    else{
        return a - b;;
    }
}

function multiplicar(a, b) {
    if(isNaN(a) || isNaN(b)){
        return undefined;
    }
    else{
        return a * b;
    }
}

function dividir(a, b) {
    if(b === 0){
        throw new Error("Divisor não pode ser zero");
    }
    else{
        return a / b;
    }
}

function porcentagem(a, b) {
    if(isNaN(a) || isNaN(b)){
        return undefined;
    }
    else if(a === 0 || b === 0){
        return null;
    }
    else{
        return (a/b)*100;
    }
}

module.exports = { somar, subtrair, multiplicar, dividir, porcentagem };