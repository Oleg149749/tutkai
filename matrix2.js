function addMatrices() {

    let val_a11 = document.getElementById("a11").value;
    let val_a12 = document.getElementById("a12").value;
    let val_a21 = document.getElementById("a21").value;
    let val_a22 = document.getElementById("a22").value;

    let val_b11 = document.getElementById("b11").value;
    let val_b12 = document.getElementById("b12").value;
    let val_b21 = document.getElementById("b21").value;
    let val_b22 = document.getElementById("b22").value;

    if (val_a11 === "" || val_a12 === "" || val_a21 === "" || val_a22 === "" ||
        val_b11 === "" || val_b12 === "" || val_b21 === "" || val_b22 === "") {
        alert("введи сука всі числа дибіла кусок");
    } else {
        let a11 = parseFloat(val_a11);
        let a12 = parseFloat(val_a12);
        let a21 = parseFloat(val_a21);
        let a22 = parseFloat(val_a22);

        let b11 = parseFloat(val_b11);
        let b12 = parseFloat(val_b12);
        let b21 = parseFloat(val_b21);
        let b22 = parseFloat(val_b22);

        document.getElementById("c11").value = (a11 * b11) + (a12 * b21);
        document.getElementById("c12").value = (a11 * b12) + (a12 * b22);
        document.getElementById("c21").value = (a21 * b11) + (a22 * b21);
        document.getElementById("c22").value = (a21 * b12) + (a22 * b22);
    }
}
