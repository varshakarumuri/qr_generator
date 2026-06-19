function generateQR() {

    const qrContainer = document.getElementById("qrcode");
    qrContainer.innerHTML = "";

    const text = document.getElementById("qrText").value.trim();
    const size = parseInt(document.getElementById("qrSize").value);

    if (!text) {
        alert("Please enter text or URL");
        return;
    }

    new QRCode(qrContainer, {
        text: text,
        width: size,
        height: size
    });

    document.getElementById("downloadBtn").style.display = "block";
}

function downloadQR() {

    const canvas = document.querySelector("#qrcode canvas");

    if (!canvas) {
        alert("Generate a QR code first");
        return;
    }

    const link = document.createElement("a");
    link.href = canvas.toDataURL("image/png");
    link.download = "QRCode.png";
    link.click();
}