<?php
header("Content-Type: application/json");
require_once("connect_db.php");
$i = 0;
$markerData = '{';

$sqlSelect = "SELECT name,street,city,state,zip,infoz FROM czpersist WHERE state = 'california' LIMIT 8";


$query = mysqli_query($myComm,$sqlSelect) or die (mysqli_error());

while($rows = mysqli_fetch_array($query)){
$i++;

$name = $rows["name"];
$street = $rows["street"];
$city = $rows["city"];
$state = $rows["state"];
$zip = $rows["zip"];
$infoz = $rows["infoz"];
$markerData .='"pin'.$i.'":{"name":"'.$name.'","address":"'.$street.'","city":"'.$city.'","state":"'.$state.'","zip":"'.$zip.'","infoz":"'.$infoz.'"},';
}
$markerData = chop($markerData, ",");
$markerData .= '}';
echo $markerData;
//this is it
?>
