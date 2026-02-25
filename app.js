const geocode = require("./data/geocode")
const forecast = require("./data/forecast")

const country = process.argv[2] 

if (!country) {
    console.log("Please provide a country name!")
} else {
    geocode(country, (error, data) => {
        if (error) {
            return console.log("Error:", error)
        }

        forecast(data.latitude, data.longitude, (error, forecastData) => {
            if (error) {
                return console.log("Error:", error)
            }
            console.log("--- Results for: " + country + " ---")
            console.log("Location  : " + data.location)
            console.log("Latitude  : " + data.latitude)
            console.log("Longitude : " + data.longitude)
            console.log("Weather   : " + forecastData.condition)
            console.log("Temp      : " + forecastData.temp + "°C")
        })
    })
}