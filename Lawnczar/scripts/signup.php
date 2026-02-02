<?php 
// Ajax calls this NAME CHECK code to execute
if(isset($_POST["usernamecheck"])){
	include_once("connect_db.php");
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
if(isset($_POST["u"])){
include_once("connect_db.php");
$u = preg_replace('#[^a-z0-9]#i', '',$_POST['u']);
$e = mysqli_real_escape_string($myComm, $_POST['e']);

$p = $_POST['p'];
$sql = "SELECT id FROM uczars WHERE username ='$u' LIMIT 1";
if($query = mysqli_query($myComm, $sql)){
$u_check = mysqli_num_rows($query);
}
$sql = "SELECT id FROM uczars WHERE email ='$e' LIMIT 1";
if($query = mysqli_query($myComm, $sql)){
$e_check = mysqli_num_rows($query);
}

$email = $e;

// FORM DATA ERROR HANDLING
if($u ==""||$e==""||$p==""){
echo "The form submission is missing values.";
exit();
}else if($u_check > 0){
echo "The username you entered is already taken";
exit();
}else if($e_check > 0){
echo "that email address is already in use on this system";
exit();
}else if(is_numeric($u[0])){
echo 'username cannot begin with a number';
exit();
}else{
$p_hash = md5($p);
$sql = "INSERT INTO uczars (username,email,password,date)VALUES('$u','$email','$p_hash',now())";
$query = mysqli_query($myComm, $sql);
//insert username, id and other information into other tables
if(!file_exists("../user/$u")){
mkdir("../user/$u", 0755);
}
echo "signup_success";
exit();
}

exit();
}
?>