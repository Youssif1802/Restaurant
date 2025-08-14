 var button_BURGERS=document.getElementById("BURGERS");
    
    
    
var hideableDivs=document.getElementsByClassName("h_1");
    for(var i=0;i < hideableDivs.length;i++){
        hideableDivs[i].style.display="none";
    }
                                        // button BURGERS
document.getElementById("BURGERS").addEventListener("click", function()
{
    button_BURGERS.style.color="#ffa627";
    var hideableDivs=document.getElementsByClassName("h_1");
    for(var i=0;i < hideableDivs.length;i++){
        hideableDivs[i].style.display="none";
    }
    var BURGERS=document.getElementsByClassName("BURGERS");
    for(var i=0;i<BURGERS.length;i++){
        BURGERS[i].style.display="block";
    }
});
                                        // button DESSERTS
document.getElementById("DESSERTS").addEventListener("click", function()
{
    button_BURGERS.style.color="#dce4e8";
    var hideableDivs=document.getElementsByClassName("h_2");
    for(var i=0;i < hideableDivs.length;i++){
        hideableDivs[i].style.display="none";
    }
    var DESSERTS=document.getElementsByClassName("DESSERTS");
    for(var i=0;i<DESSERTS.length;i++){
        DESSERTS[i].style.display="block";
    }
});
                                       // button DRINKS
document.getElementById("DRINKS").addEventListener("click", function()
{
    button_BURGERS.style.color="#dce4e8";
    var hideableDivs=document.getElementsByClassName("h_3");
    for(var i=0;i < hideableDivs.length;i++){
        hideableDivs[i].style.display="none";
    }
    var DRINKS=document.getElementsByClassName("DRINKS");
    for(var i=0;i<DRINKS.length;i++){
        DRINKS[i].style.display="block";
    }
});
                                   // button PASTA
document.getElementById("PASTA").addEventListener("click", function()
{
    button_BURGERS.style.color="#dce4e8";
    var hideableDivs=document.getElementsByClassName("h_4");
    for(var i=0;i < hideableDivs.length;i++){
        hideableDivs[i].style.display="none";
    }
    var PASTA=document.getElementsByClassName("PASTA");
    for(var i=0;i<PASTA.length;i++){
        PASTA[i].style.display="block";
    }
});
                                 // button PIZZAS
document.getElementById("PIZZAS").addEventListener("click", function()
{
    button_BURGERS.style.color="#dce4e8";
    var hideableDivs=document.getElementsByClassName("h_5");
    for(var i=0;i < hideableDivs.length;i++){
        hideableDivs[i].style.display="none";
    }
    var PIZZAS=document.getElementsByClassName("PIZZAS");
    for(var i=0;i<PIZZAS.length;i++){
        PIZZAS[i].style.display="block";
    }
});
                              // button SALADS
document.getElementById("SALADS").addEventListener("click", function()
{
    button_BURGERS.style.color="#dce4e8";
    var hideableDivs=document.getElementsByClassName("h_6");
    for(var i=0;i < hideableDivs.length;i++){
        hideableDivs[i].style.display="none";
    }
    var SALADS=document.getElementsByClassName("SALADS");
    for(var i=0;i<SALADS.length;i++){
        SALADS[i].style.display="block";
    }
});


