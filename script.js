let map;
let marker;

function initMap() {

const ubicacionInicial = { lat: 19.4326, lng: -99.1332 };

map = new google.maps.Map(document.getElementById("map"), {
zoom: 15,
center: ubicacionInicial
});

marker = new google.maps.Marker({
position: ubicacionInicial,
map: map
});

/* Verificar geolocalización */

if (navigator.geolocation) {

navigator.geolocation.watchPosition(

(position) => {

const lat = position.coords.latitude;
const lng = position.coords.longitude;

const nuevaUbicacion = { lat, lng };

marker.setPosition(nuevaUbicacion);
map.setCenter(nuevaUbicacion);

document.getElementById("coords").innerText =
`Lat: ${lat.toFixed(6)}, Lng: ${lng.toFixed(6)}`;

},

(error) => {

console.error(error);

switch(error.code){

case error.PERMISSION_DENIED:
alert("Permiso de ubicación denegado");
break;

case error.POSITION_UNAVAILABLE:
alert("No se pudo determinar tu ubicación");
break;

case error.TIMEOUT:
alert("Tiempo de espera agotado para obtener ubicación");
break;

}

},

{
enableHighAccuracy: true,
timeout: 10000,
maximumAge: 0
}

);

} else {

alert("Tu navegador no soporta geolocalización");

}

}