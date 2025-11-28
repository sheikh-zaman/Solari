// Live Energy Flow Dashboard
let dashboardData = {
    solarGen: 0,
    batteryLevel: 0,
    communityShare: 0,
    totalEnergy: 0,
    activeHomes: 0,
    savings: 0
};

// Initialize dashboard with random starting values
function initDashboard() {
    dashboardData.solarGen = Math.random() * 10 + 5; // 5-15 kW
    dashboardData.batteryLevel = Math.random() * 30 + 40; // 40-70%
    dashboardData.communityShare = Math.random() * 8 + 3; // 3-11 kW
    dashboardData.totalEnergy = Math.random() * 200 + 150; // 150-350 kWh
    dashboardData.activeHomes = Math.floor(Math.random() * 20 + 15); // 15-35 homes
    dashboardData.savings = Math.random() * 500 + 200; // $200-$700
    
    updateDashboard();
}

// Update dashboard display
function updateDashboard() {
    // Animate values with smooth transitions
    animateValue('solarGen', dashboardData.solarGen, 1);
    animateValue('batteryLevel', dashboardData.batteryLevel, 0);
    animateValue('communityShare', dashboardData.communityShare, 1);
    animateValue('totalEnergy', dashboardData.totalEnergy, 0);
    animateValue('activeHomes', dashboardData.activeHomes, 0);
    animateValue('savings', dashboardData.savings, 2);
}

// Animate number transitions
function animateValue(elementId, targetValue, decimals) {
    const element = document.getElementById(elementId);
    if (!element) return;
    
    const startValue = parseFloat(element.textContent) || 0;
    const duration = 1000; // 1 second
    const startTime = performance.now();
    
    function update(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        // Easing function for smooth animation
        const easeOut = 1 - Math.pow(1 - progress, 3);
        const currentValue = startValue + (targetValue - startValue) * easeOut;
        
        if (decimals === 0) {
            element.textContent = Math.round(currentValue);
        } else if (decimals === 1) {
            element.textContent = currentValue.toFixed(1);
        } else {
            element.textContent = '$' + currentValue.toFixed(2);
        }
        
        if (progress < 1) {
            requestAnimationFrame(update);
        } else {
            if (decimals === 0) {
                element.textContent = Math.round(targetValue);
            } else if (decimals === 1) {
                element.textContent = targetValue.toFixed(1);
            } else {
                element.textContent = '$' + targetValue.toFixed(2);
            }
        }
    }
    
    requestAnimationFrame(update);
}

// Simulate live energy data updates
function simulateEnergyFlow() {
    setInterval(() => {
        // Solar generation varies with time of day simulation
        const hour = new Date().getHours();
        let solarMultiplier = 1;
        
        if (hour >= 6 && hour <= 18) {
            // Peak sun hours
            const peakHour = 12;
            const distanceFromPeak = Math.abs(hour - peakHour);
            solarMultiplier = 1 - (distanceFromPeak / 12) * 0.5;
        } else {
            // Night time
            solarMultiplier = 0.1;
        }
        
        // Update solar generation
        const baseSolar = 8 + Math.random() * 4;
        dashboardData.solarGen = baseSolar * solarMultiplier;
        
        // Battery level changes based on generation and usage
        const batteryChange = (dashboardData.solarGen - dashboardData.communityShare) * 0.5;
        dashboardData.batteryLevel = Math.max(0, Math.min(100, dashboardData.batteryLevel + batteryChange * 0.1));
        
        // Community sharing fluctuates
        dashboardData.communityShare = 4 + Math.random() * 6;
        
        // Total energy accumulates
        dashboardData.totalEnergy += dashboardData.solarGen * 0.1;
        
        // Active homes varies slightly
        dashboardData.activeHomes = Math.floor(20 + Math.random() * 15);
        
        // Savings accumulate
        dashboardData.savings += (dashboardData.communityShare * 0.15);
        
        updateDashboard();
    }, 3000); // Update every 3 seconds
}

// Savings Calculator
function calculateSavings() {
    const homeSize = parseFloat(document.getElementById('homeSize').value) || 2000;
    const currentBill = parseFloat(document.getElementById('currentBill').value) || 150;
    const solarCapacity = parseFloat(document.getElementById('solarCapacity').value) || 5;
    const participation = parseFloat(document.getElementById('participation').value) || 75;
    
    // Calculate energy production (assuming 4-5 hours of peak sun per day)
    const dailyProduction = solarCapacity * 4.5; // kWh per day
    const monthlyProduction = dailyProduction * 30; // kWh per month
    
    // Average home consumption (roughly 30 kWh per day for 2000 sq ft)
    const baseConsumption = (homeSize / 2000) * 900; // kWh per month
    const monthlyConsumption = baseConsumption;
    
    // Community sharing benefit (more participation = more savings)
    const sharingBenefit = (participation / 100) * 0.3; // Up to 30% additional savings
    
    // Calculate savings
    const energyFromSolar = Math.min(monthlyProduction, monthlyConsumption);
    const energyFromGrid = Math.max(0, monthlyConsumption - monthlyProduction);
    
    // Base savings from solar
    const solarSavings = (energyFromSolar / monthlyConsumption) * currentBill;
    
    // Additional savings from community sharing
    const communitySavings = currentBill * sharingBenefit;
    
    // Trading revenue (selling excess energy)
    const excessEnergy = Math.max(0, monthlyProduction - monthlyConsumption);
    const tradingRevenue = excessEnergy * 0.12; // $0.12 per kWh
    
    // Total monthly savings
    const monthlySavings = solarSavings + communitySavings + tradingRevenue;
    
    // Annual savings (accounting for seasonal variations)
    const annualSavings = monthlySavings * 11.5; // Slightly less than 12 due to seasonal variation
    
    // 10-year savings (with 3% annual utility rate increase)
    let tenYearSavings = 0;
    let currentMonthly = monthlySavings;
    for (let year = 0; year < 10; year++) {
        tenYearSavings += currentMonthly * 12;
        currentMonthly *= 1.03; // 3% increase per year
    }
    
    // Energy independence percentage
    const independence = Math.min(100, (energyFromSolar / monthlyConsumption) * 100 + (participation / 100) * 15);
    
    // Display results
    document.getElementById('monthlySavings').textContent = '$' + monthlySavings.toFixed(2);
    document.getElementById('annualSavings').textContent = '$' + annualSavings.toFixed(2);
    document.getElementById('tenYearSavings').textContent = '$' + tenYearSavings.toFixed(2);
    document.getElementById('independence').textContent = independence.toFixed(1) + '%';
    
    // Show results with animation
    const resultsDiv = document.getElementById('results');
    resultsDiv.style.display = 'block';
    resultsDiv.style.opacity = '0';
    resultsDiv.style.transform = 'translateY(20px)';
    
    setTimeout(() => {
        resultsDiv.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        resultsDiv.style.opacity = '1';
        resultsDiv.style.transform = 'translateY(0)';
    }, 10);
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    initDashboard();
    simulateEnergyFlow();
    
    // Add enter key support for calculator inputs
    const calculatorInputs = document.querySelectorAll('.calculator-card input');
    calculatorInputs.forEach(input => {
        input.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                calculateSavings();
            }
        });
    });
});

