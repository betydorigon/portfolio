$(document).ready(function(){
 
  // Scroll suave
  $("a.nav-link").click(function(e){
    e.preventDefault();
 
    let alvo = $(this).attr("href");
 
    $("html, body").animate({
      scrollTop: $(alvo).offset().top - 60
    }, 800);
  });
 
  // Mensagem ao enviar formulário
  $("#formContato").submit(function(e){
    e.preventDefault();
    alert("Mensagem enviada com sucesso! 🚀");
  });
 
});