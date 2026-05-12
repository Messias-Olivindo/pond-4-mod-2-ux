let approvedIntervalInput;
let limitIntervalInput;
let approvedIntervalLabel;
let limitIntervalLabel;
let chartData = [];
let displayData = [];
let prevData = [];
let animStart = 0;
const animDuration = 600;

const chartPadding = { top: 160, right: 80, bottom: 110, left: 110 };
const palette = {
    bg: [236, 236, 236],
    card: [246, 246, 246],
    axis: [160, 160, 160],
    text: [45, 45, 45],
    textMuted: [95, 95, 95],
    bar: [120, 120, 120],
    barHover: [70, 70, 70]
};

const controlsLayout = {
    left: 60,
    top: 86,
    gap: 200,
    labelWidth: 170,
    inputOffset: 190
};

function setup() {
    createCanvas(1000, 640);
    textFont("Arial");
    setupControls();
    buildData(getApprovedIntervals());
}

function draw() {
    background(palette.bg);
    drawCard();
    drawHeader();
    drawChart();
}

function setupControls() {
    approvedIntervalLabel = createDiv("Intervalo aprovados: ");
    approvedIntervalLabel.position(controlsLayout.left, controlsLayout.top);
    approvedIntervalLabel.style("font-size", "18px");
    approvedIntervalLabel.style("color", "#2d2d2d");
    approvedIntervalLabel.style("width", controlsLayout.labelWidth + "px");
    approvedIntervalLabel.style("text-align", "center");

    approvedIntervalInput = createInput("6", "number");
    approvedIntervalInput.attribute("min", "1");
    approvedIntervalInput.attribute("max", "20");
    approvedIntervalInput.position(controlsLayout.left + controlsLayout.inputOffset, controlsLayout.top - 2);
    approvedIntervalInput.size(90, 26);
    approvedIntervalInput.style("font-size", "16px");
    approvedIntervalInput.input(() => {
        buildData(getApprovedIntervals());
    });

    limitIntervalLabel = createDiv("Intervalo limite: ");
    limitIntervalLabel.position(controlsLayout.left + controlsLayout.gap + 160, controlsLayout.top);
    limitIntervalLabel.style("font-size", "18px");
    limitIntervalLabel.style("color", "#2d2d2d");
    limitIntervalLabel.style("width", controlsLayout.labelWidth + "px");
    limitIntervalLabel.style("text-align", "center");

    limitIntervalInput = createInput("5", "number");
    limitIntervalInput.attribute("min", "2");
    limitIntervalInput.attribute("max", "10");
    limitIntervalInput.position(controlsLayout.left + controlsLayout.gap + controlsLayout.inputOffset + 160, controlsLayout.top - 2);
    limitIntervalInput.size(80, 26);
    limitIntervalInput.style("font-size", "16px");
    limitIntervalInput.input(() => {
        buildData(getApprovedIntervals());
    });
}

function buildData(intervals) {
    chartData = [];
    const approvedMin = 0;
    const approvedMax = 10000;
    const limitMin = 200;
    const limitMax = 25000;

    for (let i = 0; i < intervals; i++) {
        const t = intervals === 1 ? 0 : i / (intervals - 1);
        const approved = lerp(approvedMin, approvedMax, t);
        const limitBase = lerp(limitMin, limitMax, t);
        const limit = constrain(limitBase + sin(t * PI) * 2000, limitMin, limitMax);

        chartData.push({
            approved,
            limit
        });
    }

    if (displayData.length === 0) {
        displayData = chartData.map((d) => ({ approved: d.approved, limit: d.limit }));
        prevData = displayData.map((d) => ({ approved: d.approved, limit: d.limit }));
    } else {
        prevData = chartData.map((d, index) => {
            const fallback = displayData[displayData.length - 1] || d;
            const source = displayData[index] || fallback;
            return { approved: source.approved, limit: source.limit };
        });
    }

    animStart = millis();
}

function drawCard() {
    noStroke();
    fill(palette.card);
    rect(30, 70, width - 60, height - 100);
}

function drawHeader() {
    push();
    fill(palette.text);
    textAlign(LEFT, TOP);
    textSize(18);
    text("Prescricao de limite de credito", 60, 118);

    fill(palette.textMuted);
    textSize(12);
    text("Relacao entre aprovados e limite ofertado", 60, 140);
    pop();
}

