window.addEventListener('load', initialize, false);
//
////////// I HATE GLOBALS /////////////////////////
var urzip = "";
var stopReq = [];
var pinpoint = [];
var czarmap;
var directionsService;
var data;
var member_is_ok = false;
var addy = [];
var winfo = [];
var loca = {};
var rArray;
var urArea;
var gmLatLng;
function initialize() {
_("d-panel").addEventListener('mouseover', panel, false);
_("showdial").addEventListener('click', showUp, false);
var userValid = j_x("POST", "scripts/uact.php", "application/x-www-form-urlencoded");
userValid.onreadystatechange = function(){
if(jxreturn(userValid)===true){
if(userValid.responseText!="members_ok"){
//alert("member is not logged in");
_("lucidlay").style.display = "block";
_("canvas").style.display = "none";
 _("showdial").style.display = "none";
    _("itinerary").style.display = "none";
member_is_ok = false;
}else{
//alert("member is signed in and checks out");
member_is_ok = true;
_("lucidlay").style.display = "none";
_("canvas").style.display = "none";
//stopping the map from moving on touch if button or div is not set to none in css
_("showdial").style.display = "block";
    _("itinerary").style.display = "block";
}

}
};
userValid.send(null);

    var mapcanvas = _("map_canvas");
    var mapOptions = {
        disableDefaultUI: false,
        center: new google.maps.LatLng(32.7153, -117.1564),
        zoom: 14,
        mapTypeId: google.maps.MapTypeId.ROADMAP
    };

    czarmap = new google.maps.Map(mapcanvas, mapOptions);

    ///////////LET HANDLE IT///////////////////////
    _("map_canvas").style.height = screen.height;
    _("zipbutton").addEventListener("click", zip_encoder, false);
    //_("btnroute").addEventListener("click", routeWay, false);
    //////////////////CZAR MAP/////////////////////////////////////////
    var directionDisplay;
    directionsService = new google.maps.DirectionsService();

    ////////////////////direction Rendering constructor ////////////////
	//create options var for direction renderer add setmap,setpanl,infowindow as props
    directionsDisplay = new google.maps.DirectionsRenderer();
    directionsDisplay.setMap(czarmap);
	directionsDisplay.setPanel(_("d-panel"));
    ////////////////route line and line options////////////////////////////////////
    rArray = new google.maps.MVCArray();
	urArea = new google.maps.LatLngBounds();
	//set Path to rArray
	var routeOps = {
	geodesic: true,
	path: rArray,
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
}
//use hit test to fade or slide d-panel off screen
function panel(e){
 _("d-panel").style.display = "none";
console.log("direction div panel: "+tru);
//var tru = hitBox(mCoord, e);
//alert(tru);
//alert(e.pageX);
var output = '';
for (prop in tru) {
//if(typeof tru[prop] === "number"){
  output += prop+ ': ' + e[prop]+'; ';
  //}
}
console.log(output);
}
function uRhere(){
if(!navigator.geolocation){
// send a message to the message div when it becomes available
alert("Geolocation is not available on this device");
}else{
alert(typeof navigator.geolocation);
navigator.geolocation.getCurrentPosition(function(mii){
//urMark(gpslat,gpslng)
urMark(mii.coords.latitude,mii.coords.longitude);

});
}

}
function zip_encoder() {
    if(member_is_ok === false){
	_("canvas").style.display = "block";
	}
    _("zipdiv").style.display = "none";

    urzip = _("zipput").value;

    geocoder.geocode({
        'address': urzip
    }, function (results, status) {
        if (status == google.maps.GeocoderStatus.OK) {
            urzip = results[0].geometry.location;
            //console.log(results[0].geometry.bounds);
            //console.log(urzip);
            //
			urArea.extend(urzip);
            czarmap.setCenter(urzip);
			uRhere();
        } else {
            console.log('you got problems: ' + status);
        }
    });
    hr_pins();
    pencode();
}
////////////////call for addresses and JSON encode address list object received from php query and push into an array////////////////////////////    
function hr_pins() {
    _("zipbutton").style.display = "none";
   // _("showdial").style.display = "block";
   // _("itinerary").style.display = "block";

    var reqCall = new XMLHttpRequest();
//resolve multiple callbacks to onreadystatechange and change open back to async true
    reqCall.open("GET", "scripts/czmap_data.php", false);

    reqCall.setRequestHeader("Content-Type", "application/json");

    reqCall.onreadystatechange = function () {

        if (reqCall.readyState == 4 && reqCall.status == 200) {
            if (reqCall.responseText) {
                pinpoint = [];
                data = JSON.parse(reqCall.responseText);
				
				//ditch arrays and use JSON data object for address geocoding and infowindow
                for (var obj in data) {
                    pinpoint.push(data[obj].address + " " + data[obj].city + ", " + data[obj].state + " " + data[obj].zip);
                    winfo.push(createObj("title",data[obj].name,"info",data[obj].infoz));
				}
            }
        }
        //alert(pinpoint);  
    };
    reqCall.send(null);

}
//////////////////////////////////////////geoencode pinpoint array into map api location objects///////////////////////////////////
function pencode() {

    czarmap.setZoom(10);
    //czarmap.setCenter(urzip);
    for (var i = 0; i < pinpoint.length; i++) {
//slim code with data object instead of array
//use webworker for this process
//and the geocoding will be done when create
        geocoder.geocode({
            'address': pinpoint[i]
        }, function (results, status) {
            if (status == google.maps.GeocoderStatus.OK) {
			//alert(results[0]);
			console.log(results[0]);
//push results back to db, encoder should only be called for new addresses lat lng should be store on sale or vendor registration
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
function urMark(gpslat,gpslng){
gmLatLng = new google.maps.LatLng(gpslat,gpslng);
console.log(gmLatLng);
alert(gmLatLng);
urArea.extend(gmLatLng);
rArray.push(gmLatLng);
var marker = new google.maps.Marker({
position: gmLatLng,
map: czarmap,
title: 'You Are Here!'
});

}
////drops markers on the map and makes click event handler for routes//////////////////////////////////
function makemark(loc) {
var i = 0;
    for (i = 0; i < loc.length; i++) {
		marker = new google.maps.Marker({
            position: loc[i].geometry.location,
            map: czarmap,
            title: loc[i].geometry.location.toString()
        });
	//////////////////////infowindow object/////////////////////////////////
	infow = new google.maps.InfoWindow({
            content: infohtml,
			maxWidth: 300
		  });
		  
	var infohtml = "<h3>"+winfo[i].title+"</h3>";
					infohtml += "<button id='addbtn'>Add</button>";
					infohtml += "<button id='delbtn'>Delete</button>";
					infohtml += "<button id='rstbtn'>Reset</button>";
					infohtml += "<p>"+winfo[i].info+"</p>";
					
       google.maps.event.addListener(infow,'domready',function(){
	   _("addbtn").addEventListener('click',addRoute,false);
	   _("delbtn").addEventListener('click',delRoute,false);
	   _("rstbtn").addEventListener('click',rstRoute,false);
	   });
	   //on click set zoom level of map?????!!!!
		google.maps.event.addListener(marker, 'click', function(content) {
		return function(){
				infow.setContent(content);
				infow.open(czarmap,this);
				}
        }(infohtml));
		urArea.extend(loc[i].geometry.location);
	
    }
	czarmap.fitBounds(urArea);
}
function addRoute(e){
var mrkpos = e.view.infow.anchor.position;
rArray.push(mrkpos);
routeLine.setPath(rArray);
routeLine.setVisible(true);
infow.close();
czarmap.fitBounds(urArea);
}

function delRoute(e){
var mrkdata = e.view.infow.anchor.position;
rArray.forEach(function(obj,ndx){

if(obj === mrkdata){
//alert("we found a match: " + obj + " with index: " + ndx);
rArray.removeAt(ndx);
routeLine.setPath(rArray);
//set route line visible and marker z-index
routeLine.setVisible(true);
//infow.close();
}

});
infow.close();
czarmap.fitBounds(urArea);
//alert("delete button clicked " + e);
}
//
function rstRoute(e){
//erase all indexes except for urmark, rArray first index should be your location always.
rArray.clear();
alert("reset button clicked");
alert(gmLatLng);
//if statement to test empty array for reset conditions and push your location
//gmLatLng ? gmLatLng : urzip
rArray.push(gmLatLng);
}
////////////////////creates polyline between to points on the map////////////////////////////////////////
//remove ///////////////////
/*
var output = '';
for (prop in i) {
  output += prop+ ': ' + i[prop]+'; ';
}
JSON.stringify(obj);
*/
/////////////////////////////////

///////////////create a JSON Object function/////////////////////////////////
function createObj(name1,val1,name2,val2){
//use arguments array for functions to pass as many key=>value pairs
var jstr = '{"'+name1+'":"'+val1+'","'+name2+'":"'+val2+'"}';
return JSON.parse(jstr);
}
//////////////converts polylines from map to directions////////////////////////////////////////////////////
function routeWay(arr) {
//called in dial ui switch statement for interactivity
//var dirPath = google.maps.MVCArray();
var dirPath = [];
arr.forEach(function(object,index){
//alert("we found a match: " + object + " with index: " + index);
//alert(arr.getAt(index));
dirPath.push({location: arr.getAt(index), stopover: true});
});
//sets polyline object creator to false
    routeLine.setVisible(false);
    //var start = stopReq[0].location;
	//var start.location = gmLatLng;
	var start = dirPath[0].location;
	console.log("this is the begin of the: "+ start);
	//var lastAr = rArray.getLength();
	var lastAr = dirPath.length - 1;
    var end = dirPath[lastAr].location;
	console.log("this is the: " + end);
    //console.log(stopReq);
    var requestor = {
	//origin should be geolocation if avail or use zicode as start location....
	//remove first and last index from array before setting dirPath array for waypoints
        origin: start,
        destination: end,
        waypoints: dirPath,
        optimizeWaypoints: true,
        travelMode: google.maps.DirectionsTravelMode.DRIVING
    };

    directionsService.route(requestor, function (response, status) {
        if (status == google.maps.DirectionsStatus.OK) {
            directionsDisplay.setDirections(response);
			_("d-panel").style.display = "block";
        }
    });
}