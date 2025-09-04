interface PaymentMethod {
    pay():void;
}

class CreditCardPayment implements PaymentMethod {
    pay(): void {
        console.log("Credit card payment")
    }
}

class PaypalPayment implements PaymentMethod {
    pay(): void {
        console.log("paypal payment")
    }
}

class CryptoPayment implements PaymentMethod {
    pay(): void {
        console.log("crypto payment")
    }
}

class Payment {
    private paymentMethod: PaymentMethod;

    constructor(paymentMethod: PaymentMethod) {
        this.paymentMethod = paymentMethod
    }

    setPayment(paymentMethod: PaymentMethod) {
        this.paymentMethod = paymentMethod
    }

    pay() {
        this.paymentMethod.pay()
    }
}

// Usage

const payemnt = new Payment(new CreditCardPayment())
payemnt.pay()

payemnt.setPayment(new PaypalPayment())
payemnt.pay()