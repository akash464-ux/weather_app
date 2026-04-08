let isOn = false;

document.addEventListener("DOMContentLoaded", () => {

    // LOGIN
    const lamp = document.querySelector(".lamp");
    const login = document.querySelector(".login");

    if (lamp && login) {
        lamp.addEventListener("click", () => {
            isOn = !isOn;

            if (isOn) {
                document.body.classList.add("on");
                login.classList.add("show");
            } else {
                document.body.classList.remove("on");
                login.classList.remove("show");
            }
        });
    }

    // DASHBOARD
    const timeEl = document.getElementById("time");

    if (timeEl) {

        function updateClock() {
            const now = new Date();

            let h = now.getHours().toString().padStart(2, "0");
            let m = now.getMinutes().toString().padStart(2, "0");
            let s = now.getSeconds().toString().padStart(2, "0");

            document.getElementById("time").innerText = `${h}:${m}:${s}`;
            document.getElementById("date").innerText = now.toDateString();
        }

        updateClock();
        setInterval(updateClock, 1000);

        function getWeather(lat, lon) {
            fetch(`https://wttr.in/${lat},${lon}?format=j1`)
                .then(res => res.json())
                .then(data => {
                    const temp = data.current_condition[0].temp_C;
                    const desc = data.current_condition[0].weatherDesc[0].value;

                    document.getElementById("weather").innerHTML = `
                        <h2>${temp}°C</h2>
                        <p>${desc}</p>
                    `;

                    // dynamic background
                    if (temp > 30) {
                        document.body.style.background =
                            "linear-gradient(to right,#ff7e5f,#feb47b)";
                    } else if (temp < 20) {
                        document.body.style.background =
                            "linear-gradient(to right,#00c6ff,#0072ff)";
                    }
                });
        }

        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(pos => {
                getWeather(pos.coords.latitude, pos.coords.longitude);
            });
        }
    }
});

// LOGIN
function login() {
    window.location.href = "dashboard.html";
}