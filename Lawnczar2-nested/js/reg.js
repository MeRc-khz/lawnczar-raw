//window.onload();
function login() {
    var e = _("lemail").value;
    var p = _("lpassword").value;
    var stats = _("stats");
    if (e === "" || p === "") {
        stats.innerHTML = "Please try entering your login information";
    } else {
        var findu = j_x("POST", "scripts/logreg.php", "application/x-www-form-urlencoded");
       findu.onreadystatechange = function () {
            _("loginbtn").style.display = "none";
            stats.innerHTML = "Please wait while we verify you credentials....";
            if (jxreturn(findu) === true) {
                if (findu.responseText != "checks_out") {
                    stats.innerHTML = "username or password is incorrect! " + findu.responseText;
                    _("loginbtn").style.display = "block";
                } else {
                    _("lucidlay").style.display = "none";
                    _("signlog").style.display = "none";
					_("showdial").style.display = "block";
					_("itinerary").style.display = "block";
					 _("loginbtn").style.display = "block";
					member_is_ok = true;
					//use a settimeout or setinterval call here to display dial ui for a moment before 
                }
            }  
        };
		findu.send("e=" + e + "&p=" + p);
    }
}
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
        var ajx = j_x("POST", "scripts/signup.php", "application/x-www-form-urlencoded");
        ajx.onreadystatechange = function () {
            _("createbtn").style.display = "none";
            status.innerHTML = "Please Wait...";
            if (jxreturn(ajx) === true) {
                if (ajx.responseText != "signup_success") {
                    status.innerHTML = "There was a problem creating your account" + ajx.responseText;
                    _("createbtn").style.display = "block";
                } else {
				//alert("response success");
                    //window.scrollTo(0,0);
                    //_("signupform").innerHTML = "OK "+u+", check your email inbox and junk mail box at <u>"+e+"</u> in a moment to complete the sign up process by activating your account. You will not be able to do anything on the site until you successfully activate your account.";
                    _("lucidlay").style.display = "block";
                    _("logreg").style.display = "none";
					   _("signlog").style.display = "block";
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
        var usercheck = j_x("POST", "scripts/signup.php", "application/x-www-form-urlencoded");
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
//will be moved to main function js file		
function emptyspan(arg) {
    _(arg).innerHTML = "";
}
//displays terms and conditions when link is clicked	
function openterms() {
    //this shuld call the message popup div to be created later
    _("terms").style.display = "block";
}