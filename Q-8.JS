let senha = prompt("Digite a senha:");
if (senha === 1234) {
    console.log("Digite uma senha");
} else if (senha === "1234") {
    console.log("Cofre aberto");
} else {
    console.log("Senha incorreta");
}