async function getWeather() {

    const city = document.getElementById("cityInput").value.trim();
    const result = document.getElementById("weatherResult");

    if(city === ""){
        alert("Please enter a city name!");
        return;
    }

    const apiKey = "eacead8200c59f534d8eedcdeb12ff15";

    const url =
    `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    try{

        const response = await fetch(url);
        const data = await response.json();

        if(data.cod !== 200){
            result.innerHTML = "<p>City not found!</p>";
            return;
        }
        if(data.cod !== 200){
    result.innerHTML = `<p>${data.message}</p>`;
    return;
}

        result.innerHTML = `
            <div class="weather-card">
                <h3>${data.name}</h3>
                <p><strong>Temperature:</strong> ${data.main.temp} °C</p>
            
            </div>
        `;

    } catch(error){
        result.innerHTML = "<p>Something went wrong!</p>";
    }
}