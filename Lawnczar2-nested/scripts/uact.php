<?php 
SESSION_START();

include_once("connect_db.php");

//init vars
$sgn_u ="";
$sgn_id = "";
$sgn_pw = "";
$member_k = false;
function evalcred($cnx,$id,$u,$p){

//$sql = "SELECT ip FROM uczars WHERE id='$id' AND username='$u' AND password='$p' LIMIT 1";
$sql = "SELECT ip FROM uczars WHERE id='$id' AND username='$u' AND password='$p' LIMIT 1";
if($query = mysqli_query($cnx, $sql))
{
//echo "Made it through the query";
$numrows = mysqli_num_rows($query);
if($numrows > 0)
{
return true;
}

}

}
//if sessions or cookie variables are set or not return a value to member_k
if(isset($_SESSION["userid"]) || isset($_SESSION["username"]) || isset($_SESSION["password"]))
{
$sgn_u = preg_replace('#[^a-z0-9]#i', '', $_SESSION["username"]);
$sgn_id = preg_replace('#[^0-9]#', '', $_SESSION["userid"]);
$sgn_pw = preg_replace('#[^a-z0-9]#i', '', $_SESSION["password"]);

$member_k = evalcred($myComm,$sgn_id,$sgn_u,$sgn_pw);


}else if(isset($_COOKIE['id'])||isset($_COOKIE['pass'])||isset($_COOKIE['user'])){

$sgn_u = preg_replace('#[^a-z0-9]#i', '', $_COOKIE["user"]);
$sgn_id = preg_replace('#[^0-9]#', '', $_COOKIE["id"]);
$sgn_pw = preg_replace('#[^a-z0-9]#i', '', $_COOKIE["pass"]);

$member_k = evalcred($myComm,$sgn_id,$sgn_u,$sgn_pw);


}



//if the memeber checks out OK update last login and 
if($member_k == true){
//need to add a lastloggedin field and ip address field in to users table
$sql = "UPDATE uczars SET lastlogin=now() WHERE id='$sgn_id' LIMIT 1";
if($query = mysqli_query($myComm, $sql)){
echo "members_ok";
exit();
}
}else{
echo "there a problem";

}

?>
