const apiURL = 'https://api.open-meteo.com/v1/forecast?latitude=19.4326&longitude=-99.1332&current=temperature_2m,relative_humidity_2m,wind_speed_10m&hourly=temperature_2m,precipitation_probability&timezone=America/Mexico_City'


async function myFunctions(params) {
  try{
    const response = await fetch(apiURL)
    if(!response.ok) {
      throw new Error( 'error: ' + response.status)
    }
    const data = await response.json()
    console.log('temperature: ', data.current_weather.temperature)
  } 
  catch(error) {
    console.log(error)
  }
  finally{
    isLoading = false
  }

}
myFunctions()
console.log('C')//Despues de la funcion, teoricamente