/* Custom Interactive Canvas Visualization Engine */

/**
 * Draws mood and energy trends line chart on a canvas.
 * @param {HTMLCanvasElement} canvas Target canvas element.
 * @param {Array} entries List of logs to visualize.
 * @param {number} days Number of days history to plot (7 or 30).
 */
export function drawTrendLineChart(canvas, entries, days) {
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Filter logs for the selected timeframe and sort chronologically (oldest first)
    const cutoffDate = new Date();
    cutoffDate.setDate(cutoffDate.getDate() - days);

    const filtered = entries
        .filter(entry => new Date(entry.timestamp) >= cutoffDate)
        .sort((a, b) => new Date(a.timestamp) - new Date(b.timestamp));

    // Reset canvas dimensions for high DPI retina screens
    const rect = canvas.parentNode.getBoundingClientRect();
    const width = rect.width;
    const height = 200; // Match container height

    canvas.width = width * window.devicePixelRatio;
    canvas.height = height * window.devicePixelRatio;
    ctx.scale(window.devicePixelRatio, window.devicePixelRatio);

    // Styling constants
    const paddingLeft = 35;
    const paddingRight = 20;
    const paddingTop = 20;
    const paddingBottom = 30;

    const chartWidth = width - paddingLeft - paddingRight;
    const chartHeight = height - paddingTop - paddingBottom;

    ctx.clearRect(0, 0, width, height);

    // If no entries, display empty placeholder text
    if (filtered.length < 2) {
        ctx.fillStyle = '#71717a';
        ctx.font = '500 13px Inter';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('Not enough data to draw trends (need at least 2 entries).', width / 2, height / 2);
        return;
    }

    // Draw horizontal grid lines and Y-axis labels (scale 1 to 10)
    ctx.strokeStyle = '#27272a';
    ctx.lineWidth = 1;
    ctx.fillStyle = '#71717a';
    ctx.font = '10px Inter';
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';

    const yLevels = [1, 3, 5, 7, 10];
    yLevels.forEach(val => {
        const y = paddingTop + chartHeight - ((val - 1) / 9) * chartHeight;
        ctx.beginPath();
        ctx.moveTo(paddingLeft, y);
        ctx.lineTo(width - paddingRight, y);
        ctx.stroke();
        ctx.fillText(val.toString(), paddingLeft - 8, y);
    });

    // Draw X-axis line
    ctx.strokeStyle = '#3f3f46';
    ctx.beginPath();
    ctx.moveTo(paddingLeft, paddingTop + chartHeight);
    ctx.lineTo(width - paddingRight, paddingTop + chartHeight);
    ctx.stroke();

    // Map timestamps to linear scale
    const firstTime = new Date(filtered[0].timestamp).getTime();
    const lastTime = new Date(filtered[filtered.length - 1].timestamp).getTime();
    const timeSpan = lastTime - firstTime || 1; // Prevent division by zero for identical timestamps

    const getX = (timestamp) => {
        const time = new Date(timestamp).getTime();
        return paddingLeft + ((time - firstTime) / timeSpan) * chartWidth;
    };

    const getY = (val) => {
        return paddingTop + chartHeight - ((val - 1) / 9) * chartHeight;
    };

    // Draw lines paths
    const drawLine = (key, strokeColor, shadowColor) => {
        ctx.strokeStyle = strokeColor;
        ctx.lineWidth = 3.5;
        ctx.lineJoin = 'round';
        ctx.lineCap = 'round';

        // Add soft glowing line shadow
        ctx.shadowColor = shadowColor;
        ctx.shadowBlur = 10;
        ctx.shadowOffsetY = 4;

        ctx.beginPath();
        filtered.forEach((entry, idx) => {
            const x = getX(entry.timestamp);
            const y = getY(entry[key]);
            if (idx === 0) {
                ctx.moveTo(x, y);
            } else {
                ctx.lineTo(x, y);
            }
        });
        ctx.stroke();

        // Reset shadow settings for other elements
        ctx.shadowColor = 'transparent';
        ctx.shadowBlur = 0;
        ctx.shadowOffsetY = 0;
    };

    // Draw Mood Line (Teal)
    drawLine('mood', 'hsl(170, 75%, 50%)', 'hsla(170, 75%, 50%, 0.25)');
    // Draw Energy Line (Orange)
    drawLine('energy', 'hsl(32, 90%, 55%)', 'hsla(32, 90%, 55%, 0.25)');

    // Draw small circles/dots at data points
    const drawDots = (key, fillColor) => {
        ctx.lineWidth = 2.5;
        filtered.forEach(entry => {
            const x = getX(entry.timestamp);
            const y = getY(entry[key]);

            ctx.fillStyle = '#09090b'; // dark surface core
            ctx.strokeStyle = fillColor;
            ctx.beginPath();
            ctx.arc(x, y, 4.5, 0, 2 * Math.PI);
            ctx.fill();
            ctx.stroke();
        });
    };

    drawDots('mood', 'hsl(170, 75%, 50%)');
    drawDots('energy', 'hsl(32, 90%, 55%)');

    // Draw X-axis date labels (first and last dates)
    ctx.fillStyle = '#71717a';
    ctx.font = '10px Inter';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';

    const formatDateShort = (isoStr) => {
        const d = new Date(isoStr);
        return d.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
    };

    // Print first date
    ctx.fillText(formatDateShort(filtered[0].timestamp), paddingLeft, paddingTop + chartHeight + 8);

    // Print last date
    ctx.textAlign = 'right';
    ctx.fillText(formatDateShort(filtered[filtered.length - 1].timestamp), width - paddingRight, paddingTop + chartHeight + 8);
}

