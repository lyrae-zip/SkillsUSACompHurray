function openNav() {
    const NAV = document.getElementById("NAV");

    console.log("Opened Nav");
    
    if(NAV.style.display != "none"){
        NAV.style.display = "none";
    } else if(NAV.style.display == "none") {
        NAV.style.display = "block";
    }
    
}

