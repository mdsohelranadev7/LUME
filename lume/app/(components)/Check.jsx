'use client'

import React, { useMemo, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import Container from './Container'
import logo from '@/public/Logo.png'
import bag from '@/public/bag.png'
import shoe from '@/public/shoe.png'
import headphone from '@/public/headphone.png'
import {
  FiAlertCircle,
  FiCheck,
  FiCheckCircle,
  FiChevronDown,
  FiCreditCard,
  FiInfo,
  FiLock,
  FiShield,
  FiTag,
  FiTruck,
  FiZap,
} from 'react-icons/fi'

const FREE_SHIPPING_THRESHOLD = 75
const TAX_RATE = 0.08

const PROMO_CODES = {
  LUME15: { code: 'LUME15', rate: 0.15, label: '15% off' },
  LUME10: { code: 'LUME10', rate: 0.1, label: '10% off' },
  WELCOME15: { code: 'WELCOME15', rate: 0.15, label: '15% off' },
}

const DEFAULT_ORDER_ITEMS = [
  {
    id: 'mara-leather-tote',
    name: 'Mara Leather Tote',
    variant: 'Caramel · Standard',
    price: 189,
    quantity: 1,
    img: bag,
  },
  {
    id: 'cloud-runner-sneaker',
    name: 'Cloud Runner Sneaker',
    variant: 'Chalk · EU 41',
    price: 129,
    quantity: 1,
    img: shoe,
  },
  {
    id: 'halo-anc-headphones',
    name: 'Halo ANC Headphones',
    variant: 'Oat',
    price: 249,
    quantity: 1,
    img: headphone,
  },
]

const SHIPPING_OPTIONS = [
  {
    id: 'express',
    title: 'Express delivery',
    description: 'Arrives Fri, Dec 18 · tracked',
    baseCost: 15,
    icon: FiZap,
  },
  {
    id: 'standard',
    title: 'Standard delivery',
    description: '3–5 business days · carbon neutral',
    baseCost: 8,
    icon: FiTruck,
  },
]

const STEPPER_ITEMS = [
  { id: 1, label: 'Cart' },
  { id: 2, label: 'Information' },
  { id: 3, label: 'Shipping' },
  { id: 4, label: 'Payment' },
  { id: 5, label: 'Review' },
]

const COUNTRIES = ['United States', 'United Kingdom', 'Canada', 'Denmark', 'Australia']
const US_STATES = ['NY', 'CA', 'TX', 'FL', 'WA', 'IL', 'MA']

const formatCardNumber = (value) => {
  const digits = value.replace(/\D/g, '').slice(0, 16)
  return digits.replace(/(\d{4})(?=\d)/g, '$1 ')
}

const formatExpiry = (value) => {
  const digits = value.replace(/\D/g, '').slice(0, 4)
  if (digits.length <= 2) return digits
  return `${digits.slice(0, 2)} / ${digits.slice(2)}`
}

const Check = ({ initialItems = DEFAULT_ORDER_ITEMS }) => {
  const [items] = useState(initialItems)

  // Contact state
  const [isEditingContact, setIsEditingContact] = useState(false)
  const [contact, setContact] = useState({
    email: 'sofia.morgan@email.com',
    phone: '+1 (555) 201-4482',
  })

  // Delivery address state
  const [addressEditable, setAddressEditable] = useState(true)
  const [address, setAddress] = useState({
    country: 'United States',
    firstName: 'Sofia',
    lastName: 'Morgan',
    street: '248 Mercer Street',
    apartment: 'Apt 4B',
    city: 'New York',
    state: 'NY',
    zip: '10012',
  })

  // Shipping & Payment state
  const [shippingMethod, setShippingMethod] = useState('express')
  const [paymentMethod, setPaymentMethod] = useState('card')
  const [cardDetails, setCardDetails] = useState({
    number: '4242 4242 4242 4242',
    expiry: '08 / 29',
    cvc: '',
    name: 'Sofia Morgan',
  })
  const [billingSameAsDelivery, setBillingSameAsDelivery] = useState(true)
  const [billingAddress, setBillingAddress] = useState({
    street: '',
    city: '',
    zip: '',
  })

  // Promo state
  const [appliedPromo, setAppliedPromo] = useState(PROMO_CODES.LUME15)
  const [promoInput, setPromoInput] = useState('')
  const [promoFeedback, setPromoFeedback] = useState('')

  // Form submission & validation state
  const [errors, setErrors] = useState({})
  const [activeStep, setActiveStep] = useState(4)
  const [orderConfirmation, setOrderConfirmation] = useState(null)

  const subtotal = useMemo(
    () => items.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [items]
  )

  const selectedShippingOption =
    SHIPPING_OPTIONS.find((opt) => opt.id === shippingMethod) || SHIPPING_OPTIONS[0]

  const qualifiesForFreeShipping = subtotal >= FREE_SHIPPING_THRESHOLD
  const shippingCost =
    items.length === 0 || qualifiesForFreeShipping ? 0 : selectedShippingOption.baseCost
  const estimatedTax = subtotal * TAX_RATE
  const discountAmount = appliedPromo ? subtotal * appliedPromo.rate : 0
  const total = Math.max(0, subtotal + shippingCost + estimatedTax - discountAmount)

  const clearFieldError = (field) => {
    if (!errors[field]) return
    setErrors((prev) => {
      const next = { ...prev }
      delete next[field]
      return next
    })
  }

  const handleApplyPromo = (e) => {
    e.preventDefault()
    const code = promoInput.trim().toUpperCase()
    if (!code) {
      setPromoFeedback('Enter a promo code (try LUME15 or LUME10).')
      return
    }
    const found = PROMO_CODES[code]
    if (found) {
      setAppliedPromo(found)
      setPromoInput('')
      setPromoFeedback('')
    } else {
      setPromoFeedback('Invalid code. Try LUME15, LUME10, or WELCOME15.')
    }
  }

  const validateCheckout = (methodOverride) => {
    const nextErrors = {}
    const effectivePayment = methodOverride || paymentMethod

    if (!contact.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact.email)) {
      nextErrors.email = 'Please enter a valid email address.'
      setIsEditingContact(true)
    }
    if (!contact.phone.trim()) {
      nextErrors.phone = 'Please enter a contact phone number.'
      setIsEditingContact(true)
    }

    if (!address.firstName.trim()) nextErrors.firstName = 'First name is required.'
    if (!address.lastName.trim()) nextErrors.lastName = 'Last name is required.'
    if (!address.street.trim()) nextErrors.street = 'Street address is required.'
    if (!address.city.trim()) nextErrors.city = 'City is required.'
    if (!address.zip.trim()) nextErrors.zip = 'ZIP code is required.'

    if (effectivePayment === 'card') {
      const rawCard = cardDetails.number.replace(/\s/g, '')
      if (rawCard.length < 13) {
        nextErrors.cardNumber = 'Enter a valid card number.'
      }
      if (!/^\d{2}\s\/\s\d{2}$/.test(cardDetails.expiry)) {
        nextErrors.expiry = 'Use MM / YY format.'
      }
      if (!/^\d{3,4}$/.test(cardDetails.cvc.trim())) {
        nextErrors.cvc = 'Enter a 3 or 4 digit CVC.'
      }
      if (!cardDetails.name.trim()) {
        nextErrors.cardName = 'Name on card is required.'
      }
      if (!billingSameAsDelivery) {
        if (!billingAddress.street.trim()) nextErrors.billingStreet = 'Billing street is required.'
        if (!billingAddress.city.trim()) nextErrors.billingCity = 'Billing city is required.'
        if (!billingAddress.zip.trim()) nextErrors.billingZip = 'Billing ZIP is required.'
      }
    }

    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  const handlePlaceOrder = (e, expressLabel = null) => {
    if (e) e.preventDefault()

    const isExpress = Boolean(expressLabel)
    const isValid = validateCheckout(isExpress ? 'express' : paymentMethod)

    if (!isValid) {
      setOrderConfirmation(null)
      return
    }

    setActiveStep(5)
    setOrderConfirmation({
      orderNumber: `LM-${String(Math.round(total * 100)).padStart(6, '4')}`,
      method: expressLabel || (paymentMethod === 'card' ? 'Card' : paymentMethod === 'klarna' ? 'Klarna · Pay in 4' : 'PayPal'),
      total: total.toFixed(2),
      email: contact.email,
      shipping: selectedShippingOption.title,
    })
  }

  return (
    <div className="bg-bgprimary text-primary min-h-screen flex flex-col overflow-x-hidden">
      {/* Top Checkout Header & Stepper */}
      <header className="border-b border-[#E5E0D5] bg-bgprimary/95 py-4 sm:py-5">
        <Container className="px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Link href="/" className="shrink-0" aria-label="lumé home">
              <Image src={logo} width={74} height={42} alt="lumé" />
            </Link>

            {/* Progress Stepper */}
            <nav
              aria-label="Checkout progress"
              className="order-3 w-full lg:order-2 lg:w-auto flex items-center justify-center gap-1.5 sm:gap-2.5 overflow-x-auto py-1"
            >
              {STEPPER_ITEMS.map((step, index) => {
                const isCompleted = step.id < activeStep
                const isCurrent = step.id === activeStep

                return (
                  <div key={step.id} className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
                    <div className="flex items-center gap-1.5">
                      <span
                        className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-semibold transition-colors ${
                          isCompleted
                            ? 'bg-primary text-grn'
                            : isCurrent
                              ? 'bg-grn text-primary'
                              : 'bg-[#E8E3D8] text-[#7D786F]'
                        }`}
                      >
                        {isCompleted ? <FiCheck className="text-[11px] stroke-[2.5]" /> : step.id}
                      </span>
                      <span
                        className={`text-[12px] sm:text-[13px] ${
                          isCurrent
                            ? 'font-semibold text-primary'
                            : isCompleted
                              ? 'font-medium text-primary'
                              : 'text-[#8C877E]'
                        }`}
                      >
                        {step.label}
                      </span>
                    </div>

                    {index < STEPPER_ITEMS.length - 1 && (
                      <span className="w-4 sm:w-7 h-px bg-[#D7D1C4]" aria-hidden="true" />
                    )}
                  </div>
                )
              })}
            </nav>

            <div className="order-2 lg:order-3 inline-flex items-center gap-1.5 text-[12px] sm:text-[13px] font-medium text-[#55514A]">
              <FiLock className="text-xs" />
              <span>Secure checkout</span>
            </div>
          </div>
        </Container>
      </header>

      {/* Main Checkout Content */}
      <main className="flex-1 py-8 sm:py-12">
        <Container className="px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.42fr)_minmax(0,1fr)] gap-8 lg:gap-10 items-start">
            {/* Left Column: Checkout Form */}
            <form onSubmit={(e) => handlePlaceOrder(e)} noValidate className="space-y-5">
              <div>
                <h1 className="font-serif text-3xl sm:text-4xl lg:text-[42px] leading-tight tracking-tight text-primary">
                  Almost there — <span className="italic font-normal">let’s get it to you.</span>
                </h1>
              </div>

              {/* Express Checkout Buttons */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={() => handlePlaceOrder(null, 'Apple Pay')}
                  className="h-12 rounded-2xl bg-primary text-white text-[14px] font-semibold hover:bg-neutral-800 transition cursor-pointer"
                >
                  Apple Pay
                </button>
                <button
                  type="button"
                  onClick={() => handlePlaceOrder(null, 'G Pay')}
                  className="h-12 rounded-2xl bg-white text-primary border border-[#E5E0D5] text-[14px] font-semibold hover:bg-[#FAF8F4] transition cursor-pointer"
                >
                  G Pay
                </button>
                <button
                  type="button"
                  onClick={() => handlePlaceOrder(null, 'PayPal')}
                  className="h-12 rounded-2xl bg-grn text-primary text-[14px] font-semibold hover:brightness-95 transition cursor-pointer"
                >
                  PayPal
                </button>
              </div>

              <div className="flex items-center gap-3 py-1">
                <span className="h-px flex-1 bg-[#DED8CA]" />
                <span className="text-[12px] font-medium text-[#7D786F]">or pay with card</span>
                <span className="h-px flex-1 bg-[#DED8CA]" />
              </div>

              {/* 1. Contact */}
              <section className="rounded-3xl bg-white border border-[#E5E0D5] p-5 sm:p-6 shadow-[0_2px_14px_rgba(17,17,17,0.03)]">
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <span className="w-5 h-5 rounded-full bg-primary text-white text-[11px] font-semibold flex items-center justify-center">
                      1
                    </span>
                    <h2 className="text-[16px] sm:text-[17px] font-semibold text-primary">
                      Contact
                    </h2>
                  </div>

                  <button
                    type="button"
                    onClick={() => setIsEditingContact((prev) => !prev)}
                    className="text-[12px] font-medium text-primary underline underline-offset-4 hover:text-[#6B675F] cursor-pointer"
                  >
                    {isEditingContact ? 'Done' : 'Edit'}
                  </button>
                </div>

                {!isEditingContact ? (
                  <p className="mt-3 text-[13px] text-[#6B675F]">
                    {contact.email} · {contact.phone}
                  </p>
                ) : (
                  <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <label className="flex flex-col gap-1.5">
                      <span className="text-[11px] font-medium text-[#6B675F]">Email address</span>
                      <input
                        type="email"
                        value={contact.email}
                        onChange={(e) => {
                          setContact((prev) => ({ ...prev, email: e.target.value }))
                          clearFieldError('email')
                        }}
                        placeholder="you@example.com"
                        className="h-11 rounded-xl bg-[#F4F1EA] border border-[#E5E0D5] px-3.5 text-[13px] text-primary focus:outline-none focus:border-primary"
                      />
                      {errors.email && (
                        <span className="text-[11px] text-red-600">{errors.email}</span>
                      )}
                    </label>

                    <label className="flex flex-col gap-1.5">
                      <span className="text-[11px] font-medium text-[#6B675F]">Phone number</span>
                      <input
                        type="tel"
                        value={contact.phone}
                        onChange={(e) => {
                          setContact((prev) => ({ ...prev, phone: e.target.value }))
                          clearFieldError('phone')
                        }}
                        placeholder="+1 (555) 000-0000"
                        className="h-11 rounded-xl bg-[#F4F1EA] border border-[#E5E0D5] px-3.5 text-[13px] text-primary focus:outline-none focus:border-primary"
                      />
                      {errors.phone && (
                        <span className="text-[11px] text-red-600">{errors.phone}</span>
                      )}
                    </label>
                  </div>
                )}
              </section>

              {/* 2. Delivery address */}
              <section className="rounded-3xl bg-white border border-[#E5E0D5] p-5 sm:p-6 shadow-[0_2px_14px_rgba(17,17,17,0.03)]">
                <div className="flex items-center justify-between gap-4 mb-4">
                  <div className="flex items-center gap-3">
                    <span className="w-5 h-5 rounded-full bg-primary text-white text-[11px] font-semibold flex items-center justify-center">
                      2
                    </span>
                    <h2 className="text-[16px] sm:text-[17px] font-semibold text-primary">
                      Delivery address
                    </h2>
                  </div>

                  <button
                    type="button"
                    onClick={() => setAddressEditable((prev) => !prev)}
                    className="text-[12px] font-medium text-primary underline underline-offset-4 hover:text-[#6B675F] cursor-pointer"
                  >
                    {addressEditable ? 'Collapse' : 'Edit'}
                  </button>
                </div>

                {!addressEditable ? (
                  <p className="text-[13px] text-[#6B675F]">
                    {address.firstName} {address.lastName} · {address.street}
                    {address.apartment ? `, ${address.apartment}` : ''}, {address.city},{' '}
                    {address.state} {address.zip}, {address.country}
                  </p>
                ) : (
                  <div className="space-y-3.5">
                    <label className="flex flex-col gap-1.5">
                      <span className="text-[11px] font-medium text-[#6B675F]">
                        Country / region
                      </span>
                      <div className="relative">
                        <select
                          value={address.country}
                          onChange={(e) =>
                            setAddress((prev) => ({ ...prev, country: e.target.value }))
                          }
                          className="h-11 w-full appearance-none rounded-xl bg-[#F4F1EA] border border-[#E5E0D5] px-3.5 pr-9 text-[13px] text-primary focus:outline-none focus:border-primary cursor-pointer"
                        >
                          {COUNTRIES.map((country) => (
                            <option key={country} value={country}>
                              {country}
                            </option>
                          ))}
                        </select>
                        <FiChevronDown className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#6B675F] pointer-events-none" />
                      </div>
                    </label>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <label className="flex flex-col gap-1.5">
                        <span className="text-[11px] font-medium text-[#6B675F]">First name</span>
                        <input
                          type="text"
                          value={address.firstName}
                          onChange={(e) => {
                            setAddress((prev) => ({ ...prev, firstName: e.target.value }))
                            clearFieldError('firstName')
                          }}
                          placeholder="First name"
                          className="h-11 w-full rounded-xl bg-[#F4F1EA] border border-[#E5E0D5] px-3.5 text-[13px] text-primary focus:outline-none focus:border-primary"
                        />
                        {errors.firstName && (
                          <span className="text-[11px] text-red-600">{errors.firstName}</span>
                        )}
                      </label>

                      <label className="flex flex-col gap-1.5">
                        <span className="text-[11px] font-medium text-[#6B675F]">Last name</span>
                        <input
                          type="text"
                          value={address.lastName}
                          onChange={(e) => {
                            setAddress((prev) => ({ ...prev, lastName: e.target.value }))
                            clearFieldError('lastName')
                          }}
                          placeholder="Last name"
                          className="h-11 w-full rounded-xl bg-[#F4F1EA] border border-[#E5E0D5] px-3.5 text-[13px] text-primary focus:outline-none focus:border-primary"
                        />
                        {errors.lastName && (
                          <span className="text-[11px] text-red-600">{errors.lastName}</span>
                        )}
                      </label>
                    </div>

                    <label className="flex flex-col gap-1.5">
                      <span className="text-[11px] font-medium text-[#6B675F]">Address</span>
                      <input
                        type="text"
                        value={address.street}
                        onChange={(e) => {
                          setAddress((prev) => ({ ...prev, street: e.target.value }))
                          clearFieldError('street')
                        }}
                        placeholder="Street address"
                        className="h-11 w-full rounded-xl bg-[#F4F1EA] border border-[#E5E0D5] px-3.5 text-[13px] text-primary focus:outline-none focus:border-primary"
                      />
                      {errors.street && (
                        <span className="text-[11px] text-red-600">{errors.street}</span>
                      )}
                    </label>

                    <label className="flex flex-col gap-1.5">
                      <span className="text-[11px] font-medium text-[#6B675F]">
                        Apartment, suite (optional)
                      </span>
                      <input
                        type="text"
                        value={address.apartment}
                        onChange={(e) =>
                          setAddress((prev) => ({ ...prev, apartment: e.target.value }))
                        }
                        placeholder="Apartment, suite, unit, etc."
                        className="h-11 w-full rounded-xl bg-[#F4F1EA] border border-[#E5E0D5] px-3.5 text-[13px] text-primary focus:outline-none focus:border-primary"
                      />
                    </label>

                    <div className="grid grid-cols-1 sm:grid-cols-[1.2fr_0.8fr_1fr] gap-3">
                      <label className="flex flex-col gap-1.5">
                        <span className="text-[11px] font-medium text-[#6B675F]">City</span>
                        <input
                          type="text"
                          value={address.city}
                          onChange={(e) => {
                            setAddress((prev) => ({ ...prev, city: e.target.value }))
                            clearFieldError('city')
                          }}
                          placeholder="City"
                          className="h-11 w-full rounded-xl bg-[#F4F1EA] border border-[#E5E0D5] px-3.5 text-[13px] text-primary focus:outline-none focus:border-primary"
                        />
                        {errors.city && (
                          <span className="text-[11px] text-red-600">{errors.city}</span>
                        )}
                      </label>

                      <label className="flex flex-col gap-1.5">
                        <span className="text-[11px] font-medium text-[#6B675F]">State</span>
                        <div className="relative">
                          <select
                            value={address.state}
                            onChange={(e) =>
                              setAddress((prev) => ({ ...prev, state: e.target.value }))
                            }
                            className="h-11 w-full appearance-none rounded-xl bg-[#F4F1EA] border border-[#E5E0D5] px-3.5 pr-8 text-[13px] text-primary focus:outline-none focus:border-primary cursor-pointer"
                          >
                            {US_STATES.map((st) => (
                              <option key={st} value={st}>
                                {st}
                              </option>
                            ))}
                          </select>
                          <FiChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6B675F] pointer-events-none" />
                        </div>
                      </label>

                      <label className="flex flex-col gap-1.5">
                        <span className="text-[11px] font-medium text-[#6B675F]">ZIP code</span>
                        <input
                          type="text"
                          value={address.zip}
                          onChange={(e) => {
                            setAddress((prev) => ({ ...prev, zip: e.target.value }))
                            clearFieldError('zip')
                          }}
                          placeholder="ZIP code"
                          className="h-11 w-full rounded-xl bg-[#F4F1EA] border border-[#E5E0D5] px-3.5 text-[13px] text-primary focus:outline-none focus:border-primary"
                        />
                        {errors.zip && (
                          <span className="text-[11px] text-red-600">{errors.zip}</span>
                        )}
                      </label>
                    </div>
                  </div>
                )}
              </section>

              {/* 3. Shipping method */}
              <section className="rounded-3xl bg-white border border-[#E5E0D5] p-5 sm:p-6 shadow-[0_2px_14px_rgba(17,17,17,0.03)]">
                <div className="flex items-center gap-3 mb-4">
                  <span className="w-5 h-5 rounded-full bg-primary text-white text-[11px] font-semibold flex items-center justify-center">
                    3
                  </span>
                  <h2 className="text-[16px] sm:text-[17px] font-semibold text-primary">
                    Shipping method
                  </h2>
                </div>

                <div className="space-y-3">
                  {SHIPPING_OPTIONS.map((option) => {
                    const isSelected = shippingMethod === option.id
                    const Icon = option.icon
                    const optionCost = qualifiesForFreeShipping ? 0 : option.baseCost

                    return (
                      <label
                        key={option.id}
                        className={`flex items-center gap-3.5 rounded-2xl border px-4 py-3.5 cursor-pointer transition ${
                          isSelected
                            ? 'border-primary bg-[#FAF8F4]'
                            : 'border-[#E5E0D5] bg-white hover:border-[#C9C2B4]'
                        }`}
                      >
                        <input
                          type="radio"
                          name="shippingMethod"
                          value={option.id}
                          checked={isSelected}
                          onChange={() => setShippingMethod(option.id)}
                          className="sr-only"
                        />

                        <span
                          className={`w-4.5 h-4.5 rounded-full border flex items-center justify-center shrink-0 ${
                            isSelected ? 'border-primary bg-white' : 'border-[#CFC9BC] bg-white'
                          }`}
                        >
                          {isSelected && <span className="w-2.5 h-2.5 rounded-full bg-primary" />}
                        </span>

                        <Icon className="text-base text-primary shrink-0" />

                        <span className="flex-1 min-w-0">
                          <span className="block text-[13px] sm:text-[14px] font-semibold text-primary">
                            {option.title}
                          </span>
                          <span className="block text-[11px] sm:text-[12px] text-[#6B675F]">
                            {option.description}
                          </span>
                        </span>

                        <span className="text-[13px] font-semibold text-primary shrink-0">
                          {optionCost === 0 ? 'Free' : `$${optionCost.toFixed(2)}`}
                        </span>
                      </label>
                    )
                  })}
                </div>
              </section>

              {/* 4. Payment */}
              <section className="rounded-3xl bg-white border border-[#E5E0D5] p-5 sm:p-6 shadow-[0_2px_14px_rgba(17,17,17,0.03)]">
                <div className="flex items-center gap-3 mb-4">
                  <span className="w-5 h-5 rounded-full bg-primary text-white text-[11px] font-semibold flex items-center justify-center">
                    4
                  </span>
                  <h2 className="text-[16px] sm:text-[17px] font-semibold text-primary">
                    Payment
                  </h2>
                </div>

                {/* Payment Tabs */}
                <div className="grid grid-cols-3 gap-2.5 mb-4">
                  {[
                    { id: 'card', label: 'Card', icon: FiCreditCard },
                    { id: 'klarna', label: 'Klarna · Pay in 4', icon: null },
                    { id: 'paypal', label: 'PayPal', icon: null },
                  ].map((tab) => {
                    const isActive = paymentMethod === tab.id
                    const TabIcon = tab.icon
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => {
                          setPaymentMethod(tab.id)
                          setErrors({})
                        }}
                        className={`h-10 rounded-xl px-2 text-[12px] sm:text-[13px] font-medium flex items-center justify-center gap-1.5 transition cursor-pointer ${
                          isActive
                            ? 'bg-primary text-white'
                            : 'bg-[#F4F1EA] text-primary hover:bg-[#EAE4D8]'
                        }`}
                      >
                        {TabIcon && <TabIcon className="text-sm shrink-0" />}
                        <span className="truncate">{tab.label}</span>
                      </button>
                    )
                  })}
                </div>

                {paymentMethod === 'card' && (
                  <div className="space-y-3.5">
                    <label className="flex flex-col gap-1.5">
                      <span className="text-[11px] font-medium text-[#6B675F]">Card number</span>
                      <div className="relative">
                        <input
                          type="text"
                          inputMode="numeric"
                          value={cardDetails.number}
                          onChange={(e) => {
                            setCardDetails((prev) => ({
                              ...prev,
                              number: formatCardNumber(e.target.value),
                            }))
                            clearFieldError('cardNumber')
                          }}
                          placeholder="4242 4242 4242 4242"
                          className="h-11 w-full rounded-xl bg-white border border-primary px-3.5 pr-10 text-[13px] text-primary focus:outline-none"
                        />
                        <FiCreditCard className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#6B675F]" />
                      </div>
                      {errors.cardNumber && (
                        <span className="text-[11px] text-red-600">{errors.cardNumber}</span>
                      )}
                    </label>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <label className="flex flex-col gap-1.5">
                        <span className="text-[11px] font-medium text-[#6B675F]">Expiry date</span>
                        <input
                          type="text"
                          inputMode="numeric"
                          value={cardDetails.expiry}
                          onChange={(e) => {
                            setCardDetails((prev) => ({
                              ...prev,
                              expiry: formatExpiry(e.target.value),
                            }))
                            clearFieldError('expiry')
                          }}
                          placeholder="MM / YY"
                          className="h-11 w-full rounded-xl bg-[#F4F1EA] border border-[#E5E0D5] px-3.5 text-[13px] text-primary focus:outline-none focus:border-primary"
                        />
                        {errors.expiry && (
                          <span className="text-[11px] text-red-600">{errors.expiry}</span>
                        )}
                      </label>

                      <label className="flex flex-col gap-1.5">
                        <span className="text-[11px] font-medium text-[#6B675F]">
                          Security code (CVC)
                        </span>
                        <div className="relative">
                          <input
                            type="password"
                            inputMode="numeric"
                            maxLength={4}
                            value={cardDetails.cvc}
                            onChange={(e) => {
                              setCardDetails((prev) => ({
                                ...prev,
                                cvc: e.target.value.replace(/\D/g, '').slice(0, 4),
                              }))
                              clearFieldError('cvc')
                            }}
                            placeholder="•••"
                            className="h-11 w-full rounded-xl bg-[#F4F1EA] border border-[#E5E0D5] px-3.5 pr-9 text-[13px] text-primary focus:outline-none focus:border-primary"
                          />
                          <FiInfo
                            title="3 or 4 digit security code on the back of your card"
                            className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#8E897F]"
                          />
                        </div>
                        {errors.cvc && (
                          <span className="text-[11px] text-red-600">{errors.cvc}</span>
                        )}
                      </label>
                    </div>

                    <label className="flex flex-col gap-1.5">
                      <span className="text-[11px] font-medium text-[#6B675F]">Name on card</span>
                      <input
                        type="text"
                        value={cardDetails.name}
                        onChange={(e) => {
                          setCardDetails((prev) => ({ ...prev, name: e.target.value }))
                          clearFieldError('cardName')
                        }}
                        placeholder="Full name on card"
                        className="h-11 w-full rounded-xl bg-[#F4F1EA] border border-[#E5E0D5] px-3.5 text-[13px] text-primary focus:outline-none focus:border-primary"
                      />
                      {errors.cardName && (
                        <span className="text-[11px] text-red-600">{errors.cardName}</span>
                      )}
                    </label>

                    <label className="flex items-center gap-2.5 pt-1 cursor-pointer select-none">
                      <input
                        type="checkbox"
                        checked={billingSameAsDelivery}
                        onChange={(e) => setBillingSameAsDelivery(e.target.checked)}
                        className="sr-only"
                      />
                      <span
                        className={`w-4 h-4 rounded flex items-center justify-center border transition ${
                          billingSameAsDelivery
                            ? 'bg-primary border-primary text-grn'
                            : 'bg-white border-[#CFC9BC]'
                        }`}
                      >
                        {billingSameAsDelivery && <FiCheck className="text-[11px] stroke-[3]" />}
                      </span>
                      <span className="text-[12px] font-medium text-primary">
                        Billing address same as delivery
                      </span>
                    </label>

                    {!billingSameAsDelivery && (
                      <div className="pt-2 space-y-3 border-t border-[#F0ECE2]">
                        <input
                          type="text"
                          value={billingAddress.street}
                          onChange={(e) => {
                            setBillingAddress((prev) => ({ ...prev, street: e.target.value }))
                            clearFieldError('billingStreet')
                          }}
                          placeholder="Billing street address"
                          className="h-11 w-full rounded-xl bg-[#F4F1EA] border border-[#E5E0D5] px-3.5 text-[13px] text-primary focus:outline-none focus:border-primary"
                        />
                        {errors.billingStreet && (
                          <span className="block text-[11px] text-red-600">
                            {errors.billingStreet}
                          </span>
                        )}
                        <div className="grid grid-cols-2 gap-3">
                          <div>
                            <input
                              type="text"
                              value={billingAddress.city}
                              onChange={(e) => {
                                setBillingAddress((prev) => ({ ...prev, city: e.target.value }))
                                clearFieldError('billingCity')
                              }}
                              placeholder="Billing city"
                              className="h-11 w-full rounded-xl bg-[#F4F1EA] border border-[#E5E0D5] px-3.5 text-[13px] text-primary focus:outline-none focus:border-primary"
                            />
                            {errors.billingCity && (
                              <span className="block text-[11px] text-red-600 mt-1">
                                {errors.billingCity}
                              </span>
                            )}
                          </div>
                          <div>
                            <input
                              type="text"
                              value={billingAddress.zip}
                              onChange={(e) => {
                                setBillingAddress((prev) => ({ ...prev, zip: e.target.value }))
                                clearFieldError('billingZip')
                              }}
                              placeholder="Billing ZIP"
                              className="h-11 w-full rounded-xl bg-[#F4F1EA] border border-[#E5E0D5] px-3.5 text-[13px] text-primary focus:outline-none focus:border-primary"
                            />
                            {errors.billingZip && (
                              <span className="block text-[11px] text-red-600 mt-1">
                                {errors.billingZip}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {paymentMethod === 'klarna' && (
                  <div className="rounded-2xl bg-[#FAF8F4] border border-[#E5E0D5] p-4 space-y-2">
                    <p className="text-[13px] font-semibold text-primary">
                      Pay in 4 interest-free installments of ${(total / 4).toFixed(2)}
                    </p>
                    <p className="text-[12px] text-[#6B675F]">
                      First payment today, then every 2 weeks. No hidden fees or impact to credit
                      score.
                    </p>
                  </div>
                )}

                {paymentMethod === 'paypal' && (
                  <div className="rounded-2xl bg-[#FAF8F4] border border-[#E5E0D5] p-4 space-y-2">
                    <p className="text-[13px] font-semibold text-primary">
                      Pay securely with PayPal
                    </p>
                    <p className="text-[12px] text-[#6B675F]">
                      After clicking Place order below, you will confirm your ${total.toFixed(2)}{' '}
                      payment via PayPal.
                    </p>
                  </div>
                )}
              </section>

              {/* Validation Alert */}
              {Object.keys(errors).length > 0 && (
                <div
                  role="alert"
                  className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-[12px] text-red-700 flex items-center gap-2"
                >
                  <FiAlertCircle className="text-base shrink-0" />
                  <span>Please complete the highlighted fields before placing your order.</span>
                </div>
              )}

              {/* Place Order Button */}
              <div className="pt-1">
                <button
                  type="submit"
                  className="w-full h-13 rounded-full bg-primary text-white text-[14px] font-medium flex items-center justify-center gap-2 hover:bg-neutral-800 transition cursor-pointer shadow-sm"
                >
                  <FiLock className="text-sm" />
                  <span>Pay ${total.toFixed(2)}</span>
                </button>

                <p className="text-center text-[11px] text-[#7D786F] mt-3 leading-relaxed">
                  By placing your order you agree to our Terms of Service and Privacy Policy.
                  Payments are encrypted and processed securely.
                </p>
              </div>

              {/* Order Confirmation Notice */}
              {orderConfirmation && (
                <div className="rounded-3xl bg-white border border-primary/20 p-5 shadow-sm flex items-start gap-3">
                  <span className="w-8 h-8 rounded-full bg-grn text-primary flex items-center justify-center shrink-0 mt-0.5">
                    <FiCheckCircle className="text-base" />
                  </span>
                  <div className="text-[13px] space-y-1">
                    <p className="font-semibold text-primary">
                      Order {orderConfirmation.orderNumber} confirmed
                    </p>
                    <p className="text-[#6B675F]">
                      Paid ${orderConfirmation.total} via {orderConfirmation.method} ·{' '}
                      {orderConfirmation.shipping}. Confirmation sent to {orderConfirmation.email}.
                    </p>
                  </div>
                </div>
              )}
            </form>

            {/* Right Column: Order Summary */}
            <aside className="rounded-3xl bg-[#ECE8DE] border border-[#E2DDD2] p-5 sm:p-6 lg:sticky lg:top-6">
              <div className="flex items-center justify-between gap-4 mb-5">
                <h2 className="text-[17px] font-semibold text-primary">Your order</h2>
                <Link
                  href="/Cart"
                  className="text-[12px] font-medium text-primary underline underline-offset-4 hover:text-[#6B675F]"
                >
                  Edit bag
                </Link>
              </div>

              {/* Cart Items */}
              <div className="space-y-3.5 pb-5 border-b border-[#DDD7C8]">
                {items.map((item) => (
                  <div key={item.id} className="flex items-center gap-3.5">
                    <div className="relative w-14 h-14 rounded-2xl bg-white border border-[#E2DDD2] shrink-0">
                      <Image
                        src={item.img}
                        alt={item.name}
                        fill
                        className="object-cover rounded-2xl"
                        sizes="56px"
                      />
                      <span className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-primary text-white text-[10px] font-semibold flex items-center justify-center shadow-sm">
                        {item.quantity}
                      </span>
                    </div>

                    <div className="flex-1 min-w-0">
                      <p className="text-[13px] font-semibold text-primary truncate">{item.name}</p>
                      <p className="text-[11px] text-[#6B675F] truncate">{item.variant}</p>
                    </div>

                    <span className="text-[13px] font-semibold text-primary tabular-nums shrink-0">
                      ${(item.price * item.quantity).toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>

              {/* Promo Code Banner / Input */}
              <div className="py-4 border-b border-[#DDD7C8]">
                {appliedPromo ? (
                  <div className="rounded-2xl bg-white border border-[#E2DDD2] px-3.5 py-2.5 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 min-w-0">
                      <FiTag className="text-xs text-[#6B675F] shrink-0" />
                      <span className="text-[12px] font-medium text-primary truncate">
                        {appliedPromo.code} applied — {appliedPromo.label}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setAppliedPromo(null)}
                      className="text-[11px] font-medium text-[#6B675F] hover:text-primary cursor-pointer shrink-0"
                    >
                      Remove
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleApplyPromo} className="space-y-2">
                    <div className="flex items-center gap-2">
                      <input
                        type="text"
                        value={promoInput}
                        onChange={(e) => {
                          setPromoInput(e.target.value)
                          setPromoFeedback('')
                        }}
                        placeholder="Promo code (e.g. LUME15)"
                        aria-label="Promo code"
                        className="h-10 flex-1 min-w-0 rounded-xl bg-white border border-[#E2DDD2] px-3 text-[12px] text-primary placeholder:text-[#8E897F] focus:outline-none focus:border-primary"
                      />
                      <button
                        type="submit"
                        className="h-10 px-4 rounded-xl bg-primary text-white text-[12px] font-medium hover:bg-neutral-800 transition cursor-pointer shrink-0"
                      >
                        Apply
                      </button>
                    </div>
                    {promoFeedback && (
                      <p className="text-[11px] text-red-600">{promoFeedback}</p>
                    )}
                  </form>
                )}
              </div>

              {/* Totals Breakdown */}
              <div className="py-4 space-y-2.5 text-[13px] border-b border-[#DDD7C8]">
                <div className="flex items-center justify-between text-[#6B675F]">
                  <span>Subtotal</span>
                  <span className="font-medium text-primary tabular-nums">
                    ${subtotal.toFixed(2)}
                  </span>
                </div>

                <div className="flex items-center justify-between text-[#6B675F]">
                  <span>
                    {shippingMethod === 'express' ? 'Express shipping' : 'Standard shipping'}
                  </span>
                  <span
                    className={`font-medium tabular-nums ${
                      shippingCost === 0 ? 'text-[#1F7A4C]' : 'text-primary'
                    }`}
                  >
                    {shippingCost === 0 ? 'Free' : `$${shippingCost.toFixed(2)}`}
                  </span>
                </div>

                <div className="flex items-center justify-between text-[#6B675F]">
                  <span>Estimated tax</span>
                  <span className="font-medium text-primary tabular-nums">
                    ${estimatedTax.toFixed(2)}
                  </span>
                </div>

                {appliedPromo && (
                  <div className="flex items-center justify-between text-[#6B675F]">
                    <span>Discount</span>
                    <span className="font-medium text-[#1F7A4C] tabular-nums">
                      -${discountAmount.toFixed(2)}
                    </span>
                  </div>
                )}
              </div>

              {/* Final Total */}
              <div className="pt-4 pb-5 flex items-end justify-between gap-4">
                <div>
                  <span className="block text-[14px] font-semibold text-primary">Total</span>
                  <span className="block text-[11px] text-[#7D786F]">USD · incl. taxes</span>
                </div>
                <span className="font-serif text-[32px] leading-none text-primary tabular-nums">
                  ${total.toFixed(2)}
                </span>
              </div>

              {/* Promotional / Guarantee Offer Banner */}
              <div className="rounded-2xl bg-grn px-4 py-3.5 flex items-start gap-3">
                <FiShield className="text-base text-primary mt-0.5 shrink-0" />
                <div>
                  <p className="text-[12px] font-semibold text-primary">lumé promise</p>
                  <p className="text-[11px] text-primary/85 mt-0.5">
                    Free returns within 30 days & 2-year warranty
                  </p>
                </div>
              </div>
            </aside>
          </div>
        </Container>
      </main>

      {/* Minimal Checkout Footer */}
      <footer className="border-t border-[#E5E0D5] py-5">
        <Container className="px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-[#7D786F]">
            <span>© 2026 lumé Studio</span>
            <nav aria-label="Checkout policies" className="flex flex-wrap items-center gap-4">
              <Link href="/" className="hover:text-primary transition">
                Refund policy
              </Link>
              <Link href="/" className="hover:text-primary transition">
                Shipping
              </Link>
              <Link href="/" className="hover:text-primary transition">
                Privacy
              </Link>
              <Link href="/" className="hover:text-primary transition">
                Terms
              </Link>
              <Link href="/" className="hover:text-primary transition">
                Contact
              </Link>
            </nav>
          </div>
        </Container>
      </footer>
    </div>
  )
}

export default Check
