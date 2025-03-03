// function outputUpdate(vol) {
// 	document.querySelector('#eduYearOut').value = vol;
// }

let statYear = 2023
let B0;
let B1;
let B2;
let Bbachelor;
let Bmaster;
let Bdoc;
let xBachelor;
let xMaster;
let xDoc;
let edY = 2000;
let edu;
let salary;
let experience = statYear - edY;
var output2 = document.getElementById("exp");
output2.innerHTML = "(Typisk rundt " + experience + " års arbeidserfaring)";

function r1() {
    var rad2 = document.calcTariff.tariff;
    var prev2 = null;
    for (var i = 0; i < rad2.length; i++) {
        rad2[i].addEventListener('change', function () {
            (prev2) ? console.log("forrige verdi: " + prev2.value) : null;
            if (this !== prev2) {
                prev2 = this;
            }
            var tariff = this.value

            if (tariff == "stat") {
                B0 = -687221061.23258
                B1 = 692374.11730
                B2 = -174.19002
            } else if (tariff == "kommune_ks") {
                B0 = -570581735.66973
                B1 = 574622.43522
                B2 = -144.47635
            } else if (tariff == "privat_nho") {
                B0 = -714066581.75967
                B1 = 719718.85975
                B2 = -181.15144
            } else if (tariff == "privat_itb") {
                B0 = -865641120.43248
                B1 = 873837.67149
                B2 = -220.28475
            } else if (tariff == "privat_spekter_san") {
                B0 = -728171583.93043
                B1 = 733438.78687
                B2 = -184.48622
            } else if (tariff == "privat_nho_abelia") {
                B0 = -117533821.93596
                B1 = 131323.05845
                B2 = -36.05583
            } else if (tariff == "oslo_kommune") {
                B0 = -1095331895.15805
                B1 = 1098626.75065
                B2 = -275.27455
            } else if (tariff == "privat_virke") {
                B0 = 601481401.88334
                B1 = -587012.68120
                B2 = 143.33309
            } else if (tariff == "kommune_ks_fjellstyrene") {
                B0 = -748789791.02758
                B1 = 750960.95078
                B2 = -188.11116
            }
            calculate();
        });
    }
    return;
}

function slide() {
    var slider = document.getElementById("eduYear");
    var output = document.getElementById("demo");
    var output2 = document.getElementById("exp");

    output.innerHTML = slider.value;
    slider.oninput = function () {
        output.innerHTML = this.value;
        edY = slider.value
        calculate();
        experience = statYear - edY;
        output2.innerHTML = "(Typisk rundt " + experience + " års arbeidserfaring)";
    }
    return;
}

var output3 = document.getElementById("salaryTitle");
function calculate() {
    salary = Math.round(B0 + B1 * edY + B2 * edY ** 2);
    if (isNaN(salary)) {
        document.getElementById('slr').innerHTML = ""
    } else {
        if (document.getElementById('slr') !== 0) {
            document.getElementById('slr').innerHTML = "kr " + Intl.NumberFormat('no-NB', { style: 'decimal' }).format(salary)
            output3.innerHTML = "Årslønn";
        }
        return salary;
    }
}




r1();
slide();
calculate();
