const mahasiswa = {
    npm : "2428240036",
    nama : "Sihka Karuna"
}

console.log(mahasiswa)
console.log(mahasiswa.npm)
console.log(mahasiswa.nama)

const hobi = ["berenang", "baca buku", "makan", 1, true]
console.log(hobi);
console.log(hobi[1]);
console.log(hobi[0]);
console.log(hobi[2]);

const data = [
    {
        "nama" : "SIHKA KARUNA",
        "npm" : "8736764712",
        "list_nilai" : [
        "A",
        "B",
        "A+"
        ]
    },

    {
        "nama" : "ELSA",
        "npm" : "823874263",
        "list_nilai" : [
        "A",
        "B",
        "B+"
        ]
    }
]

console.log(data[0].npm);
console.log(data[1].npm);
console.log(data[1].nama);
console.log(data[1].list_nilai);

//.......................
//DOM

const heroElement = document.getElementById("hero-element")
const subheroElement = document.getElementById("subhero-element")
const clickSaya = document.getElementById('click-saya')

console.log(heroElement);
console.log(subheroElement);

heroElement.innerText = "helloooo"
subheroElement.innerHTML = "<i>CSS</i>"

clickSaya.addEventListener("click", () => {
    heroElement.innerText = "Be Real"
})

//......
//.local storageeee

const formMahasiswa = document.getElementById("form-mahasiswa")

formMahasiswa.addEventListener("submit", (event) => {
    event.preventDefault()

    const form = new FormData(formMahasiswa)
    const data = Object.fromEntries(form)

    console.log(data);

    localStorage.setItem("mahasiswa_data", JSON.stringify(data))
})