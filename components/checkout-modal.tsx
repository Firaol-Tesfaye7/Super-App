"use client"

import { useState } from "react"
import { useApp } from "@/lib/app-context"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  CheckCircle2,
  Copy,
  CreditCard,
  Clock,
  ShoppingBag,
  AlertCircle,
  ArrowRight,
  Banknote,
} from "lucide-react"

type CheckoutStep = "cart" | "payment" | "confirm" | "success"

export function CheckoutModal() {
  const {
    isCheckoutOpen,
    setIsCheckoutOpen,
    cart,
    cartTotal,
    clearCart,
    bankAccounts,
    addOrder,
    activeModule,
  } = useApp()

  const [step, setStep] = useState<CheckoutStep>("cart")
  const [selectedBank, setSelectedBank] = useState("")
  const [customerName, setCustomerName] = useState("")
  const [customerPhone, setCustomerPhone] = useState("")
  const [transactionRef, setTransactionRef] = useState("")
  const [copied, setCopied] = useState<string | null>(null)

  const selectedBankAccount = bankAccounts.find(b => b.bankName === selectedBank)

  const copyToClipboard = (text: string, field: string) => {
    navigator.clipboard.writeText(text)
    setCopied(field)
    setTimeout(() => setCopied(null), 2000)
  }

  const handleClose = () => {
    setIsCheckoutOpen(false)
    setStep("cart")
    setSelectedBank("")
    setCustomerName("")
    setCustomerPhone("")
    setTransactionRef("")
  }

  const handlePlaceOrder = () => {
    addOrder({
      items: cart,
      total: cartTotal,
      status: "pending",
      customerName,
      customerPhone,
      paymentMethod: selectedBank,
      transactionRef,
      module: activeModule,
    })
    clearCart()
    setStep("success")
  }

  const isFormValid = customerName && customerPhone && selectedBank && transactionRef

  return (
    <Dialog open={isCheckoutOpen} onOpenChange={handleClose}>
      <DialogContent className="max-w-md max-h-[90vh] overflow-y-auto bg-background border-border">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            {step === "cart" && <><ShoppingBag className="h-5 w-5 text-primary" /> Your Cart</>}
            {step === "payment" && <><CreditCard className="h-5 w-5 text-primary" /> Payment Details</>}
            {step === "confirm" && <><AlertCircle className="h-5 w-5 text-amber-500" /> Confirm Order</>}
            {step === "success" && <><CheckCircle2 className="h-5 w-5 text-emerald-500" /> Order Placed</>}
          </DialogTitle>
          <DialogDescription className="sr-only">
            Complete your purchase with secure payment
          </DialogDescription>
        </DialogHeader>

        {/* Cart Step */}
        {step === "cart" && (
          <div className="space-y-4">
            {cart.length === 0 ? (
              <div className="py-8 text-center">
                <ShoppingBag className="h-12 w-12 mx-auto text-muted-foreground mb-3" />
                <p className="text-muted-foreground">Your cart is empty</p>
              </div>
            ) : (
              <>
                <div className="space-y-3 max-h-64 overflow-y-auto">
                  {cart.map((item) => (
                    <Card key={item.id} className="p-3 bg-secondary/50 border-border/50">
                      <div className="flex justify-between items-start">
                        <div>
                          <p className="font-medium">{item.name}</p>
                          <p className="text-sm text-muted-foreground">
                            {item.quantity} x {item.price.toLocaleString()} ETB
                          </p>
                        </div>
                        <p className="font-semibold">
                          {(item.price * item.quantity).toLocaleString()} ETB
                        </p>
                      </div>
                    </Card>
                  ))}
                </div>

                <div className="border-t border-border pt-4">
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span>{cartTotal.toLocaleString()} ETB</span>
                  </div>
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-muted-foreground">Service Fee</span>
                    <span>50 ETB</span>
                  </div>
                  <div className="flex justify-between items-center text-lg font-bold">
                    <span>Total</span>
                    <span className="text-primary">{(cartTotal + 50).toLocaleString()} ETB</span>
                  </div>
                </div>

                <Button className="w-full" size="lg" onClick={() => setStep("payment")}>
                  Proceed to Payment
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </>
            )}
          </div>
        )}

        {/* Payment Step */}
        {step === "payment" && (
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Your Full Name</Label>
              <Input
                placeholder="Enter your full name"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                className="bg-secondary border-border"
              />
            </div>

            <div className="space-y-2">
              <Label>Phone Number</Label>
              <Input
                placeholder="09XXXXXXXX"
                value={customerPhone}
                onChange={(e) => setCustomerPhone(e.target.value)}
                className="bg-secondary border-border"
              />
            </div>

            <div className="space-y-2">
              <Label>Select Payment Method</Label>
              <Select value={selectedBank} onValueChange={setSelectedBank}>
                <SelectTrigger className="bg-secondary border-border">
                  <SelectValue placeholder="Choose a bank/payment method" />
                </SelectTrigger>
                <SelectContent>
                  {bankAccounts.map((bank) => (
                    <SelectItem key={bank.bankName} value={bank.bankName}>
                      {bank.bankName}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {selectedBankAccount && (
              <Card className="p-4 bg-primary/5 border-primary/20">
                <div className="flex items-center gap-2 mb-3">
                  <Banknote className="h-5 w-5 text-primary" />
                  <span className="font-semibold text-primary">Transfer Details</span>
                </div>
                
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Bank</span>
                    <span className="font-medium">{selectedBankAccount.bankName}</span>
                  </div>
                  
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Account Number</span>
                    <div className="flex items-center gap-2">
                      <span className="font-mono font-bold text-lg">{selectedBankAccount.accountNumber}</span>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8"
                        onClick={() => copyToClipboard(selectedBankAccount.accountNumber, "account")}
                      >
                        {copied === "account" ? (
                          <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                        ) : (
                          <Copy className="h-4 w-4" />
                        )}
                      </Button>
                    </div>
                  </div>
                  
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Account Name</span>
                    <span className="font-medium">{selectedBankAccount.accountName}</span>
                  </div>
                  
                  <div className="flex justify-between items-center pt-2 border-t border-border">
                    <span className="text-sm text-muted-foreground">Amount to Transfer</span>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-lg text-primary">{(cartTotal + 50).toLocaleString()} ETB</span>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8"
                        onClick={() => copyToClipboard((cartTotal + 50).toString(), "amount")}
                      >
                        {copied === "amount" ? (
                          <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                        ) : (
                          <Copy className="h-4 w-4" />
                        )}
                      </Button>
                    </div>
                  </div>
                </div>

                <div className="mt-4 p-3 bg-amber-500/10 rounded-lg border border-amber-500/20">
                  <p className="text-xs text-amber-600 dark:text-amber-400">
                    Please transfer the exact amount shown above. After transfer, enter your transaction reference below.
                  </p>
                </div>
              </Card>
            )}

            <div className="space-y-2">
              <Label>Transaction Reference / Receipt Number</Label>
              <Input
                placeholder="Enter transaction reference"
                value={transactionRef}
                onChange={(e) => setTransactionRef(e.target.value)}
                className="bg-secondary border-border"
              />
              <p className="text-xs text-muted-foreground">
                Enter the reference number from your bank/Telebirr receipt
              </p>
            </div>

            <div className="flex gap-3 pt-2">
              <Button variant="outline" className="flex-1" onClick={() => setStep("cart")}>
                Back
              </Button>
              <Button 
                className="flex-1" 
                disabled={!isFormValid}
                onClick={() => setStep("confirm")}
              >
                Continue
              </Button>
            </div>
          </div>
        )}

        {/* Confirm Step */}
        {step === "confirm" && (
          <div className="space-y-4">
            <Card className="p-4 bg-secondary/50 border-border/50">
              <h3 className="font-semibold mb-3">Order Summary</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Items</span>
                  <span>{cart.length} items</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Total Amount</span>
                  <span className="font-bold">{(cartTotal + 50).toLocaleString()} ETB</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Payment Method</span>
                  <span>{selectedBank}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Transaction Ref</span>
                  <span className="font-mono">{transactionRef}</span>
                </div>
              </div>
            </Card>

            <Card className="p-4 bg-secondary/50 border-border/50">
              <h3 className="font-semibold mb-3">Customer Details</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Name</span>
                  <span>{customerName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Phone</span>
                  <span>{customerPhone}</span>
                </div>
              </div>
            </Card>

            <div className="p-4 bg-amber-500/10 rounded-lg border border-amber-500/20">
              <div className="flex gap-3">
                <Clock className="h-5 w-5 text-amber-500 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium text-amber-600 dark:text-amber-400">Pending Approval</p>
                  <p className="text-sm text-muted-foreground mt-1">
                    Your order will be reviewed by our team. Once your payment is verified, your order will be processed.
                  </p>
                </div>
              </div>
            </div>

            <div className="flex gap-3">
              <Button variant="outline" className="flex-1" onClick={() => setStep("payment")}>
                Back
              </Button>
              <Button className="flex-1" onClick={handlePlaceOrder}>
                Place Order
              </Button>
            </div>
          </div>
        )}

        {/* Success Step */}
        {step === "success" && (
          <div className="text-center py-6">
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 className="h-8 w-8 text-emerald-500" />
            </div>
            <h3 className="text-xl font-bold mb-2">Order Placed Successfully!</h3>
            <p className="text-muted-foreground mb-6">
              Your order is pending admin approval. We will notify you once it&apos;s confirmed.
            </p>
            
            <Badge variant="secondary" className="mb-6">
              <Clock className="h-3 w-3 mr-1" />
              Estimated approval: 5-15 minutes
            </Badge>

            <Button className="w-full" onClick={handleClose}>
              Continue Shopping
            </Button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}
