/*
var output = '';
for (prop in i) {
  output += prop+ ': ' + i[prop]+'; ';
}
console.log(output);
/////////////////////////
JSON.stringify(obj);
*/
function fadeFx(m,b){


}
function showUp(){
if(_("canvas").style.display === "block"){
_("canvas").style.display = "none"
}else{
_("canvas").style.display = "block"
}
}
////////EMPTY ELEMENT//////////////
function emptyEl(elm) {

    _(elm).innerHTML = "";
}
///////DISPLAY AN ELEMENT//////////
function displayEl(elm1,elm2) {

    _(elm1).style.display = "block";
	_(elm2).style.display ="none";
	
}
////////dynamic Get Element By Id //////////////
function _(x){

return document.getElementById(x);

}
/////////dynamic Ajax request object ///////////////
function j_x(meth, url, type){

var jax = new XMLHttpRequest();

jax.open(meth,url, true);

jax.setRequestHeader("Content-type", type);

return jax;

}
// ajax return evaluation ///////
function jxreturn(jx){

if(jx.readyState === 4 && jx.status === 200){

return true;

}

}