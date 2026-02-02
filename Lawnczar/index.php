<?PHP
SESSION_START();
if(isset($_SESSION['username'])){
$us = $_SESSION['username'];
}
?>
<!DOCTYPE HTML>
<html lang="en">
   <!--begin of the head sextion --> 
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, user-scalable=yes"/>
        <title>Lawn Czar</title>
        <link rel="stylesheet" title="lawnczar styles" href="css/lawn.css" media="screen">
        <script type="text/javascript" src="https://maps.googleapis.com/maps/api/js?key=AIzaSyBSQ_lEToEfCqYF8a3_vmyaiSoj9fAXiXc&sensor=true"></script>
        <script type="text/javascript" src="js/dialui.js"></script>
        <script type="text/javascript" src="js/gmap.js"></script>
		<script type="text/javascript" src="js/mymain.js"></script>
		<script type="text/javascript" src="js/reg.js"></script>
    </head>
  <!-- begin of the body section -->  
    <body>
	<!-- ///////////////////////dimmed over lay for transitional content/////////////////// -->
        <div class="lucidlay" id="lucidlay"></div>
		<!--////////////////////////////////////////////////////////////////////////////-->
		<div id="d-panel" ></div>
		<!-- //////////////////////////////////zip div and zip entry code form ///////////////////////////////-->
        <div class="zipdiv" id="zipdiv">
		
            <form class="zipform" id="zipform">
                
<h1>Lawn Czar</h1><span id="message"><?php echo $us; ?></span>
<div>Enter your Zip Code to get Started!</div>
                <input id="zipput" type="text" name="zipcode" value="91977">
				<!--create dynamic event listener for these buttons-->
                <input id="zipbutton" type="button" name="submitzip" value="Lawn Czar">
            </form>
        </div>
	<!--///////////////////////////////////////////////////////////////////////////////////////////////-->
	
		<!--/////////////////////login form and forgotten password and registration links//////////////// -->
		<div id="signlog" class="signlog">
		<p>Lawn Czar login</p>
		<form name="lawnczar login" id="signin" class="zipform" onsubmit="return false;">
		<div>E-mail: </div>
		<input id="lemail" type="text" onkeyup="restrict('email')" >
		<div>Password: </div>
		<input id="lpassword" type="password" >
		<button id="loginbtn" onclick="login()">Login</button>
		<span id="stats"></span>
		<div>	
		<a href="#" onclick="return false" onmousedown="displayEl('logreg','signlog')">Create An Account</a>
		<a href="#" onclick="return false" onmousedown="displayEl()">Forgot Password</a>
		</div>
		</form>
		</div>
<!--//////////////////////////////////////////////////////////////////////////////////////////////////-->

		<!-- //////////////////////////registeration form and div ///////////////////////////////////////////-->
		<div id="logreg" class="logreg">
		<p>Sign Up for a new account</p>
		<form name="lawn signup" id="signform" class="zipform" onsubmit="return false;">
		<div> Username: </div>
		<input id="uname" type="text" onblur="checkuser()" onkeyup="restrict('uname')" maxlength="16">
		<span id="ustatus"></span>
		<div>Email Address: </div>
		<input id="email" type="text" onfocus="emptyspan('status')" onkeyup="restrict('email')" maxlength="88">
		<div>Create Password:</div>
		<input id="pass1" type="password" onfocus="emptyspan('status')" maxlength="16">
		<div>Confirm Password:</div>
		<input id="pass2" type="password" onfocus="emptyspan('status')" maxlength="16">
		
		<!-- terms and conditions link instead of open terms this should go to the popuP() handler div -->
		<div><a href="#" onclick="return false" onmousedown="openterms()">View the Terms of use</a></div>
		
		<!--///Terms and conditions div///-->
		<div id="terms" style="display:none;">
		<h3> Lawn Czar terms of use</h3>
		<p>dont lie</p>
		<p>dont cheat</p>
		<p>dont steal</p>
		</div>
		<br />
		<!-- button to send registration-->
		<button id="createbtn" onclick="signup()">Create MyAccount</button>
		<!--status and echo messages span -->
		<span id="status"></span>
		</form>
		</div>
		<!--///////////////////////////////////////////////////////////////////////////////////////-->
		
  
	
<!--/////////////////////////////the canvas tag for Dial navigation /////////////////////////////////////-->		
        <canvas id="canvas" width="1440" height="880">!supported</canvas>
	<!--///////////////////////////////////////////////////////////////////////////////////////////////-->
	
<!--///////////////////////////// map div for rendering canvas////////////////////////////////////////// -->		
        <div id="map_canvas" style="width:100%; height:100%"></div>
<!--///////////////////////////////////////////////////////////////////////////////////////////////////-->
		
 <!-- Get Points button and div (to be removed)<div class="ctrcvs" id="ctrcvs"><button id="button">GET POINTS</button></div> -->
		
 <!-- the make route button and div (to be removed) -->
        <div class="itinerary" id="itinerary">
            <button type="button" id="showdial">Show Menu</button>
        </div>
		
<!-- end tags -->		
    </body>
</html>