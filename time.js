function updateTime() {
  let now = new Date();

  let days = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
  let day = days[now.getDay()];

  let month = now.getMonth() + 1;

  let date = now.getDate();

  let year = now.getFullYear();

  let hours = now.getHours();
  let minutes = now.getMinutes();
  let seconds = now.getSeconds();

  if (minutes < 10) minutes = "0" + minutes;
  if (seconds < 10) seconds = "0" + seconds;

  console.log(
    day + " | " + date + "/" + month + "/" + year +
    " | " + hours + ":" + minutes + ":" + seconds
  )+InnerHtml;
  
}

setInterval(updateTime, 1000);
