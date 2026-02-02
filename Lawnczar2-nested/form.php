<?php 
// Ajax calls this NAME CHECK code to execute
if(isset($_POST["usernamecheck"])){
	include_once("scripts/connect_db.php");
	$username = preg_replace('#[^a-z0-9]#i', '', $_POST['usernamecheck']);
	$sql = "SELECT id FROM uczars WHERE username='$username' LIMIT 1";
    if($query = mysqli_query($myComm, $sql)){
    $uname_check = mysqli_num_rows($query);
	}
    if (strlen($username) < 3 || strlen($username) > 16) {
	    echo '<strong style="color:#F00;">3 - 16 characters please</strong>';
	    exit();
    }
	if (is_numeric($username[0])) {
	    echo '<strong style="color:#F00;">Usernames must begin with a letter</strong>';
	    exit();
    }
    if ($uname_check < 1) {
	    echo '<strong style="color:#009900;">' . $username . ' is OK</strong>';
	    exit();
    } else {
	    echo '<strong style="color:#F00;">' . $username . ' is taken</strong>';
	    exit();
    }
}
?>
<?php 
if(isset($_POST['u'])){
include_once("scripts/connect_db.php");
$u = preg_replace('#[^a-z0-9]#i', '',$_POST['u']);

$e = mysqli_real_escape_string($myComm, $_POST['e']);

$p = $_POST['p'];

$sql = "SELECT id FROM uczars WHERE username='$u' LIMIT 1";

if($query = mysqli_query($myComm, $sql)){
$u_check = mysqli_num_rows($query);
}

$sql = "SELECT id FROM uczars WHERE email='$e' LIMIT 1";

if($query = mysqli_query($myComm, $sql)){
$e_check = mysqli_num_rows($query);
}
$email = $e;

// FORM DATA ERROR HANDLING
if($u ==""||$e=""||$p==""){
echo "The form submission is missing values.";
exit();
}else if($u_check > 0){
echo "The username you entered is already taken";
exit();
}else if($e_check > 0){
echo "that email address is already in use on this system";
exit();
}else if(is_numeric($u[0])){
echo "username cannot begin with a number";
exit();
}else{

$p_hash = md5($p);

$sql = "INSERT INTO uczars(username,email,password,date)VALUES('$u','$email','$p_hash',now())";

$query = mysqli_query($myComm, $sql);
//insert username, id and other information into other tables
if(!file_exists("user/$u")){
mkdir("user/$u", 0755);
}
echo "signup_success";
exit();
}

exit();
}
?>
<!DOCTYPE HTML>
<html lang="en">
<head>
<meta charset="utf-8">
<script type="text/javascript" src="js/main.js">
//dynamic Get Element By Id //////////////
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

if(jx.readyState = 4 && jx.status == 200){

return true;

}

}
</script>
<script type="text/javascript">
//lens um and clense im out then send registeration info to signup.php
function signup() {
    var u = _("uname").value;
    var e = _("email").value;
    var p1 = _("pass1").value;
    var p2 = _("pass2").value;
    var status = _("status");
    if (u === "" || e === "" || p1 === "" || p2 === "") {
        status.innerHTML = "Please, complete the form with your information";
    } else if (p1 != p2) {
        status.innerHTML = "your Passwords do not match";
    } else if (_("terms").style.display == "none") {
        status.innerHTML = "Please review the terms and conditions for the site";
    } else {
        var ajx = j_x("POST", "form.php", "application/x-www-form-urlencoded");
        ajx.onreadystatechange = function () {
            _("createbtn").style.display = "none";
            status.innerHTML = "Please Wait...";
            if (jxreturn(ajx) === true) {
                if (ajx.responseText != "signup_success") {
                    status.innerHTML = "There was a problem creating your account" + ajx.responseText;
                    _("createbtn").style.display = "block";
                } else {
				alert("response success");
                    //window.scrollTo(0,0);
                    //_("signupform").innerHTML = "OK "+u+", check your email inbox and junk mail box at <u>"+e+"</u> in a moment to complete the sign up process by activating your account. You will not be able to do anything on the site until you successfully activate your account.";
                    //_("lucidlay").style.display = "none";
                    //_("logreg").style.display = "none";
                }
            }

        };
        ajx.send("u=" + u + "&e=" + e + "&p=" + p1);

    }

}
// check new username against users in the lawnczar database
function checkuser() {
    var user = _("uname").value;

    if (user !== "") {
        _("ustatus").innerHTML = 'checking...';
        var usercheck = j_x("POST", "form.php", "application/x-www-form-urlencoded");
        usercheck.onreadystatechange = function () {
            if (jxreturn(usercheck) === true) {
                _("ustatus").innerHTML = usercheck.responseText;
            }
        };
        usercheck.send("usernamecheck=" + user);
    }
}

//restricts the character allowed in the username and email fields				
function restrict(arg) {
    var field = _(arg);
    var regX = new RegExp();
    if (arg == "email") {
        rx = /[' "]/gi;
    } else if (arg == "uname") {
        rx = /[^a-z0-9]/gi;
    }
    field.value = field.value.replace(rx, "");
}
//removes html from the status div or any other tag that calls it		
function emptyspan(arg) {
    _(arg).innerHTML = "";
}
//displays terms and conditions when link is clicked	
function openterms() {
    //this shuld call the message popup div to be created later
    _("terms").style.display = "block";
}


</script>
</head>
<body>
<div id="logreg" class="logreg">
		<p>Sign Up for an account</p>
		<span id="status"></span>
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
			
		<div>
		
		<!-- terms and conditions link instead of open terms this should go to the popuP() handler div -->
		<a href="#" onclick="return false" onmousedown="openterms()">View the Terms of use</a>
		</div>
		<div id="terms" style="display:none;">
		<h3> Lawn Czar terms of use</h3>
		<p>dont lie</p>
		<p>dont cheat</p>
		<p>dont steal</p>
		</div>
		<br /> <br />
		<button id="createbtn" onclick="signup()">Create MyAccount</button>
		</form>
		</div>
		</body>
		</html>