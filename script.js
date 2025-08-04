//Scripts del calendario, por Amircode, Yo

//Fecha actual de hoy transformada a formato Español/Látino
let actualDate = new Date().toLocaleString("es-es", {
  day: "2-digit",
  month: "2-digit",
  year: "numeric",
});
//Fecha seleccionada actual, por defecto la fecha de hoy
let currentDate = actualDate;

//Lista de meses
let months = [
  "Enero",
  "Febrero",
  "Marzo",
  "Abril",
  "Mayo",
  "Junio",
  "Julio",
  "Agosto",
  "Septiembre",
  "Octubre",
  "Noviembre",
  "Diciembre",
];

//lista de indice de meses con treinta y un dias
let thirty_one_months = [0, 2, 4, 6, 7, 9, 11];

//Elementos HTML
let calendarHead = document.getElementById("head-calendar-text");
let calendarNext = document.getElementById("head-calendar-next");
let calendarPrev = document.getElementById("head-calendar-prev");
let clendarDaysContainer = document.getElementById("days");

let calendarInp = document.getElementById("calendarInp");

//Actualizar texto de cabezera del calendario
const updateHeadCalendar = (date) => {
  //Destructuring
  let [_, month, year] = date.split("/");
  //Aqui rellena el head-calendar en base al array de meses
  calendarHead.textContent = `${months[month - 1]} ${year}`;
  //Ejecuta el relleno de dias para actualizacion completa
  fillDays();
};
//Si es año bisiesto, por si no se entiende
const isLeapYear = (year) =>
  (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
// /\
// | Esta funcion flecha verifica si el sobrante de la division anio / 4
//   Es igual a 0, y tambien si anion / 100 NO sea igual a 0, y despues
//   De que estas dos se cumplan, verifica si el resultado de las opera-
//   ciones anteriores es verdader y si no, verifica que el resultado
//   del sobrante al divividir anio / 400 sea 0

//Rellenar los dias

const fillDays = () => {
  clendarDaysContainer.innerHTML = "";
  let [_, month, year] = currentDate.split("/");

  let daysArray = Array.from(
    {
      //Esta condicion de operador ternario verifica,1. Si el mes es febrero, si lo es, con la funcion isLeapYear, verifica si
      length://el anio es bisiesto, si es bisiesto, entonces este mes tendra 29 dias, sino 28, y si el mes no es febrero
        month == 2 
          ? isLeapYear(parseInt(year))
            ? 29
            : 28
          : thirty_one_months.includes(parseInt(month) - 1) //Verificara si el Array de meses don trinta y un dias tiene el mes actual
          ? 31 //Si es si, dira treinta y uno, si es no, dira treinta
          : 30,
    },
    (_, i) => i + 1 //Funcion de incremento
  );
  //Creacion de elementos divs para separarlos en el grid
  daysArray.forEach((day) => {
    let dayDivElement = document.createElement("div");
    dayDivElement.textContent = day;
    clendarDaysContainer.appendChild(dayDivElement);
  });
};
//Actualizar calendario
updateHeadCalendar(currentDate);

//Event listeners de los botones
//Adelanta un mes
calendarNext.onclick = () => {
  let [day, month, year] = currentDate.split("/");
  month = parseInt(month);
  year = parseInt(year);
  currentDate = `${day}/${month === 12 ? "1" : month + 1}/${
    month === 12 ? year + 1 : year
  }`; //Esta condicional se encarga de hacer posible pasar de un mes a otro, a traves de distintos anios, igual en atrasar meses
  updateHeadCalendar(currentDate);
};
//Atrasa un mes
calendarPrev.onclick = () => {
  let [day, month, year] = currentDate.split("/");
  month = parseInt(month);
  year = parseInt(year);
  currentDate = `${day}/${month === 1 ? "12" : month - 1}/${
    month === 1 ? year - 1 : year
  }`;
  updateHeadCalendar(currentDate);
};
//Input del day picker, para actualizar fecha
calendarInp.addEventListener("input", (e) => {
  //Parseo de fecha
  currentDate = new Date(e.target.value).toLocaleDateString("es-es", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
  //Actualizar
  updateHeadCalendar(currentDate);
});
