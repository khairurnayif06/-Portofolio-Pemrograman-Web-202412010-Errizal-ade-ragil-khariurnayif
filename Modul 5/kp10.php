<?php 
$level_user = "admin"; 

switch ($level_user) { 
    case "admin": 
        echo "Selamat datang, Admin! Anda memiliki akses penuh."; 
        break; 
        
    case "user": 
        echo "Selamat datang, User!"; 
        break; 
        
    default: 
        echo "Level user tidak dikenali."; 
        break; 
} 
?>