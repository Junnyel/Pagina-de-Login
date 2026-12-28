const userInput = document.querySelector('#usuario');
const userRule = document.querySelector('#user-rule');
userInput.addEventListener("input" ,() =>{
    const value =userInput.value.length >=5;
        userRule.textContent = value ? "Usuário correto" : "Usuário incorreto" ;
        userRule.classList.toggle("validRule" , value);
        userRule.classList .toggle("invalidRule" , !value);
});
const passwordInput= document.querySelector('#senha');
const passwordRule = document.querySelector('#password-rule');
passwordInput.addEventListener("input" , ()=> {
    const  senha = passwordInput.value
    const  value = senha.length>=8 && /[A-Za-z]/ .test(senha) &&/\d/.test(senha)
       passwordRule.textContent = value? "Senha correta" : " Senha incorreta" ;
       passwordRule.classList.toggle("validRule" , value );
       passwordRule.classList.toggle("invalidRule" , !value)


});
