 function rejimAlmashtir() {
    const tana = document.body;
    const tugma = document.getElementById("rejimTugma");
    const holat = document.getElementById("holat");

    tana.classList.toggle("tungi-rejim");

    if (tana.classList.contains("tungi-rejim")) {
        tugma.textContent = "☀️ Kunduzgi rejimga o‘tish";
        holat.textContent = "Hozirgi rejim: Tungi";
    } else {
        tugma.textContent = "🌙 Tungi rejimga o‘tish";
        holat.textContent = "Hozirgi rejim: Kunduzgi";
    }
}
function calculate(operator) {
  const val1 = document.getElementById('num1').value;
  const val2 = document.getElementById('num2').value;
  const val3 = document.getElementById('num3').value;
  const resultElement = document.getElementById('result');

  // Barcha maydonlar to'ldirilganligini tekshirish
  if (val1 === '' || val2 === '' || val3 === '') {
    resultElement.textContent = "Barcha sonlarni kiriting!";
    resultElement.style.color = "#dc3545";
    return;
  }

  const n1 = parseFloat(val1);
  const n2 = parseFloat(val2);
  const n3 = parseFloat(val3);
  let res = 0;

  switch (operator) {
    case '+':
      res = n1 + n2 + n3;
      break;
    case '-':
      res = n1 - n2 - n3;
      break;
    case '*':
      res = n1 * n2 * n3;
      break;
    case '/':
      if (n2 === 0 || n3 === 0) {
        resultElement.textContent = "0 ga bo'lish mumkin emas!";
        resultElement.style.color = "#dc3545";
        return;
      }
      res = n1 / n2 / n3;
      break;
  }

  // Kasr sonlarni yaxlitlash (masalan, 3.333333333 -> 3.3333)
  res = Number.isInteger(res) ? res : parseFloat(res.toFixed(4));

  resultElement.style.color = "#007bff";
  resultElement.textContent = res;
}

function clearInputs() {
  document.getElementById('num1').value = '';
  document.getElementById('num2').value = '';
  document.getElementById('num3').value = '';
  
  const resultElement = document.getElementById('result');
  resultElement.textContent = '0';
  resultElement.style.color = "#007bff";
}function konvertatsiya() {
    // 1. Valyuta kurslarini o'zgaruvchilarga saqlaymiz
    const usdKurs = 12850;
    const eurKurs = 13900;
    const rubKurs = 135;

    // 2. HTML dan input va select qiymatlarini olamiz
    const summaInput = document.getElementById('miqdor').value;
    const tanlanganValyuta = document.getElementById('valyuta').value;
    const natijaElement = document.getElementById('natija');

    // Bo'sh yoki manfiy son kiritilganini tekshirish
    if (summaInput === '' || summaInput <= 0) {
        natijaElement.textContent = "To'g'ri summa kiriting!";
        natijaElement.style.color = "red";
        return;
    }

    const summa = parseFloat(summaInput);
    let hisoblanganNatija = 0;

    // 3. Select dan kelgan qiymatga (value) qarab o'zgaruvchini tanlaymiz
    if (tanlanganValyuta === 'USD') {
        hisoblanganNatija = summa / usdKurs;
    } else if (tanlanganValyuta === 'EUR') {
        hisoblanganNatija = summa / eurKurs;
    } else if (tanlanganValyuta === 'RUB') {
        hisoblanganNatija = summa / rubKurs;
    }

    // 4. Natijani 2 xona aniqlikda ekranga chiqaramiz
    natijaElement.style.color = "#28a745";
    natijaElement.textContent = hisoblanganNatija.toFixed(2) + " " + tanlanganValyuta;
}