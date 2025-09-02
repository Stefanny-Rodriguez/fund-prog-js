// Fund Prog JS - Lab 8
// Calculadora de Propinas

console.log("=== Calculadora de Propinas ===");

// Función para calcular la propina
function calculateTip(billAmount, tipPercentage) {
    // Validar que los parámetros sean números positivos
    if (typeof billAmount !== 'number' || typeof tipPercentage !== 'number') {
        return "Error: Los valores deben ser números";
    }
    
    if (billAmount < 0 || tipPercentage < 0) {
        return "Error: Los valores deben ser positivos";
    }
    
    // Calcular la propina
    const tip = (billAmount * tipPercentage) / 100;
    return tip;
}

// Función para obtener input del usuario
function getUserInput() {
    const readline = require('readline').createInterface({
        input: process.stdin,
        output: process.stdout
    });
    
    return new Promise((resolve) => {
        readline.question('Ingrese el monto de la cuenta: $', (amount) => {
            readline.close();
            resolve(parseFloat(amount));
        });
    });
}

// Función principal
async function main() {
    try {
        const billAmount = await getUserInput();
        
        if (isNaN(billAmount) || billAmount <= 0) {
            console.log("Error: Por favor ingrese un monto válido mayor a 0");
            return;
        }
        
        // Propina fija del 15%
        const tipPercentage = 15;
        const tipAmount = calculateTip(billAmount, tipPercentage);
        
        console.log(`\n=== Resultado ===`);
        console.log(`Monto de la cuenta: $${billAmount.toFixed(2)}`);
        console.log(`Porcentaje de propina: ${tipPercentage}%`);
        console.log(`Propina a pagar: $${tipAmount.toFixed(2)}`);
        console.log(`Total a pagar: $${(billAmount + tipAmount).toFixed(2)}`);
        
    } catch (error) {
        console.log("Error:", error.message);
    }
}

// Ejecutar el programa
main();