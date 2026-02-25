const request = require("request")

const geocode = (address, callback) => {
    const token = "pk.eyJ1IjoicmFobWFlcmFreTEyIiwiYSI6ImNtbTJmNnJqbzA0eWcyd3NkMnQxd2loNDIifQ.HctfuS2k9PUZ7DAu4R93WA"
    const url = "https://api.mapbox.com/search/geocode/v6/forward?q=" + encodeURIComponent(address) + "&access_token=" + token + "&limit=1"

    request({ url, json: true }, (error, response) => {
        if (error) {
            callback("Unable to connect to geocode service", undefined) 
        } else if (response.body.message) {
            callback(response.body.message, undefined) 
        } else if (!response.body.features || response.body.features.length === 0) {
            callback("Unable to find location. Try another search.", undefined) 
        } else {
            callback(undefined, {
                longitude: response.body.features[0].geometry.coordinates[0],
                latitude: response.body.features[0].geometry.coordinates[1],
                location: response.body.features[0].properties.full_address
            })
        }
    })
}

module.exports = geocode