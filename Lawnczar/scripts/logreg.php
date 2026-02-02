<?php
SESSION_START(); 
//logreg.php
if(isset($_POST['e'])){
//include db connection script
include_once("connect_db.php");
//lens it out and clense it
$e = mysqli_real_escape_string($myComm, $_POST['e']);
$p = md5($_POST['p']);
$ip = preg_replace('#[^0-9.]#', '', getenv('REMOTE_ADDR'));

//form validation
if($e==""||$p==""){
echo "Your login information is missing.";
exit();
}else{
//query database for user
//still need to add activation coding
$sql = "SELECT id, username, password FROM uczars WHERE email ='$e' LIMIT 1";
if($query = mysqli_query($myComm, $sql)){

//$u_check = mysqli_num_rows($query);
$row = mysqli_fetch_row($query);
$db_id = $row[0];
$db_username = $row[1];
$db_pass = $row[2];
if($p != $db_pass){
echo "Login_fail";
exit();
}else{

// add these values to the session and create a cookies 
$_SESSION["userid"] = $db_id;
$_SESSION["username"] = $db_username;
$_SESSION["password"] = $db_pass;
///create the cookie file
setcookie("id", $db_id, strtotime( '+30 days' ), "/", "", "", TRUE);
setcookie("user", $db_username, strtotime( '+30 days' ), "/", "", "", TRUE);
setcookie("pass", $db_pass, strtotime( '+30 days' ), "/", "", "", TRUE);


//set IP address in the db
$sql = "UPDATE uczars SET ip='$ip', lastlogin=now() WHERE username='$db_username' LIMIT 1";

if($query = mysqli_query($myComm, $sql)){
echo "checks_out";
exit();
}

}
exit();
}
}
}else{
echo "login information is incorrect";
exit();
}
?>
