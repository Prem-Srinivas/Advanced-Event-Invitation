    const eventDate = new Date("October 15, 2024 09:00:00").getTime();
    const countdown = () => {
      const now = new Date().getTime();
      const distance = eventDate - now;
      const days = Math.floor(distance / (1000 * 60 * 60 * 24));
      const hours = Math.floor(
        (distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
      );
      const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((distance % (1000 * 60)) / 1000);
      document.getElementById("days").innerText = days.toString().padStart(2, "0");
      document.getElementById("hours").innerText = hours.toString().padStart(2, "0");
      document.getElementById("minutes").innerText = minutes
        .toString()
        .padStart(2, "0");
      document.getElementById("seconds").innerText = seconds
        .toString()
        .padStart(2, "0");
      if (distance < 0) {
        clearInterval(interval);
        document.querySelector(".countdown").innerHTML = "<h3>Event Started!</h3>";
      }
    };
    const interval = setInterval(countdown, 1000);
