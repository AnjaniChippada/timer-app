function updateClock() {
  const now = new Date();

  let hours = now.getHours();
  let minutes = now.getMinutes();
  let seconds = now.getSeconds();

  let ampm = hours >= 12 ? "PM" : "AM";

  hours = hours % 12;
  hours = hours ? hours : 12;

  hours = String(hours).padStart(2, '0');
  minutes = String(minutes).padStart(2, '0');
  seconds = String(seconds).padStart(2, '0');

  const timeString = `${hours}:${minutes}:${seconds} ${ampm}`;

  const date = `${now.getMonth() + 1}/${now.getDate()}/${now.getFullYear()}`;

  const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  const day = days[now.getDay()];

  document.getElementById("time").textContent = timeString;
  document.getElementById("date").textContent = date;
  document.getElementById("day").textContent = day;
}

setInterval(updateClock, 1000);
updateClock();  