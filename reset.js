function enviarlink() 
{
    let emailInput = document.getElementById('email').value;

    if (emailInput === ""){
        alert("por favor , preencha o campo de e-mail");
    }else{
        alert("Seu link de recuperação foi inviado: " + emailInput);
    }
}
