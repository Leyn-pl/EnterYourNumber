var region = 1000;
const max_region = 2000 - 1;
const def_region = region;
var number = 15000000000;
var min_number = 10000000000;
var max_number = 20000000000 - 1;
const def_number = number;
const def_min_number = min_number;
const def_max_number = max_number;

var clicks = 0;

$(document).ready(() => {
    update();

    $("#minus").on("click", () => {
        if (region <= def_region) return;
        region--;
        update();
        clicks++;
    });

    $("#plus").on("click", () => {
        if (region >= max_region) return;
        region++;
        update();
        clicks++;
    });

    $("#lower").on("click", () => {
        max_number = number;
        number = Math.floor((number + min_number) / 2);
        update();
        clicks++;
    });

    $("#higher").on("click", () => {
        min_number = number;
        number = Math.floor((number + max_number) / 2);
        update();
        clicks++;
    });

    $("#reset").on("click", () => {
        region = def_region;
        number = def_number;
        min_number = def_min_number;
        max_number = def_max_number;
        update();
        clicks++;
    });

    $("#confirm").on("click", () => {
        $("button").prop("disabled", true);
        $(".clicks").text(clicks);
        $(".result").show();
    });
});

function update() {
    let sregion = String(region);
    let snumber = String(number);
    $("#region").text(sregion.slice(1));
    $("#phone").text(
        snumber.slice(1, 4) +
            " " +
            snumber.slice(4, 7) +
            " " +
            snumber.slice(7),
    );
}
