// DOM - Document Object Model
// Element aus HTML beziehen
const h1Elements = document.querySelectorAll("h1")
const app = document.getElementById("app") // react ist das in der main.tsx
console.log("h1elements: ", h1Elements)

// Elemente manipulieren
h1Elements[0].innerText = "mein innertext"
h1Elements.forEach((element) => {

  element.style.color = "red"

})



const userData = [
  {
    name: "Peter",
    tel: 23423423423
  },
  {
    name: "Anton",
    tel: 456456
  },
  {
    name: "Birgit",
    tel: 8098908
  }
]

function removeElement(element){
  element.remove()
}
function createDynamicUser(user) {

  // Elemente Erstellen
  const div = document.createElement("div")
  const h3 = document.createElement("h3")
  const p = document.createElement("p")
  const btn = document.createElement("button")

  // Inhalte füllen
  h3.innerText = user.name
  p.innerText = user.tel
  btn.innerText = "löschen"

  // styling
  div.style = "border: 1px solid black"
  div.style.borderRadius = "10px"
  // connnect elements
  div.append(h3, p, btn)


  //event
  btn.addEventListener("click", ()=>removeElement(div) )

  // provide to CLIENT
  app.append(div)


}

userData.forEach(createDynamicUser)
//userData.forEach((user)=> createDynamicUser(user))