function addMatrices() {

    let val_a11 = document.getElementById("a11").value;
    let val_a12 = document.getElementById("a12").value;
    let val_a13 = document.getElementById("a13").value;
    let val_a21 = document.getElementById("a21").value;
    let val_a22 = document.getElementById("a22").value;
    let val_a23 = document.getElementById("a23").value;
    let val_a31 = document.getElementById("a31").value;
    let val_a32 = document.getElementById("a32").value;
    let val_a33 = document.getElementById("a33").value;


    let val_b11 = document.getElementById("b11").value;
    let val_b12 = document.getElementById("b12").value;
    let val_b13 = document.getElementById("b13").value;
    let val_b21 = document.getElementById("b21").value;
    let val_b22 = document.getElementById("b22").value;
    let val_b23 = document.getElementById("b23").value;
    let val_b31 = document.getElementById("b31").value;
    let val_b32 = document.getElementById("b32").value;
    let val_b33 = document.getElementById("b33").value;


    if (val_a11 === "" || val_a12 === "" || val_a13 === "" ||
        val_a21 === "" || val_a22 === "" || val_a23 === "" ||
        val_a31 === "" || val_a32 === "" || val_a33 === "" ||
        val_b11 === "" || val_b12 === "" || val_b13 === "" ||
        val_b21 === "" || val_b22 === "" || val_b23 === "" ||
        val_b31 === "" || val_b32 === "" || val_b33 === "") {
        alert("введи сука всі числа дибіла кусок");
    } else {

        let a11 = parseFloat(val_a11);
        let a12 = parseFloat(val_a12);
        let a13 = parseFloat(val_a13);
        let a21 = parseFloat(val_a21);
        let a22 = parseFloat(val_a22);
        let a23 = parseFloat(val_a23);
        let a31 = parseFloat(val_a31);
        let a32 = parseFloat(val_a32);
        let a33 = parseFloat(val_a33);

        let b11 = parseFloat(val_b11);
        let b12 = parseFloat(val_b12);
        let b13 = parseFloat(val_b13);
        let b21 = parseFloat(val_b21);
        let b22 = parseFloat(val_b22);
        let b23 = parseFloat(val_b23);
        let b31 = parseFloat(val_b31);
        let b32 = parseFloat(val_b32);
        let b33 = parseFloat(val_b33);



        document.getElementById("c11").value = (a11 * b11) + (a12 * b21) + (a13 * b31);
        document.getElementById("c12").value = (a11 * b12) + (a12 * b22) + (a13 * b32);
        document.getElementById("c13").value = (a11 * b13) + (a12 * b23) + (a13 * b33);
        document.getElementById("c21").value = (a21 * b11) + (a22 * b21) + (a23 * b31);
        document.getElementById("c22").value = (a21 * b12) + (a22 * b22) + (a23 * b32);
        document.getElementById("c23").value = (a21 * b13) + (a22 * b23) + (a23 * b33);
        document.getElementById("c31").value = (a31 * b11) + (a32 * b21) + (a33 * b31);
        document.getElementById("c32").value = (a31 * b12) + (a32 * b22) + (a33 * b32);
        document.getElementById("c33").value = (a31 * b13) + (a32 * b23) + (a33 * b33);
    }
}
