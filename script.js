const images = document.getElementById('img')
const btn = document.getElementById('button')

btn.addEventListener('click',()=>{
  const randomroll = Math.floor(Math.random()*6)+1
  const newimg = `images/dice-${randomroll}.png` //for which imge is next
  images.src = newimg //changing the image src
  images.alt = `Dice showing ${randomroll}`
})