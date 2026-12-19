const inputEl = document.getElementById('numInput');
const convertBtn = document.getElementById('convertBtn');
const lengthResult = document.getElementById('lengthResult');
const volumeResult = document.getElementById('volumeResult');
const massResult = document.getElementById('massResult');

const baseCase = (num) => {
  // Number.isFinite() checks that the value is an actual, finite number.
  if (!Number.isFinite(num) || num < 1) {
    lengthResult.textContent = '';
    volumeResult.textContent = '';
    massResult.textContent = '';
    alert ('Input must be a number and greater than zero');
    return false;
  }

  return true;
}

const lengthConversion = (num) => {
  let meterToFeet = num * 3.28084;
  let feetToMeter = num / 3.28084;

  const result = `${num} meters = ${meterToFeet.toFixed(3)} feet | ${num} feet = ${feetToMeter.toFixed(3)} meters`;

  lengthResult.textContent = result;
}

const volumeConversion = (num) => {
  let literToGal = num * 0.264172;
  let galToLiter = num / 0.264172;

  const result = `${num} liters = ${literToGal.toFixed(3)} gallons | ${num} gallons = ${galToLiter.toFixed(3)} liters`;

  volumeResult.textContent = result;
}

const massConversion = (num) => {
  let kiloToPounds = num * 2.20462;
  let poundsToKilos = num / 2.20462;

  const result = `${num} kilos = ${kiloToPounds.toFixed(3)} pounds | ${num} pounds = ${poundsToKilos.toFixed(3)} kilos`;

  massResult.textContent = result;
}

convertBtn.addEventListener('click', () => {
  const num = Number(inputEl.value);

  if (!baseCase(num)) return;

  lengthConversion(num);
  volumeConversion(num);
  massConversion(num);
});