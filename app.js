// dom
//querySelector, querySelectorall
//textcontent 
//setAttribute 
//Math.round()
//Math.random()
//addEventlistener
//appendChild 
//creatElement 


const title = document.querySelector('.title')
text.textContent = 'hello'
const a = document.createElement('a')
a.setAttribute('href', './')
const body = document.querySelector('body')
body.appendChild(a)

Math.round(2.3)
Math.random() * 10
console.log(Math.round(Math.random() * 10))

const btn = document.querySelector('.btn')
btn.addEventListener('click' () => {
    console.log('bosildi')
})