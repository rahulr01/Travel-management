function confirmBooking() {
  const amount = Math.floor(Math.random() * 4000) + 1000;

  let popup = document.createElement("div");
  popup.innerHTML = `     <div style="
      position:fixed;
      top:50%;
      left:50%;
      transform:translate(-50%,-50%);
      background:white;
      padding:20px;
      border-radius:10px;
      box-shadow:0 10px 30px rgba(0,0,0,0.2);
      text-align:center;
    ">       <h3>Booking Confirmed!</h3>       <p>Amount to pay: ₹${amount}</p>       <p id="timer">Closing in 5s</p>     </div>
  `;

  document.body.appendChild(popup);

  let time = 5;
  let interval = setInterval(() => {
    time--;
    document.getElementById("timer").innerText = "Closing in " + time + "s";

    ```
if(time === 0){
  clearInterval(interval);
  popup.remove();
}
```;
  }, 1000);
}
