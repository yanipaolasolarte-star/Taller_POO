class CuentaBancaria {
  constructor(numero, saldo) {
    this.numero = numero;
    this.saldo = saldo;
  }

  depositar(monto) { this.saldo += monto; }
  retirar(monto) { if (monto <= this.saldo) this.saldo -= monto; }
}

let cuenta = new CuentaBancaria("123", 100);
cuenta.depositar(50);
cuenta.retirar(30);

console.log(cuenta.saldo);