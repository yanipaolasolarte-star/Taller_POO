class CuentaBancaria {
  constructor(numero, titular, saldo) {
    this.numero = numero;
    this.titular = titular;
    this.saldo = saldo;
  }

  depositar(monto) {
    this.saldo += monto;
  }

  retirar(monto) {
    if (monto <= this.saldo) {
      this.saldo -= monto;
    } else {
      console.log("Fondos insuficientes");
    }
  }

  transferir(monto, destino) {
    if (monto <= this.saldo) {
      this.saldo -= monto;
      destino.saldo += monto;
    } else {
      console.log("No se puede transferir");
    }
  }
}

// Crear cuentas
const cuenta1 = new CuentaBancaria("001", "Ana", 100000);
const cuenta2 = new CuentaBancaria("002", "Luis", 50000);

// Operaciones
cuenta1.depositar(1000);   // 1200
cuenta1.retirar(5200);     // 1100
cuenta1.transferir(300, cuenta2); // 800 y 800

// Mostrar resultados sin {}
console.log(`Cuenta 1: ${cuenta1.titular} - Saldo: $${cuenta1.saldo}`);
console.log(`Cuenta 2: ${cuenta2.titular} - Saldo: $${cuenta2.saldo}`);