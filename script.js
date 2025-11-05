async function fetchWeather() {
  // Pegando os elementos do html e transformando-os em uma variável
  let searchInput = document.getElementById("search").value; // Caixa de pesquisa
  const weatherDataSection = document.getElementById("weather-data"); // Div de resultados
  const apiKey = "514312ebca8757e8b6f7cdd6d15a4f3b"; // Minha chave API 

  // Verifica se o campo de busca está vazio
  if (searchInput === "") {
    weatherDataSection.style.display = "block";
    weatherDataSection.innerHTML = `
    <div>
      <h2>Campo Vazio!</h2>
      <p>Por favor, digite o nome de uma <u>cidade</u>.</p>
    </div>
    `;
    return;
  }

  // Função interna para buscar Longitude e Latitude
  async function getLonAndLat() {
    const geocodeURL = `https://api.openweathermap.org/geo/1.0/direct?q=${searchInput}&limit=1&appid=${apiKey}`;
    
    const response = await fetch(geocodeURL);
    if (!response.ok) {
      console.log("Erro na resposta da API de geolocalização: ", response.status);
      return null;
    }
    
    const data = await response.json();

    if (data.length === 0) {
      console.log("Cidade não encontrada.");
      weatherDataSection.style.display = "block";
      weatherDataSection.innerHTML = `
      <div>
        <h2>Cidade não encontrada: "${searchInput}"</h2>
        <p>Tente novamente com um nome de cidade válido.</p>
      </div>
      `;
      return null; // Retorna null para indicar que não encontrou
    } else {
      return data[0]; // Retorna o objeto com lon e lat
    }
  }

  // Função interna para buscar os dados do clima
  async function getWeatherData(lon, lat) {
    const weatherURL = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric&lang=pt_br`;

    const response = await fetch(weatherURL);
    if (!response.ok) {
      console.log("Erro na resposta da API do clima: ", response.status);
      return;
    }

    const data = await response.json();

    weatherDataSection.innerHTML = `
      <img src="https://openweathermap.org/img/wn/${data.weather[0].icon}.png" alt="${data.weather[0].description}" width="100" />
      <div>
        <h2>${data.name}</h2>
        <p><strong>Temperatura:</strong> ${Math.round(data.main.temp)}°C</p>
        <p><strong>Descrição:</strong> ${data.weather[0].description}</p>
      </div>
      `;
    
    weatherDataSection.style.display = "flex";
  }
  
  // Tenta pegar os dados geográficos
  const geocodeData = await getLonAndLat();

  // Verifica se os dados foram encontrados antes de usá-los
  if (geocodeData) {
    // Se foram encontrados, busca os dados do clima
    getWeatherData(geocodeData.lon, geocodeData.lat);
  }

  // Limpa o campo de busca para o usuário
  document.getElementById("search").value = "";
}