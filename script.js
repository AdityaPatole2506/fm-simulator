function generate() {

    let fc = parseFloat(document.getElementById("fc").value);
    let fm = parseFloat(document.getElementById("fm").value);
    let beta = parseFloat(document.getElementById("beta").value);

    let t = [];
    let message = [];
    let carrier = [];
    let fmSignal = [];

    for (let i = 0; i < 5000; i++) {
        let time = i * 0.0001;

        t.push(time);

        let m = Math.sin(2 * Math.PI * fm * time);
        let c = Math.cos(2 * Math.PI * fc * time);
        let fmVal = Math.cos(
            2 * Math.PI * fc * time +
            beta * Math.sin(2 * Math.PI * fm * time)
        );

        message.push(m);
        carrier.push(c);
        fmSignal.push(fmVal);
    }

    plot("msgChart", t, message, "Message Signal");
    plot("carChart", t, carrier, "Carrier Signal");
    plot("fmChart", t, fmSignal, "FM Signal");
}

function plot(id, t, data, label) {
    new Chart(document.getElementById(id), {
        type: 'line',
        data: {
            labels: t,
            datasets: [{
                label: label,
                data: data,
                borderWidth: 1,
                pointRadius: 0
            }]
        },
        options: {
            responsive: true,
            scales: {
                x: { display: false }
            }
        }
    });
}