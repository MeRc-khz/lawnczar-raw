window.addEventListener('load', initialize, false);
////////// I HATE GLOBALS /////////////////////////
var urzip = "";
var stopReq = [];
var markers = [];
var pinpoint = [];
var winfo = [];
var czarmap;
var directionsService;
var data;
var addy = [];
//var loca = {};
//var dummy ="first crack at it";
var infow;
var rtBtn;
function initialize() {
    rtBtn = document.createElement('button');
	var btnstrg = rtBtn.toString();
	alert(btnstrg);
    var mapcanvas = _("map_canvas");
    var mapOptions = {
        disableDefaultUI: true,
        center: new google.maps.LatLng(32.7153, -117.1564),
        zoom: 14,
        mapTypeId: google.maps.MapTypeId.ROADMAP
    };
    czarmap = new google.maps.Map(mapcanvas, mapOptions);
    ///////////LET HANDLE IT///////////////////////
    _("map_canvas").style.height = screen.height;
    _("zipbutton").addEventListener("click", zip_encoder, false);
    _("btnroute").addEventListener("click", routeWay, false);
    //////////////////CZAR MAP/////////////////////////////////////////
    var directionDisplay;
    directionsService = new google.maps.DirectionsService();
    ////////////////////direction Rendering constructor ////////////////
    directionsDisplay = new google.maps.DirectionsRenderer();
    directionsDisplay.setMap(czarmap);
    ////////////////route line and line options////////////////////////////////////
    var routeOps = {
        strokeColor: '#000000',
        strokeOpacity: 1.0,
        strokeWeight: 3
    };
    ///////polyline constructor //////////////////////////
    routeLine = new google.maps.Polyline(routeOps);
    routeLine.setMap(czarmap);
    //
    geocoder = new google.maps.Geocoder();
    ///////////////Take zipcode from form and moves map////  
	var routeBtn = new routeButton(rtBtn, czarmap);
}
//////////////encodes zip code entered at the splach screen///////////
function zip_encoder() {
    _("canvas").style.display = "block";
    _("lucidlay").style.display = "block";
    _("zipdiv").style.display = "none";

    urzip = _("zipput").value;

    geocoder.geocode({
        'address': urzip
    }, function (results, status) {
        if (status == google.maps.GeocoderStatus.OK) {
            urzip = results[0].geometry.location;
            console.log(results[0].geometry.bounds);
            console.log(urzip);
            //
            czarmap.setCenter(urzip);
        } else {
            console.log('you got problems: ' + status);
        }
    });
    hr_pins();
    pencode();
}
///////call for addresses and JSON encode addresses and push into an array////    
function hr_pins() {
    _("zipbutton").style.display = "none";
    _("btnroute").style.display = "block";
    _("itinerary").style.display = "block";

    var reqCall = new XMLHttpRequest();

    reqCall.open("GET", "scripts/czmap_data.php", false);

    reqCall.setRequestHeader("Content-Type", "application/json");

    reqCall.onreadystatechange = function () {
        if (reqCall.readyState == 4 && reqCall.status == 200) {
            if (reqCall.responseText) {
                pinpoint = [];
               data = JSON.parse(reqCall.responseText);
                for (var obj in data) {
                    pinpoint.push(data[obj].address + " " + data[obj].city + ", " + data[obj].state + " " + data[obj].zip);
					winfo.push(createObj("title",data[obj].name,"info",data[obj].infoz));
                }
            }
        }
    };
    reqCall.send(null);
}
///////////////create a JSON Object function/////////////////////////////////
function createObj(name1,val1,name2,val2){
var jstr = '{"'+name1+'":"'+val1+'","'+name2+'":"'+val2+'"}';
return JSON.parse(jstr);
}
////////geoencode pinpoint array into map api location objects///////////////
function pencode() {
    czarmap.setZoom(10);
    //czarmap.setCenter(urzip);
    for (var i = 0; i < pinpoint.length; i++) {

        geocoder.geocode({
            'address': pinpoint[i]
        }, function (results, status) {
            if (status == google.maps.GeocoderStatus.OK) {
                addy.push(results[0]);

                if (addy.length >= pinpoint.length) {
                    makemark(addy);
                }
            } else {
                console.log('Ajax problems: ' + status);
            }
        });
    }
}
////drops markers on the map and makes click event handler for routes//////////
function makemark(loc) {
    for (var i = 0; i < loc.length; i++) {
        var marker = new google.maps.Marker({
            position: loc[i].geometry.location,
            map: czarmap,
            title: loc[i].geometry.location.toString()
        });
infoPane(marker, i);
    }
}
////////////creates polyline between to points on the map///////////////////
function infoPane(marker,i) {


//pass array winfo i argument
var infohtml = "<h1>"+winfo[i].title+"</h1>";
infohtml += "<button id='addbutton'>Add</button>";
//var infohtml ="<button onclick =function(event){alert('qq')}>this button</button>";
infohtml += "<p>"+winfo[i].info+"</p>";
	//////////////////////infowindow object/////////////////////////////////
    var infow = new google.maps.InfoWindow({
	
            content: infohtml,
			maxWidth: 400
        });
		google.maps.event.addListener(marker, 'click', function() {
		//infow.setContent(dummy);
         infow.open(czarmap,marker);
		 infow.getPosition();
        });
        }
		
		
		
		function routeButton(tripBtn, map) {
  tripBtn.innerHTML = '<b>Add Route</b>'
  // Setup click-event listener: simply set the map to London
  google.maps.event.addDomListener(tripBtn, 'click', function() {
    map.setCenter(london)
  });
}
/////////////////pushs marker latLng into routeLine maps object/////////////
function makeRoute(i) {
var llarg =i;
var output = '';
for (prop in llarg) {
  output += prop+ ': ' + i[prop]+'; ';
}
//alert(output);
console.log(output);
    /*var poi = routeLine.getPath();
    poi.push(i.latLng);
    stopReq.push({
        location: i.latLng,
        stopover: true
    });
*/
}
///////////converts polylines from map to directions///////////////////
function routeWay() {
    routeLine.setVisible(false);
    for (var i = 0; i < markers.length; i++) {
        markers[i].setVisible(false);
    }
    var start = stopReq[0].location;
    var end = stopReq[stopReq.length - 1].location;
    console.log(stopReq);
    var requestor = {
        origin: start,
        destination: end,
        waypoints: stopReq,
        optimizeWaypoints: true,
        travelMode: google.maps.DirectionsTravelMode.DRIVING
    };
    directionsService.route(requestor, function (response, status) {
        if (status == google.maps.DirectionsStatus.OK) {
            directionsDisplay.setDirections(response);
        }
    });
}