let a1_button = document.querySelector("#click1")
let a1 = document.querySelector(".animate1")
let a1_text = document.querySelector("#text1")
let a1_1_text = document.querySelector("#text1_1")
let bool1 = true
a1_button.addEventListener("click", function() {
   if(bool1) {
      a1.style.height = "330px"
      a1_text.style.visibility = "visible"
      a1_1_text.style.visibility = "visible"
      a1_text.style.opacity = "1"
      a1_1_text.style.opacity = "1"
      bool1 = false
      a1_text.style.transition = "all 1s ease-in-out"
      a1_1_text.style.transition = "all 1s ease-in-out"
   }
   else{
      a1.style.height = "190px"
      a1_text.style.visibility = "hidden"
      a1_1_text.style.visibility = "hidden"
      a1_text.style.opacity = "0"
      a1_1_text.style.opacity = "0"
      a1_text.style.transition = "all 0.3s ease-in-out"
      a1_1_text.style.transition = "all 0.3s ease-in-out"
      bool1 = true
   }
})
    
let a2_button = document.querySelector("#click2")
let a2 = document.querySelector(".animate2")
let a2_text = document.querySelector("#text2")
let bool2 = true
a2_button.addEventListener("click", function() {
   if(bool2) {
      a2.style.height = "410px"
      a2_text.style.visibility = "visible"
      a2_text.style.opacity = "1"
      bool2 = false
      a2_text.style.transition = "all 1.5s ease-in-out"
   }
   else{
      a2.style.height = "240px"
      a2_text.style.visibility = "hidden"
      a2_text.style.opacity = "0"
      a2_text.style.transition = "all 0.2s ease-in-out"
      bool2 = true
   }
})

let a3_button = document.querySelector("#click3")
let a3 = document.querySelector(".animate3")
let a3_text = document.querySelector("#text3")
let bool3 = true
a3_button.addEventListener("click", function() {
   if(bool3) {
      a3.style.height = "410px"
      a3_text.style.visibility = "visible"
      a3_text.style.opacity = "1"
      bool3 = false
      a3_text.style.transition = "all 1.5s ease-in-out"
   }
   else{
      a3.style.height = "240px"
      a3_text.style.visibility = "hidden"
      a3_text.style.opacity = "0"
      a3_text.style.transition = "all 0.2s ease-in-out"
      bool3 = true
   }
})

let my_burger_baton = document.querySelector('#my_burger_baton')
let header = document.querySelector('.header')
my_burger_baton.addEventListener('click', function(){
   header.classList.toggle('open')
})

let cardAll = document.querySelectorAll(".card")
let front = document.querySelectorAll(".front")
let back = document.querySelectorAll(".back")
if (cardAll) {
    cardAll.forEach((cardAll, index) => {
        let bool = false
        cardAll.addEventListener("click", function () {
            bool = !bool
            front.forEach((fItem, fIndex) => {
                if (index == fIndex) {
                    if (bool) {
                        fItem.style.transform =
                            "perspective(900px) rotateY(-180deg)"
                        fItem.style.zIndex = -10
                    } else {
                        fItem.style.transform =
                            "perspective(900px) rotateY(0deg)"
                        fItem.style.zIndex = 10;
                    }
                }
            })
            back.forEach((bItem, bIndex) => {
                if (index == bIndex) {
                    if (bool) {
                        bItem.style.transform =
                            "perspective(900px) rotateY(0deg)"
                        bItem.style.zIndex = 10;
                    } else {
                        bItem.style.transform =
                            "perspective(900px) rotateY(180deg)"
                        bItem.style.zIndex = -10;
                    }
                }
            })
        })
    })
}

const CURRENCY_CODE = [
      'USD',
      'EUR',
      'RUB'
];
   
let i = 0;
   
const renderContent = (response) => {
      const {data} = response;
      let content = document.getElementById('valut').innerHTML;
      Object.keys(data.data).map((currencyCode) => {
         content += `<tr>
                  <td>${CURRENCY_CODE[i]}</td>
                  <td>${data.data[currencyCode].toFixed(3)}</td>
                  </tr>`;
                  i++;
      });
      document.getElementById('valut').innerHTML = content;
   };
   
Promise.all([
      axios
         .get(`https://api.freecurrencyapi.com/v1/latest?apikey=KhJOTC7uwXUczHJS87daLH5Gm3lHOkfXFf2bQCD6&base_currency=${CURRENCY_CODE[0]}&currencies=${CURRENCY_CODE[2]}`),
      axios
        .get(`https://api.freecurrencyapi.com/v1/latest?apikey=KhJOTC7uwXUczHJS87daLH5Gm3lHOkfXFf2bQCD6&base_currency=${CURRENCY_CODE[1]}&currencies=${CURRENCY_CODE[2]}`),
      ])
        .then((values) => values.forEach(renderContent));
