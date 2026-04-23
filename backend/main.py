from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional
import time
import random
import hashlib

app = FastAPI(title="NexusPay API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Simulated cross-border payment system
class PaymentGateway:
    def __init__(self):
        self.transactions = []
        self.currencies = {
            'USD': {'rate': 1.0, 'symbol': '$'},
            'EUR': {'rate': 0.92, 'symbol': '€'},
            'GBP': {'rate': 0.79, 'symbol': '£'},
            'JPY': {'rate': 149.50, 'symbol': '¥'},
            'CHF': {'rate': 0.88, 'symbol': 'Fr'}
        }
        self.initialize_transactions()
    
    def initialize_transactions(self):
        """Initialize sample transactions"""
        self.transactions = [
            {
                "id": 1,
                "from": "US",
                "to": "DE",
                "amount": 5000,
                "currency": "USD",
                "fee": 25,
                "status": "completed",
                "settlement_time": 12,
                "timestamp": time.time() - 3600
            },
            {
                "id": 2,
                "from": "UK",
                "to": "FR",
                "amount": 3500,
                "currency": "GBP",
                "fee": 18,
                "status": "completed",
                "settlement_time": 8,
                "timestamp": time.time() - 7200
            },
            {
                "id": 3,
                "from": "JP",
                "to": "US",
                "amount": 1000000,
                "currency": "JPY",
                "fee": 50,
                "status": "pending",
                "settlement_time": 15,
                "timestamp": time.time() - 1800
            },
            {
                "id": 4,
                "from": "US",
                "to": "CN",
                "amount": 15000,
                "currency": "USD",
                "fee": 75,
                "status": "completed",
                "settlement_time": 20,
                "timestamp": time.time() - 5400
            },
            {
                "id": 5,
                "from": "DE",
                "to": "IT",
                "amount": 4200,
                "currency": "EUR",
                "fee": 21,
                "status": "completed",
                "settlement_time": 10,
                "timestamp": time.time() - 9000
            }
        ]
    
    def convert_currency(self, amount, from_currency, to_currency):
        """
        Convert between currencies.
        In production, this would:
        - Use real-time FX rates
        - Integrate with forex APIs
        - Include spread and fees
        - Handle rate limits
        """
        from_rate = self.currencies[from_currency]['rate']
        to_rate = self.currencies[to_currency]['rate']
        converted = (amount / from_rate) * to_rate
        return round(converted, 2)
    
    def calculate_fee(self, amount, currency):
        """
        Calculate transaction fee.
        In production, this would:
        - Use tiered fee structure
        - Consider VIP status
        - Include network fees
        - Apply promotions
        """
        base_fee = 0.005  # 0.5%
        min_fee = 5
        max_fee = 100
        fee = max(min_fee, min(max_fee, amount * base_fee))
        return round(fee, 2)
    
    def process_payment(self, payment_data):
        """
        Process cross-border payment.
        In production, this would:
        - Validate KYC/AML requirements
        - Check sanctions lists
        - Execute blockchain transaction
        - Update ledger
        - Notify parties
        """
        # Simulate processing
        settlement_time = random.randint(5, 30)
        
        transaction = {
            "id": len(self.transactions) + 1,
            "from": payment_data['from_country'],
            "to": payment_data['to_country'],
            "amount": payment_data['amount'],
            "currency": payment_data['from_currency'],
            "converted_amount": self.convert_currency(
                payment_data['amount'],
                payment_data['from_currency'],
                payment_data['to_currency']
            ),
            "fee": self.calculate_fee(payment_data['amount'], payment_data['from_currency']),
            "status": "completed",
            "settlement_time": settlement_time,
            "timestamp": time.time(),
            "transaction_hash": hashlib.sha256(str(time.time()).encode()).hexdigest()[:32]
        }
        
        self.transactions.append(transaction)
        return transaction

gateway = PaymentGateway()

class TransferRequest(BaseModel):
    amount: float
    from_currency: str
    to_currency: str
    recipient: str

@app.get("/")
async def root():
    return {"message": "NexusPay API - Cross-Border Payment Gateway"}

@app.get("/transactions")
async def get_transactions():
    """
    Get all transactions.
    In production, this would:
    - Query blockchain ledger
    - Include pagination
    - Filter by user
    - Provide search
    """
    return gateway.transactions

@app.get("/stats")
async def get_payment_stats():
    """
    Get payment statistics.
    In production, this would:
    - Aggregate blockchain data
    - Calculate volume metrics
    - Provide analytics
    - Include compliance data
    """
    return {
        "total_volume": 35000000,
        "total_transactions": 125000,
        "avg_settlement": 12,
        "success_rate": 99.7,
        "active_currencies": 45,
        "supported_countries": 180
    }

@app.get("/currencies")
async def get_currencies():
    """
    Get supported currencies.
    In production, this would:
    - Query forex API
    - Include real-time rates
    - Show availability
    - Provide limits
    """
    return [
        {"code": "USD", "name": "US Dollar", "rate": 1.0, "symbol": "$"},
        {"code": "EUR", "name": "Euro", "rate": 0.92, "symbol": "€"},
        {"code": "GBP", "name": "British Pound", "rate": 0.79, "symbol": "£"},
        {"code": "JPY", "name": "Japanese Yen", "rate": 149.50, "symbol": "¥"},
        {"code": "CHF", "name": "Swiss Franc", "rate": 0.88, "symbol": "Fr"}
    ]

@app.post("/transfer")
async def send_payment(request: TransferRequest):
    """
    Send cross-border payment.
    In production, this would:
    - Validate sender identity
    - Check recipient exists
    - Perform KYC/AML checks
    - Execute on blockchain
    - Provide transaction receipt
    """
    if request.from_currency not in gateway.currencies:
        raise HTTPException(status_code=400, detail="Unsupported currency")
    
    if request.to_currency not in gateway.currencies:
        raise HTTPException(status_code=400, detail="Unsupported currency")
    
    payment_data = {
        "amount": request.amount,
        "from_currency": request.from_currency,
        "to_currency": request.to_currency,
        "from_country": "US",
        "to_country": "DE",
        "recipient": request.recipient
    }
    
    transaction = gateway.process_payment(payment_data)
    
    return {
        "success": True,
        "transaction": transaction,
        "estimated_arrival": f"{transaction['settlement_time']} seconds",
        "exchange_rate": gateway.currencies[request.to_currency]['rate']
    }

@app.get("/rates")
async def get_exchange_rates():
    """
    Get current exchange rates.
    In production, this would:
    - Query real-time forex API
    - Include historical data
    - Provide forecasts
    - Show spreads
    """
    return gateway.currencies

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8011)
