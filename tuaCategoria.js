

function verificar() {
    var data = new Date(); // data atual
    var nascimento = new Date(document.getElementById("data").value); //data do nascimento no input
    var idade = data.getFullYear() - nascimento.getFullYear(); // diferença em anos
    var mesAtual = data.getMonth(); //mes atual
    var mesNascimento = nascimento.getMonth(); //mes do nascimento

    if(mesAtual < mesNascimento || (mesAtual === mesNascimento && data.getDate() < nascimento.getDate())){
        idade--;
    }
   

    var pesoInput = document.getElementById("peso");
    var res = document.querySelector("div#res");
    
    if (!nascimento || nascimento > data) {
        alert("Verifique sua data de nascimento novamente.");
        return;
    }
    
    var peso = parseFloat(pesoInput.value);
    if (isNaN(peso) || peso <= 0) {
        alert("Verifique seu peso novamente");
        return;
    }
    
    var genero = document.getElementById("mas").checked ? 'masculino' : 'feminino';
   
    
    res.innerHTML += `Você é ${genero} com ${idade} anos<br>`;
    
    // Determinar a categoria com base nas condições
    var categoria = "";
    
    if (idade < 18) {
        // Juvenil
        if (genero === 'masculino') {
            if (peso <= 53.50) categoria = "Galo";
            else if (peso <= 58.50) categoria = "Pluma";
            else if (peso <= 64.00) categoria = "Pena";
            else if (peso <= 69.00) categoria = "Leve";
            else if (peso <= 74.00) categoria = "Médio";
            else if (peso <= 79.30) categoria = "Meio-Pesado";
            else if (peso <= 84.30) categoria = "Pesado";
            else if (peso <= 89.30) categoria = "Super Pesado";
            else categoria = "Ultra Pesado";
        } else {
            if (peso <= 44.30) categoria = "Galo";
            else if (peso <= 48.30) categoria = "Pluma";
            else if (peso <= 52.50) categoria = "Pena";
            else if (peso <= 56.50) categoria = "Leve";
            else if (peso <= 60.50) categoria = "Médio";
            else if (peso <= 65.00) categoria = "Meio-Pesado";
            else if (peso <= 69.00) categoria = "Pesado";
            else categoria = "Super Pesado";
        }
    } else {
        // Adulto
        if (genero === 'masculino') {
            if (peso <= 57.50) categoria = "Galo";
            else if (peso <= 64.00) categoria = "Pluma";
            else if (peso <= 70.00) categoria = "Pena";
            else if (peso <= 76.00) categoria = "Leve";
            else if (peso <= 82.30) categoria = "Médio";
            else if (peso <= 88.30) categoria = "Meio-Pesado";
            else if (peso <= 94.30) categoria = "Pesado";
            else if (peso <= 100.50) categoria = "Super Pesado";
            else categoria = "Ultra Pesado";
        } else {
            if (peso <= 48.50) categoria = "Galo";
            else if (peso <= 53.50) categoria = "Pluma";
            else if (peso <= 58.50) categoria = "Pena";
            else if (peso <= 64.00) categoria = "Leve";
            else if (peso <= 69.00) categoria = "Médio";
            else if (peso <= 74.00) categoria = "Meio-Pesado";
            else if (peso <= 79.30) categoria = "Pesado";
            else categoria = "Super Pesado";
        }
    }
    
    
    res.innerHTML += `Sua categoria é: ${categoria}`;
}

     /*
    if(peso<0){
        alert("verifique seu peso novamente")
    }// peso galo
    else if(peso > 0 && peso <53.51 && idade < 18 && genero === 'masculino'){
        alert("você é peso galo")
    }else if( peso > 0 && peso <57.51 && idade > 18 && idade < 30 && genero === 'masculino'){
        alert("você é peso galo")
    }else if(peso > 0 && peso <48.51 && idade < 18 && genero === 'feminino'){
        alert("você é peso galo")
    }else if( peso > 0 && peso <44.51 && idade > 18 && idade < 30 && genero === 'feminino'){
        alert("você é peso galo")
    }
    // peso pluma
    else if(peso > 0 && peso <58.51 && idade < 18 && genero === 'masculino'){
        alert("você é peso pluma")
    }else if( peso > 0 && peso <64 && idade > 18 && idade < 30 && genero === 'masculino'){
       alert("você é peso pluma")
    }else if( peso > 0 && peso <54.50 && idade > 18 && idade < 30 && genero === 'feminino'){
       alert("você é peso pluma")
    }else if( peso > 0 && peso <48.30 && idade > 18 && idade < 30 && genero === 'feminino'){
       alert("você é peso pluma")
    }
    //peso pena
    else if(peso > 0 && peso <64 && idade < 18 && genero === 'masculino'){
        alert("você é peso pena")
    }else if( peso > 0 && peso <70 && idade > 18 && idade < 30 && genero === 'masculino'){
       alert("você é peso pena")
    }else if( peso > 0 && peso <58.5 && idade > 18 && idade < 30 && genero === 'feminino'){
       alert("você é peso pena")
    }else if( peso > 0 && peso <52.3 && idade < 18 && idade < 30 && genero === 'feminino'){
       alert("você é peso pena")
    }

    // aqui percebi que daria mt trabalho e busquei outra forma
*/

 
