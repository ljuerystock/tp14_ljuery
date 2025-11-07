function reset(){
    document.getElementById("l1").value = ''
    document.getElementById("l2").value = ''
    document.getElementById("l3").value = ''
    document.getElementById("l4").value = ''

    document.getElementById("l5").value = ''
    document.getElementById("l6").value = ''
    document.getElementById("l7").value = ''
    document.getElementById("l8").value = ''

    document.getElementById("l9").value = ''
    document.getElementById("l10").value = ''
    document.getElementById("l11").value = ''
    document.getElementById("l12").value = ''
    document.getElementById("l13").value = ''

    document.getElementById("c1").value = ''
    document.getElementById("c2").value = ''
    document.getElementById("c3").value = ''
    document.getElementById("c4").value = ''
    document.getElementById("c5").value = ''

    document.getElementById("c6").value = ''
    document.getElementById("c7").value = ''
    document.getElementById("c8").value = ''
    document.getElementById("c9").value = ''
    document.getElementById("c10").value = ''
}

function result(){
    var result1 = document.getElementById("l2").value;
    var result2 = document.getElementById("l3").value;
    var result3 = document.getElementById("l6").value;
    var result4 = document.getElementById("l7").value;
    var result5 = document.getElementById("l10").value;
    var result6 = document.getElementById("l11").value;
    
    var v1 = Number(result1) * Number(result2);
    var v2 = Number(result3) * Number(result4);
    var v3 = Number(result5) * Number(result6);

    document.getElementById("l4").value = v1;
    document.getElementById("l8").value = v2;
    document.getElementById("l12").value = v3;

    var total = v1 + v2 + v3

    document.getElementById("l13").value = total;}