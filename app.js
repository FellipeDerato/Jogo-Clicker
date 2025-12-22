let MainClicks = 0
 //teste

let clickaditive = 0
let clickmultplyer = 1
let clickPorSegundo = 0

let clickaditivePreco = 50
let clickmultplyerPreco = 100
let clickPorSegundoPreco = 20


const totalelement = document.getElementById("total")

function ClicoButao(){
    MainClicks = MainClicks + (1 + clickaditive) * clickmultplyer 
}

function UpAditivo(){
    ChecksUpgrades()
    MainClicks -= clickaditivePreco
    clickaditive = clickaditive + 1
    clickaditivePreco = clickaditivePreco * 1.75

}

function UpClickPorSegundo(){
    ChecksUpgrades()
    MainClicks -= clickPorSegundoPreco
    clickPorSegundo = clickPorSegundo + 0.1
    clickPorSegundoPreco = clickPorSegundoPreco * 1.5
    
}

function UpMultiplicativo(){
    ChecksUpgrades()
    MainClicks -= clickmultplyerPreco
    clickmultplyer = clickmultplyer * 1.1
    clickmultplyerPreco = clickmultplyerPreco * 2.25
    
}

function addcps(){
    MainClicks += clickPorSegundo
}

const intervalId = setInterval(Update_100ms, 100);
const intervalId2 = setInterval(Update_insta, 1);

let levantadaMin = 1
let levantadaMax = 3
let proxima_levantada_topera = 5000
ToperaSobeDesce()

function ToperaSobeDesce(){
    const Topera = document.getElementById("Butao")
    Topera.style.animation = 'ToperaSobe 100ms cubic-bezier(0.42, 0, 0.58, 1)'
    Topera.style.setProperty('--translateYButao', '-160px'); 

    setTimeout(() => { 
        Topera.style.animation = 'ToperaDesce 100ms cubic-bezier(0.42, 0, 0.58, 1)' 
        Topera.style.setProperty('--translateYButao', '200px');  
        
    }, proxima_levantada_topera / 1.5);

    setTimeout(() => {
        
        ToperaSobeDesce()
    }, proxima_levantada_topera);
    
    let randomNumber = (Math.floor(Math.random() * (levantadaMax - levantadaMin + 1)) + levantadaMin)
    proxima_levantada_topera = randomNumber * 1000
}


ClicksPorSegundoCalculo()

let cpsAtual = 0;
function ClicksPorSegundoCalculo(){
    let cps1 = MainClicks

    let cps2 = 0
    setTimeout(() => {
        cps2 = MainClicks
        cpsAtual = (cps2 - cps1)
        cps1 = 0
        ClicksPorSegundoCalculo()
    }, 1000);
}

function Update_100ms(){
    addcps()     
}

function Update_insta() {
      
    ChecksUpgrades()
     totalelement.textContent = MainClicks.toFixed(1)
    document.getElementById("power").textContent = ((1 + clickaditive) * clickmultplyer).toFixed(1)
    document.getElementById("cps").textContent = cpsAtual.toFixed(1)
}

function ChecksUpgrades(){
    
    document.getElementById("Preco-Aditive-Label").textContent = clickaditivePreco.toFixed(1);
    if (MainClicks >= clickaditivePreco){
        document.getElementById("Preco-Aditive-Label").style.color = "blue";
        document.getElementById("Preco-Aditive-Button").disabled = false;

        document.getElementById("Preco-Aditive-Button").classList.add("btn-ativo")
    }
    else {
        document.getElementById("Preco-Aditive-Label").style.color = "red";
        document.getElementById("Preco-Aditive-Button").disabled = true;    

        document.getElementById("Preco-Aditive-Button").classList.remove("btn-ativo")

    }

    document.getElementById("Preco-Multiply-Label").textContent = clickmultplyerPreco.toFixed(1);
    if (MainClicks >= clickmultplyerPreco){
        document.getElementById("Preco-Multiply-Label").style.color = "blue";
        document.getElementById("Preco-Multiply-Button").disabled = false;

        document.getElementById("Preco-Multiply-Button").classList.add("btn-ativo")
    }
    else {
        document.getElementById("Preco-Multiply-Label").style.color = "red";
        document.getElementById("Preco-Multiply-Button").disabled = true;  
        
        document.getElementById("Preco-Multiply-Button").classList.remove("btn-ativo")
    }

    document.getElementById("Preco-CPS-Label").textContent = clickPorSegundoPreco.toFixed(1);
    if (MainClicks >= clickPorSegundoPreco){
        document.getElementById("Preco-CPS-Label").style.color = "blue";
        document.getElementById("Preco-CPS-Button").disabled = false;

        document.getElementById("Preco-CPS-Button").classList.add("btn-ativo")
    }
    else {
        document.getElementById("Preco-CPS-Label").style.color = "red";
        document.getElementById("Preco-CPS-Button").disabled = true;    

        document.getElementById("Preco-CPS-Button").classList.remove("btn-ativo")
    }
}