/**
 * Draws mood-energy correlation scatter plot.
 * @param {HTMLCanvasElement} canvas Target canvas.
 * @param {Array} entries List of logs.
 */
export function drawScatterCorrelation(canvas, entries) {
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = canvas.parentNode.getBoundingClientRect();
    const width = rect.width;
    const height = 200;

    canvas.width = width * window.devicePixelRatio;
    canvas.height = height * window.devicePixelRatio;
    ctx.scale(window.devicePixelRatio, window.devicePixelRatio);

    const padding = 35;
    const chartWidth = width - padding * 2;
    const chartHeight = height - padding * 2;

    ctx.clearRect(0, 0, width, height);

    if (entries.length === 0) {
        ctx.fillStyle = '#71717a';
        ctx.font = '500 13px Inter';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('Not enough data to analyze correlation.', width / 2, height / 2);
        return;
    }

    // Draw correlation quadrant grids
    ctx.strokeStyle = '#27272a';
    ctx.lineWidth = 1;
    ctx.fillStyle = '#71717a';
    ctx.font = '10px Inter';

    // X-axis mapping (Energy 1-10)
    const getX = (val) => padding + ((val - 1) / 9) * chartWidth;
    // Y-axis mapping (Mood 1-10)
    const getY = (val) => padding + chartHeight - ((val - 1) / 9) * chartHeight;

    const ticks = [1, 5, 10];

    // Y gridlines & labels
    ticks.forEach(val => {
        const y = getY(val);
        ctx.beginPath();
        ctx.moveTo(padding, y);
        ctx.lineTo(width - padding, y);
        ctx.stroke();

        ctx.textAlign = 'right';
        ctx.textBaseline = 'middle';
        ctx.fillText(val.toString(), padding - 8, y);
    });

    // X gridlines & labels
    ticks.forEach(val => {
        const x = getX(val);
        ctx.beginPath();
        ctx.moveTo(x, padding);
        ctx.lineTo(x, padding + chartHeight);
        ctx.stroke();

        ctx.textAlign = 'center';
        ctx.textBaseline = 'top';
        ctx.fillText(val.toString(), x, padding + chartHeight + 8);
    });

    // Axis titles
    ctx.fillStyle = '#a1a1aa';
    ctx.font = '500 10px Outfit';
    ctx.textAlign = 'center';
    
    // Bottom X label
    ctx.fillText('Energy Level →', width / 2, padding + chartHeight + 20);

    // Left Y label (needs rotation)
    ctx.save();
    ctx.translate(12, height / 2);
    ctx.rotate(-Math.PI / 2);
    ctx.fillText('Mood Level →', 0, 0);
    ctx.restore();

    // Render coordinates with transparent overlaps (opacity accumulates on overlaps)
    ctx.shadowBlur = 0;
    entries.forEach(entry => {
        const x = getX(entry.energy);
        const y = getY(entry.mood);

        // Radial glowing gradient dot
        const grad = ctx.createRadialGradient(x, y, 1, x, y, 10);
        grad.addColorStop(0, 'rgba(139, 92, 246, 0.45)');
        grad.addColorStop(1, 'rgba(139, 92, 246, 0)');

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(x, y, 10, 0, 2 * Math.PI);
        ctx.fill();

        // Inner solid pinpoint dot
        ctx.fillStyle = 'hsl(260, 85%, 65%)';
        ctx.beginPath();
        ctx.arc(x, y, 3, 0, 2 * Math.PI);
        ctx.fill();
    });
}
