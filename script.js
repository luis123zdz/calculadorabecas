function calcular(){

    var promedio =
    Number(document.getElementById("promedio").value);

    var costo =
    Number(document.getElementById("costo").value);

    var meses =
    Number(document.getElementById("meses").value);

    if(promedio >= 95){

        var total = 0;

        document.getElementById("resultado").innerHTML =
        "Beca del 100%<br>" +
        "Total a pagar: $" + total;

    }

    else if(promedio >= 90){

        var total = costo * 0.20;

        document.getElementById("resultado").innerHTML =
        "Beca del 80%<br>" +
        "Total a pagar: $" + total;

    }

    else if(promedio >= 86){

        var total = costo * 0.40;

        document.getElementById("resultado").innerHTML =
        "Beca del 60%<br>" +
        "Total a pagar: $" + total;

    }

    else{

        var interes = costo * 0.10;

        var total = costo + interes;

        var mensualidad = total / meses;

        document.getElementById("resultado").innerHTML =
        "No tiene beca<br>" +
        "Total con interes: $" + total + "<br>" +
        "Pago mensual: $" + mensualidad;

    }

}