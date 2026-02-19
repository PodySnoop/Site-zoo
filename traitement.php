<?php
if ($_SERVER["REQUEST_METHOD"] == "POST") {
  $nom = $_POST["name"];
  $email = $_POST["email"];
  $date = $_POST["date"];
  $message = $_POST["message"];

  // Traitement ici (ex: envoi d'email, stockage en base de données...)
  echo "Merci $nom, votre demande a été envoyée.";
}
?>