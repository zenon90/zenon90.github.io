document.addEventListener("DOMContentLoaded", () => {
    const LAT = 29.8981;
    const LON = 31.2625;
    const WEATHER_URL = `https://api.open-meteo.com/v1/forecast?latitude=${LAT}&longitude=${LON}&current=weather_code,is_day&daily=sunrise,sunset&timezone=Africa%2FCairo&forecast_days=1`;

    let canvas = document.getElementById("weather-fx-canvas");
    if (!canvas) {
        canvas = document.createElement("canvas");
        canvas.id = "weather-fx-canvas";
        canvas.style.position = "fixed";
        canvas.style.top = "0";
        canvas.style.left = "0";
        canvas.style.width = "100vw";
        canvas.style.height = "100vh";
        canvas.style.pointerEvents = "none";
        canvas.style.zIndex = "9999";
        document.body.appendChild(canvas);
    }

    const ctx = canvas.getContext("2d");
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    window.addEventListener("resize", () => {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
        if (currentMode === "cloudy") {
            initFog();
        }
    });

    let currentMode = "none";
    let sunriseMs = null;
    let sunsetMs = null;
    let particles = [];
    let fogLayers = [];
    let rayOffset = 0;

    function parseCairoTime(isoString) {
        return new Date(`${isoString}+02:00`).getTime();
    }

    function getSunProgress() {
        const now = Date.now();
        if (!sunriseMs || !sunsetMs || sunsetMs <= sunriseMs) {
            const d = new Date();
            const h = d.getHours() + d.getMinutes() / 60;
            return Math.min(1, Math.max(0, (h - 6) / 12));
        }
        return Math.min(1, Math.max(0, (now - sunriseMs) / (sunsetMs - sunriseMs)));
    }

    function initFog() {
        fogLayers = [];
        const count = 14;
        for (let i = 0; i < count; i++) {
            fogLayers.push({
                x: Math.random() * width * 1.5 - width * 0.25,
                y: Math.random() * height,
                radius: Math.max(width, height) * (0.28 + Math.random() * 0.25),
                speed: 0.18 + Math.random() * 0.24,
                alpha: 0.14 + Math.random() * 0.12
            });
        }
    }

    function initPrecipitation(type) {
        particles = [];
        const count = type === "rain" ? 130 : 80;
        for (let i = 0; i < count; i++) {
            particles.push({
                x: Math.random() * width,
                y: Math.random() * height,
                len: type === "rain" ? 14 + Math.random() * 16 : 3 + Math.random() * 4,
                speedY: type === "rain" ? 9 + Math.random() * 7 : 1.2 + Math.random() * 1.8,
                speedX: type === "rain" ? -1.5 : -0.5 + Math.random() * 1
            });
        }
    }

    function drawSunny() {
        const progress = getSunProgress();
        const startX = width * 0.96;
        const endX = width * 0.04;
        const sunX = startX + (endX - startX) * progress;

        const arcLift = Math.sin(progress * Math.PI) * (height * 0.055);
        const sunY = height * 0.065 - arcLift;
        const sunRadius = Math.min(width, height) * 0.085;

        rayOffset += 0.0025;

        ctx.save();
        const rayCount = 11;
        for (let i = 0; i < rayCount; i++) {
            const baseAngle = Math.PI * 0.12 + (i / (rayCount - 1)) * (Math.PI * 0.76);
            const angle = baseAngle + Math.sin(rayOffset + i) * 0.025;
            const rayLength = Math.max(width, height) * 1.35;
            const spread = 0.055 + (i % 3) * 0.015;

            const rayGrad = ctx.createLinearGradient(
                sunX,
                sunY,
                sunX + Math.cos(angle) * rayLength,
                sunY + Math.sin(angle) * rayLength
            );
            rayGrad.addColorStop(0, "rgba(255, 240, 175, 0.22)");
            rayGrad.addColorStop(0.45, "rgba(255, 225, 135, 0.08)");
            rayGrad.addColorStop(1, "rgba(255, 220, 120, 0)");

            ctx.beginPath();
            ctx.moveTo(sunX, sunY);
            ctx.lineTo(
                sunX + Math.cos(angle - spread) * rayLength,
                sunY + Math.sin(angle - spread) * rayLength
            );
            ctx.lineTo(
                sunX + Math.cos(angle + spread) * rayLength,
                sunY + Math.sin(angle + spread) * rayLength
            );
            ctx.closePath();
            ctx.fillStyle = rayGrad;
            ctx.fill();
        }

        const glowRadius = sunRadius * 4.2;
        const glowGrad = ctx.createRadialGradient(sunX, sunY, sunRadius * 0.2, sunX, sunY, glowRadius);
        glowGrad.addColorStop(0, "rgba(255, 252, 220, 0.92)");
        glowGrad.addColorStop(0.22, "rgba(255, 228, 130, 0.55)");
        glowGrad.addColorStop(0.55, "rgba(255, 195, 75, 0.16)");
        glowGrad.addColorStop(1, "rgba(255, 180, 50, 0)");

        ctx.beginPath();
        ctx.arc(sunX, sunY, glowRadius, 0, Math.PI * 2);
        ctx.fillStyle = glowGrad;
        ctx.fill();

        const coreGrad = ctx.createRadialGradient(sunX, sunY, 0, sunX, sunY, sunRadius);
        coreGrad.addColorStop(0, "rgba(255, 255, 245, 0.98)");
        coreGrad.addColorStop(0.75, "rgba(255, 235, 150, 0.9)");
        coreGrad.addColorStop(1, "rgba(255, 210, 95, 0)");

        ctx.beginPath();
        ctx.arc(sunX, sunY, sunRadius, 0, Math.PI * 2);
        ctx.fillStyle = coreGrad;
        ctx.fill();
        ctx.restore();
    }

    function drawCloudyFog() {
        ctx.save();
        ctx.globalAlpha = 0.65;

        ctx.fillStyle = "rgba(218, 224, 232, 0.42)";
        ctx.fillRect(0, 0, width, height);

        for (let i = 0; i < fogLayers.length; i++) {
            const p = fogLayers[i];
            p.x += p.speed;
            if (p.x - p.radius > width) {
                p.x = -p.radius;
                p.y = Math.random() * height;
            }

            const grad = ctx.createRadialGradient(p.x, p.y, p.radius * 0.1, p.x, p.y, p.radius);
            grad.addColorStop(0, `rgba(235, 240, 245, ${p.alpha})`);
            grad.addColorStop(0.6, `rgba(215, 222, 230, ${p.alpha * 0.55})`);
            grad.addColorStop(1, "rgba(205, 212, 220, 0)");

            ctx.beginPath();
            ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
            ctx.fillStyle = grad;
            ctx.fill();
        }
        ctx.restore();
    }

    function drawRain() {
        ctx.save();
        ctx.strokeStyle = "rgba(185, 215, 255, 0.45)";
        ctx.lineWidth = 1.4;
        for (let i = 0; i < particles.length; i++) {
            const p = particles[i];
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p.x + p.speedX, p.y + p.len);
            ctx.stroke();

            p.x += p.speedX;
            p.y += p.speedY;
            if (p.y > height) {
                p.y = -p.len;
                p.x = Math.random() * width;
            }
            if (p.x < 0) p.x = width;
        }
        ctx.restore();
    }

    function drawSnow() {
        ctx.save();
        ctx.fillStyle = "rgba(255, 255, 255, 0.75)";
        for (let i = 0; i < particles.length; i++) {
            const p = particles[i];
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.len, 0, Math.PI * 2);
            ctx.fill();

            p.x += p.speedX;
            p.y += p.speedY;
            if (p.y > height) {
                p.y = -p.len;
                p.x = Math.random() * width;
            }
        }
        ctx.restore();
    }

    function animate() {
        ctx.clearRect(0, 0, width, height);

        if (currentMode === "sunny") {
            drawSunny();
        } else if (currentMode === "cloudy") {
            drawCloudyFog();
        } else if (currentMode === "rain") {
            drawRain();
        } else if (currentMode === "snow") {
            drawSnow();
        }

        requestAnimationFrame(animate);
    }

    function mapWeatherCode(code, isDay) {
        if (code === 0 || code === 1) {
            return isDay === 1 ? "sunny" : "none";
        }
        if (code === 2 || code === 3 || code === 45 || code === 48) {
            return "cloudy";
        }
        if ((code >= 51 && code <= 67) || (code >= 80 && code <= 82) || code >= 95) {
            return "rain";
        }
        if ((code >= 71 && code <= 77) || code === 85 || code === 86) {
            return "snow";
        }
        return "none";
    }

    async function fetchWeather() {
        try {
            const res = await fetch(WEATHER_URL);
            if (!res.ok) throw new Error("Weather fetch failed");
            const data = await res.json();

            if (data.daily && data.daily.sunrise && data.daily.sunset) {
                sunriseMs = parseCairoTime(data.daily.sunrise[0]);
                sunsetMs = parseCairoTime(data.daily.sunset[0]);
            }

            const code = data.current.weather_code;
            const isDay = data.current.is_day;
            const nextMode = mapWeatherCode(code, isDay);

            if (nextMode !== currentMode) {
                currentMode = nextMode;
                if (currentMode === "cloudy") initFog();
                if (currentMode === "rain" || currentMode === "snow") initPrecipitation(currentMode);
            }
        } catch (err) {
            const hour = new Date().getHours();
            currentMode = hour >= 6 && hour < 18 ? "sunny" : "none";
        }
    }

    fetchWeather();
    setInterval(fetchWeather, 15 * 60 * 1000);
    animate();
});
