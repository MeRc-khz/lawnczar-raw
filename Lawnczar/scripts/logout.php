<?PHP 
SESSION_START();
$_SESSION = array();

if(isset($_COOKIE['id']) || isset($_COOKIE['user']) || isset($_COOKIE['pass'])){
setcookie("id", $db_id, strtotime( '-5 days' ), "/");
setcookie("user", $db_username, strtotime( '-5 days' ), "/");
setcookie("pass", $db_pass, strtotime( '-5 days' ), "/");

}
SESSION_DESTROY();

if(isset($_SESSION['username'])){
echo "There was a problem with the logout....";
}else{
header("location: http://www.lawnczar.com");
exit();
}

?>