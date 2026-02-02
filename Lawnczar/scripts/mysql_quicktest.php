<?php 
require "connect_db.php";

if (mysqli_connect_errno()){
	echo "<h2>Failure:</h2><em>" . mysqli_connect_error() . "</em>";
	} else {
		echo "<h1>Success in database connection! Happy Hunting!</h1>";
		};
		



?>