function drawChart() {
    const chartX = chartPadding.left;
    const chartY = chartPadding.top + 30;
    const chartW = width - chartPadding.left - chartPadding.right;
    const chartH = height - chartPadding.top - chartPadding.bottom;

    stroke(palette.axis);
    strokeWeight(1);
    line(chartX, chartY + chartH, chartX + chartW, chartY + chartH);
    line(chartX, chartY, chartX, chartY + chartH);

    const maxLimit = 25000;
    const barGap = 12;
    const barW = (chartW - barGap * (chartData.length - 1)) / chartData.length;
    const animProgress = getAnimProgress();

    let hoveredIndex = -1;

    for (let i = 0; i < chartData.length; i++) {
        const d = chartData[i];
        const previous = prevData[i] || d;
        const limitValue = lerp(previous.limit, d.limit, animProgress);
        const approvedValue = lerp(previous.approved, d.approved, animProgress);
        const barX = chartX + i * (barW + barGap);
        const barH = map(limitValue, 0, maxLimit, 0, chartH);
        const barY = chartY + chartH - barH;

        const isHover = mouseX > barX && mouseX < barX + barW && mouseY > barY && mouseY < chartY + chartH;
        if (isHover) {
            hoveredIndex = i;
        }

        noStroke();
        fill(isHover ? palette.barHover : palette.bar);
        rect(barX, barY, barW, barH);

        fill(palette.textMuted);
        textSize(10);
        textAlign(CENTER, TOP);
        const approvedLabel = formatCompactNumber(approvedValue);
        text(approvedLabel, barX + barW / 2, chartY + chartH + 10);
    }

    drawYLabels(chartX, chartY, chartH, maxLimit);
    drawAxisLabels(chartX, chartY, chartW, chartH);
    if (hoveredIndex !== -1) {
        drawTooltip(chartX, chartY, chartW, hoveredIndex);
    }
}

function drawYLabels(chartX, chartY, chartH, maxLimit) {
    const steps = getLimitIntervals();
    textAlign(RIGHT, CENTER);
    fill(palette.textMuted);
    textSize(10);
    for (let i = 0; i <= steps; i++) {
        const t = i / steps;
        const y = chartY + chartH - t * chartH;
        const value = formatMoneyCompact(t * maxLimit);
        text(value, chartX - 10, y);
        stroke(palette.axis);
        line(chartX - 4, y, chartX, y);
    }
}

function drawAxisLabels(chartX, chartY, chartW, chartH) {
    fill(palette.textMuted);
    textSize(12);
    textAlign(CENTER, TOP);
    text("Quantidade de aprovados", chartX + chartW / 2, chartY + chartH + 40);

    push();
    translate(chartX - 60, chartY + chartH / 2);
    rotate(-HALF_PI);
    textAlign(CENTER, CENTER);
    text("Limite ofertado (R$)", 0, 0);
    pop();
}

function drawTooltip(chartX, chartY, chartW, index) {
    const d = chartData[index];
    const boxW = 220;
    const boxH = 80;
    const boxX = min(chartX + chartW - boxW, mouseX + 16);
    const boxY = max(chartY + 10, mouseY - boxH - 10);

    noStroke();
    fill(34, 41, 53, 235);
    rect(boxX, boxY, boxW, boxH);

    fill(255);
    textSize(12);
    textAlign(LEFT, TOP);
    text("Aprovados: " + formatCompactNumber(d.approved), boxX + 12, boxY + 10);
    text("Limite: " + formatMoneyCompact(d.limit), boxX + 12, boxY + 30);
}

function formatNumber(value) {
    return nf(value, 1, 0);
}

function formatMoney(value) {
    return "R$ " + nf(value, 1, 0);
}

function formatCompactNumber(value) {
    if (value >= 1000) {
        const compact = (value / 1000).toFixed(1).replace(".", ",");
        return compact + "k";
    }
    return formatNumber(value);
}

function formatMoneyCompact(value) {
    if (value >= 1000) {
        const compact = (value / 1000).toFixed(1).replace(".", ",");
        return "R$ " + compact + "k";
    }
    return formatMoney(value);
}


function getApprovedIntervals() {
    const value = parseInt(approvedIntervalInput.value(), 10);
    if (Number.isNaN(value)) {
        return 1;
    }
    return constrain(value, 1, 20);
}

function getLimitIntervals() {
    const value = parseInt(limitIntervalInput.value(), 10);
    if (Number.isNaN(value)) {
        return 4;
    }
    return constrain(value, 2, 10);
}

function getAnimProgress() {
    const elapsed = millis() - animStart;
    const progress = elapsed / animDuration;
    return constrain(progress, 0, 1);
}
