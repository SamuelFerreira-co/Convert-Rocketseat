import './styles/main.css';

// Obtendos os elementos do formulário
const form = document.querySelector("form")
const amount = document.getElementById("amount")
const currency = document.getElementById("currency")

// Manipulando o input amount para receber somente números
amount.addEventListener("input", () => {

  const hasCharacterRegex = /\D+/g
  amount.value = amount.value.replace(hasCharacterRegex, "")
})

// Capturando o evento de submit do formulário
form.onsubmit = (event) => {
  event.preventDefault()

  console.log(currency.value)
}

// Alterando cor do texto ao selecionar moeda
currency.addEventListener('change', function() {
  if (this.value) {
    this.classList.remove('text-slate-500');
    this.classList.add('text-slate-50');
  } else {
    this.classList.add('text-slate-500');
    this.classList.remove('text-slate-50');
  }
});

currency.dispatchEvent(new Event('change'));

