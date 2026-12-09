'use client'

import React, { useMemo, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import Container from './Container'
import bag from '@/public/bag.png'
import shoe from '@/public/shoe.png'
import headphone from '@/public/headphone.png'
import watch from '@/public/watch.png'
import {
  FiArrowLeft,
  FiArrowUpRight,
  FiCheck,
  FiGift,
  FiLock,
  FiMinus,
  FiPlus,
  FiTag,
  FiTrash2,
} from 'react-icons/fi'
import { FaHeart, FaRegHeart } from 'react-icons/fa'
import { IoStar } from 'react-icons/io5'
import { SlHandbag } from 'react-icons/sl'

const FREE_SHIPPING_THRESHOLD = 75
const SHIPPING_FEE = 12
const GIFT_WRAP_FEE = 6
const TAX_RATE = 0.08

const PROMO_CODES = {
  LUME15: { code: 'LUME15', rate: 0.15, label: '15% off applied' },
  LUME10: { code: 'LUME10', rate: 0.1, label: '10% off applied' },
  WELCOME15: { code: 'WELCOME15', rate: 0.15, label: '15% welcome discount applied' },
}

const DEFAULT_CART_ITEMS = [
  {
    id: 'mara-leather-tote',
    name: 'Mara Leather Tote',
    details: 'Color: Caramel · Size: Standard',
    price: 189,
    originalPrice: 236,
    quantity: 1,
    badge: 'Only 3 left',
    img: bag,
  },
  {
    id: 'cloud-runner-sneaker',
    name: 'Cloud Runner Sneaker',
    details: 'Color: Chalk · Size: EU 41',
    price: 129,
    originalPrice: null,
    quantity: 1,
    badge: null,
    img: shoe,
  },
  {
    id: 'halo-anc-headphones',
    name: 'Halo ANC Headphones',
    details: 'Color: Oat · Wireless',
    price: 249,
    originalPrice: null,
    quantity: 1,
    badge: null,
    img: headphone,
  },
]

const COMPLETE_THE_LOOK_PRODUCTS = [
  {
    id: 'solo-classic-36mm',
    name: 'Sólo Classic 36mm',
    details: 'Color: Tan · 36mm',
    category: 'Watches · 3 colors',
    price: 158,
    rating: '4.9 (96)',
    badge: 'New in',
    img: watch,
    swatches: ['#C99768', '#1F1F1F', '#E2DDD2'],
  },
  {
    id: 'cloud-runner-sneaker-rec',
    name: 'Cloud Runner Sneaker',
    details: 'Color: Chalk · Size: EU 41',
    category: 'Footwear · 3 colors',
    price: 129,
    rating: '4.9 (212)',
    badge: null,
    img: shoe,
    swatches: ['#E2DDD2', '#1F1F1F', '#8E9B82'],
  },
  {
    id: 'mara-leather-tote-rec',
    name: 'Mara Leather Tote',
    details: 'Color: Caramel · Size: Standard',
    category: 'Bags · 2 colors',
    price: 189,
    rating: '4.8 (164)',
    badge: null,
    img: bag,
    swatches: ['#A0612F', '#1F1F1F', '#C9B79C'],
  },
  {
    id: 'halo-anc-headphones-rec',
    name: 'Halo ANC Headphones',
    details: 'Color: Oat · Wireless',
    category: 'Audio · 2 colors',
    price: 249,
    rating: '4.7 (389)',
    badge: null,
    img: headphone,
    swatches: ['#E2DDD2', '#1F1F1F', '#B6C9DA'],
  },
]

const Cart = ({
  initialItems = DEFAULT_CART_ITEMS,
  onUpdateQuantity,
  onRemoveItem,
  onAddToCart,
  onCheckout,
}) => {
  const [cartItems, setCartItems] = useState(initialItems)
  const [savedIds, setSavedIds] = useState([])
  const [wishlistIds, setWishlistIds] = useState([])
  const [selectedSwatches, setSelectedSwatches] = useState({})
  const [giftWrap, setGiftWrap] = useState(false)
  const [promoInput, setPromoInput] = useState('LUME15')
  const [appliedPromo, setAppliedPromo] = useState(PROMO_CODES.LUME15)
  const [promoFeedback, setPromoFeedback] = useState({ type: '', message: '' })
  const [recentlyAddedId, setRecentlyAddedId] = useState(null)
  const [checkoutNotice, setCheckoutNotice] = useState('')

  const totalItems = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems]
  )

  const subtotal = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [cartItems]
  )

  const qualifiesForFreeShipping = subtotal >= FREE_SHIPPING_THRESHOLD
  const shippingCost = cartItems.length === 0 || qualifiesForFreeShipping ? 0 : SHIPPING_FEE
  const giftWrapCost = cartItems.length > 0 && giftWrap ? GIFT_WRAP_FEE : 0
  const estimatedTax = subtotal * TAX_RATE
  const discountAmount = appliedPromo ? subtotal * appliedPromo.rate : 0
  const total = Math.max(0, subtotal + shippingCost + giftWrapCost + estimatedTax - discountAmount)
  const shippingProgress = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100)
  const amountRemainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal)

  const handleQuantityChange = (id, delta) => {
    setCartItems((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item
        const nextQuantity = Math.max(1, item.quantity + delta)
        if (onUpdateQuantity) {
          onUpdateQuantity(id, nextQuantity)
        }
        return { ...item, quantity: nextQuantity }
      })
    )
    setCheckoutNotice('')
  }

  const handleRemove = (id) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id))
    if (onRemoveItem) {
      onRemoveItem(id)
    }
    setCheckoutNotice('')
  }

  const handleToggleSaveForLater = (id) => {
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    )
  }

  const handleApplyPromo = (e) => {
    e.preventDefault()
    const normalized = promoInput.trim().toUpperCase()

    if (!normalized) {
      setAppliedPromo(null)
      setPromoFeedback({ type: 'info', message: 'Enter a promo code to apply a discount.' })
      return
    }

    const matched = PROMO_CODES[normalized]
    if (matched) {
      setAppliedPromo(matched)
      setPromoInput(matched.code)
      setPromoFeedback({ type: 'success', message: `${matched.code}: ${matched.label}` })
    } else {
      setPromoFeedback({
        type: 'error',
        message: 'Invalid code. Try LUME15 or LUME10.',
      })
    }
  }

  const handleClearPromo = () => {
    setAppliedPromo(null)
    setPromoInput('')
    setPromoFeedback({ type: '', message: '' })
  }

  const handleAddRecommended = (product) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.name === product.name)
      if (existing) {
        return prev.map((item) =>
          item.name === product.name
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      }
      return [
        ...prev,
        {
          id: product.id,
          name: product.name,
          details: product.details,
          price: product.price,
          originalPrice: null,
          quantity: 1,
          badge: null,
          img: product.img,
        },
      ]
    })

    if (onAddToCart) {
      onAddToCart(product)
    }

    setRecentlyAddedId(product.id)
    setCheckoutNotice('')
    setTimeout(() => {
      setRecentlyAddedId((current) => (current === product.id ? null : current))
    }, 1400)
  }

  const handleToggleWishlist = (id) => {
    setWishlistIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    )
  }

  const handleCheckoutClick = (method = 'Secure checkout') => {
    if (cartItems.length === 0) return
    if (onCheckout) {
      onCheckout({
        items: cartItems,
        subtotal,
        shippingCost,
        giftWrapCost,
        estimatedTax,
        discountAmount,
        total,
        promoCode: appliedPromo?.code || null,
        method,
      })
    }
    setCheckoutNotice(
      `Proceeding via ${method} for ${totalItems} ${totalItems === 1 ? 'item' : 'items'} ($${total.toFixed(2)}).`
    )
  }

  return (
    <section className="bg-bgprimary text-primary pt-6 pb-20 sm:pt-8 sm:pb-24 overflow-x-hidden">
      <Container className="px-4 sm:px-6 lg:px-8">
        {/* Top Header + Shipping Progress */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 pb-8">
          <div>
            <Link
              href="/Shop"
              className="inline-flex items-center gap-2 text-[13px] font-medium text-[#6B675F] hover:text-primary transition-colors mb-3"
            >
              <FiArrowLeft className="text-sm" />
              <span>Continue shopping</span>
            </Link>

            <h1 className="font-serif text-4xl sm:text-5xl tracking-tight text-primary leading-none">
              Your bag <span className="italic font-normal">({totalItems})</span>
            </h1>
          </div>

          <div className="w-full md:w-[350px] lg:w-[370px] bg-white rounded-2xl border border-[#E5E0D5] px-5 py-3.5 shadow-[0_2px_12px_rgba(17,17,17,0.03)]">
            <div className="flex items-center gap-2.5 text-[13px] font-medium text-primary">
              <span className="w-5 h-5 rounded-full bg-grn text-primary flex items-center justify-center shrink-0">
                <FiCheck className="text-[11px] stroke-[2.5]" />
              </span>
              <span>
                {cartItems.length === 0
                  ? `Free express shipping on orders over $${FREE_SHIPPING_THRESHOLD}`
                  : qualifiesForFreeShipping
                    ? "You've unlocked free express shipping!"
                    : `Add $${amountRemainingForFreeShipping.toFixed(2)} more for free express shipping`}
              </span>
            </div>

            <div className="mt-2.5 h-1.5 w-full rounded-full bg-[#EFECE4] overflow-hidden">
              <div
                className="h-full rounded-full bg-[#BCE536] transition-all duration-300"
                style={{ width: `${shippingProgress}%` }}
              />
            </div>
          </div>
        </div>

        {/* Main Two-Column Cart Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.85fr)_minmax(0,1fr)] gap-7 lg:gap-8 items-start">
          {/* Left Column: Cart Product List */}
          <div className="space-y-4">
            {cartItems.length === 0 ? (
              <div className="bg-white rounded-3xl border border-[#E5E0D5] p-10 sm:p-12 text-center shadow-[0_4px_20px_rgba(17,17,17,0.03)]">
                <div className="w-14 h-14 mx-auto rounded-full bg-[#F4F1EA] flex items-center justify-center text-xl text-primary mb-4">
                  <SlHandbag />
                </div>
                <h2 className="font-serif text-2xl sm:text-3xl text-primary">Your bag is empty</h2>
                <p className="text-[14px] text-[#6B675F] mt-2 max-w-sm mx-auto">
                  Explore our latest essentials or add pieces from Complete the look below.
                </p>
                <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                  <Link
                    href="/Shop"
                    className="inline-flex items-center gap-2 rounded-full bg-primary text-white px-6 py-3 text-[13px] font-medium hover:bg-neutral-800 transition"
                  >
                    Shop collection
                  </Link>
                  <button
                    type="button"
                    onClick={() => setCartItems(DEFAULT_CART_ITEMS)}
                    className="inline-flex items-center gap-2 rounded-full border border-[#D8D2C5] bg-white text-primary px-6 py-3 text-[13px] font-medium hover:border-primary transition cursor-pointer"
                  >
                    Restore bag
                  </button>
                </div>
              </div>
            ) : (
              cartItems.map((item) => {
                const isSaved = savedIds.includes(item.id)
                const lineTotal = (item.price * item.quantity).toFixed(2)
                const lineOriginal = item.originalPrice
                  ? (item.originalPrice * item.quantity).toFixed(2)
                  : null

                return (
                  <article
                    key={item.id}
                    className="bg-white rounded-2xl sm:rounded-3xl border border-[#E5E0D5] p-4 sm:p-5 shadow-[0_2px_14px_rgba(17,17,17,0.03)] flex flex-col sm:flex-row gap-4 sm:gap-5 transition-shadow hover:shadow-[0_6px_24px_rgba(17,17,17,0.06)]"
                  >
                    {/* Product Thumbnail */}
                    <div className="relative w-full h-44 sm:w-28 sm:h-28 rounded-2xl overflow-hidden bg-[#EFECE4] shrink-0">
                      <Image
                        src={item.img}
                        alt={item.name}
                        fill
                        className="object-cover"
                        sizes="(max-width: 640px) 100vw, 112px"
                      />
                    </div>

                    {/* Product Details & Controls */}
                    <div className="flex-1 min-w-0 flex flex-col justify-between gap-3">
                      <div className="flex items-start justify-between gap-4">
                        <div className="min-w-0">
                          <h2 className="text-[16px] sm:text-[17px] font-semibold text-primary leading-snug">
                            {item.name}
                          </h2>
                          <p className="text-[13px] text-[#6B675F] mt-0.5">{item.details}</p>
                          {item.badge && (
                            <span className="inline-block mt-2 px-2.5 py-0.5 rounded-full bg-[#FDECEC] text-[#C43B3B] text-[10px] font-semibold tracking-wider uppercase">
                              {item.badge}
                            </span>
                          )}
                        </div>

                        <div className="text-right shrink-0">
                          <p className="text-[16px] sm:text-[17px] font-semibold text-primary tabular-nums">
                            ${lineTotal}
                          </p>
                          {lineOriginal && (
                            <p className="text-[12px] text-[#8E897F] line-through tabular-nums">
                              ${lineOriginal}
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                        {/* Quantity Stepper */}
                        <div className="inline-flex items-center rounded-full border border-[#E5E0D5] bg-[#FAF8F4] p-1 gap-2">
                          <button
                            type="button"
                            onClick={() => handleQuantityChange(item.id, -1)}
                            disabled={item.quantity <= 1}
                            aria-label={`Decrease quantity of ${item.name}`}
                            className="w-7 h-7 rounded-full bg-white border border-[#E5E0D5] flex items-center justify-center text-primary hover:bg-primary hover:text-white hover:border-primary disabled:opacity-40 disabled:pointer-events-none transition cursor-pointer"
                          >
                            <FiMinus className="text-xs" />
                          </button>

                          <span className="min-w-[24px] text-center text-[13px] font-semibold tabular-nums">
                            {item.quantity}
                          </span>

                          <button
                            type="button"
                            onClick={() => handleQuantityChange(item.id, 1)}
                            aria-label={`Increase quantity of ${item.name}`}
                            className="w-7 h-7 rounded-full bg-white border border-[#E5E0D5] flex items-center justify-center text-primary hover:bg-primary hover:text-white hover:border-primary transition cursor-pointer"
                          >
                            <FiPlus className="text-xs" />
                          </button>
                        </div>

                        {/* Item Actions */}
                        <div className="flex items-center gap-4 text-[12px] sm:text-[13px] text-[#6B675F]">
                          <button
                            type="button"
                            onClick={() => handleToggleSaveForLater(item.id)}
                            className={`inline-flex items-center gap-1.5 transition cursor-pointer ${
                              isSaved ? 'text-primary font-medium' : 'hover:text-primary'
                            }`}
                          >
                            {isSaved ? (
                              <FaHeart className="text-[12px] text-red-500" />
                            ) : (
                              <FaRegHeart className="text-[12px]" />
                            )}
                            <span>{isSaved ? 'Saved' : 'Save for later'}</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => handleRemove(item.id)}
                            className="inline-flex items-center gap-1.5 hover:text-red-600 transition cursor-pointer"
                          >
                            <FiTrash2 className="text-[13px]" />
                            <span>Remove</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </article>
                )
              })
            )}

            {/* Gift Wrapping Option */}
            <div className="rounded-2xl border border-[#E5E0D5] bg-[#FAF8F4] px-4 sm:px-5 py-4 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3.5 min-w-0">
                <span className="w-9 h-9 rounded-full bg-white border border-[#E5E0D5] flex items-center justify-center text-primary shrink-0">
                  <FiGift className="text-base" />
                </span>
                <div className="min-w-0">
                  <p className="text-[14px] font-medium text-primary leading-snug">
                    Add gift wrapping + handwritten note
                  </p>
                  <p className="text-[12px] text-[#6B675F] mt-0.5">
                    Recycled paper, linen ribbon · ${GIFT_WRAP_FEE.toFixed(2)}
                  </p>
                </div>
              </div>

              <button
                type="button"
                role="switch"
                aria-checked={giftWrap}
                aria-label="Toggle gift wrapping"
                onClick={() => setGiftWrap((prev) => !prev)}
                className={`w-11 h-6 rounded-full p-0.5 transition-colors cursor-pointer shrink-0 ${
                  giftWrap ? 'bg-primary' : 'bg-[#DED8CA]'
                }`}
              >
                <span
                  className={`block w-5 h-5 rounded-full bg-white shadow-sm transition-transform duration-200 ${
                    giftWrap ? 'translate-x-5' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>
          </div>

          {/* Right Column: Order Summary */}
          <aside className="bg-white rounded-3xl border border-[#E5E0D5] p-6 sm:p-7 shadow-[0_8px_30px_rgba(17,17,17,0.04)] lg:sticky lg:top-6">
            <h2 className="text-[18px] font-semibold text-primary mb-5">Order summary</h2>

            <div className="space-y-3 text-[14px]">
              <div className="flex items-center justify-between text-[#6B675F]">
                <span>
                  Subtotal ({totalItems} {totalItems === 1 ? 'item' : 'items'})
                </span>
                <span className="font-medium text-primary tabular-nums">
                  ${subtotal.toFixed(2)}
                </span>
              </div>

              <div className="flex items-center justify-between text-[#6B675F]">
                <span>Shipping</span>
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

              {giftWrapCost > 0 && (
                <div className="flex items-center justify-between text-[#6B675F]">
                  <span>Gift wrapping</span>
                  <span className="font-medium text-primary tabular-nums">
                    ${giftWrapCost.toFixed(2)}
                  </span>
                </div>
              )}

              {appliedPromo && subtotal > 0 && (
                <div className="flex items-center justify-between text-[#6B675F]">
                  <span className="inline-flex items-center gap-1.5">
                    <span>Discount ({appliedPromo.code})</span>
                    <button
                      type="button"
                      onClick={handleClearPromo}
                      className="text-[11px] underline text-[#8E897F] hover:text-primary cursor-pointer"
                    >
                      Remove
                    </button>
                  </span>
                  <span className="font-medium text-[#1F7A4C] tabular-nums">
                    -${discountAmount.toFixed(2)}
                  </span>
                </div>
              )}
            </div>

            {/* Promo Code Input */}
            <form onSubmit={handleApplyPromo} className="mt-5 pt-4 border-t border-[#F0ECE2]">
              <div className="flex items-center gap-2">
                <div className="relative flex-1 min-w-0">
                  <FiTag className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8E897F] text-sm pointer-events-none" />
                  <input
                    type="text"
                    value={promoInput}
                    onChange={(e) => setPromoInput(e.target.value)}
                    placeholder="Promo code"
                    aria-label="Discount or promo code"
                    className="w-full h-11 pl-9 pr-3 rounded-full bg-[#F4F1EA] border border-[#E5E0D5] text-[13px] font-medium text-primary placeholder:text-[#8E897F] focus:outline-none focus:border-primary"
                  />
                </div>
                <button
                  type="submit"
                  className="h-11 px-5 rounded-full border border-primary bg-white text-primary text-[13px] font-semibold hover:bg-primary hover:text-white transition cursor-pointer shrink-0"
                >
                  Apply
                </button>
              </div>
              {promoFeedback.message && (
                <p
                  className={`mt-2 text-[12px] ${
                    promoFeedback.type === 'error'
                      ? 'text-red-600'
                      : promoFeedback.type === 'success'
                        ? 'text-[#1F7A4C]'
                        : 'text-[#6B675F]'
                  }`}
                >
                  {promoFeedback.message}
                </p>
              )}
            </form>

            {/* Total */}
            <div className="mt-5 pt-5 border-t border-[#E5E0D5] flex items-end justify-between gap-4">
              <div>
                <span className="block text-[15px] font-semibold text-primary">Total</span>
                <span className="block text-[12px] text-[#8E897F] mt-0.5">Including VAT</span>
              </div>
              <span className="font-serif text-[32px] sm:text-[34px] leading-none text-primary tabular-nums">
                ${total.toFixed(2)}
              </span>
            </div>

            {/* Checkout CTA */}
            <button
              type="button"
              onClick={() => handleCheckoutClick('Secure checkout')}
              disabled={cartItems.length === 0}
              className="mt-5 w-full h-13 rounded-full bg-primary text-white text-[14px] font-medium flex items-center justify-center gap-2 hover:bg-neutral-800 disabled:opacity-40 disabled:cursor-not-allowed transition cursor-pointer"
            >
              <FiLock className="text-sm" />
              <span>Secure checkout</span>
            </button>

            {checkoutNotice && (
              <div className="mt-3 rounded-2xl bg-[#F4F1EA] border border-[#E5E0D5] px-4 py-2.5 text-[12px] text-primary text-center">
                {checkoutNotice}
              </div>
            )}

            {/* Express Payment Buttons */}
            <div className="grid grid-cols-3 gap-2 mt-3">
              {['Apple Pay', 'G Pay', 'PayPal'].map((method) => (
                <button
                  key={method}
                  type="button"
                  disabled={cartItems.length === 0}
                  onClick={() => handleCheckoutClick(method)}
                  className="h-10 rounded-full bg-[#F4F1EA] border border-[#E5E0D5] text-[12px] font-semibold text-primary hover:bg-[#EAE4D8] disabled:opacity-40 disabled:cursor-not-allowed transition cursor-pointer"
                >
                  {method}
                </button>
              ))}
            </div>

            <p className="text-center text-[12px] text-[#6B675F] mt-3">
              or 4 interest-free payments of{' '}
              <span className="font-medium text-primary tabular-nums">
                ${(total / 4).toFixed(2)}
              </span>
            </p>

            {/* Trust Guarantees */}
            <div className="mt-5 pt-4 border-t border-[#F0ECE2] flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#6B675F]">
              <span className="inline-flex items-center gap-1">
                <FiCheck className="text-primary" /> SSL secure
              </span>
              <span className="inline-flex items-center gap-1">
                <FiCheck className="text-primary" /> 30-day returns
              </span>
              <span className="inline-flex items-center gap-1">
                <FiCheck className="text-primary" /> 2-year warranty
              </span>
            </div>
          </aside>
        </div>

        {/* Complete the Look Recommendations */}
        <div className="mt-16 sm:mt-20">
          <div className="flex items-end justify-between gap-4 pb-8">
            <h2 className="font-serif text-3xl sm:text-5xl text-primary tracking-tight leading-none">
              Complete <span className="italic font-normal">the look</span>
            </h2>

            <Link
              href="/Shop"
              className="inline-flex items-center gap-3 rounded-full border border-[#D8D2C5] bg-white pl-5 pr-1.5 py-1.5 text-[13px] font-medium text-primary hover:border-primary transition shrink-0"
            >
              <span>View all</span>
              <span className="w-7 h-7 rounded-full bg-primary text-white flex items-center justify-center">
                <FiArrowUpRight className="text-sm" />
              </span>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {COMPLETE_THE_LOOK_PRODUCTS.map((product) => {
              const isWished = wishlistIds.includes(product.id)
              const isAdded = recentlyAddedId === product.id
              const activeSwatch = selectedSwatches[product.id] || product.swatches[0]

              return (
                <div key={product.id} className="group flex flex-col">
                  <div className="relative aspect-[4/4.3] rounded-3xl overflow-hidden bg-[#EFECE4]">
                    <Image
                      src={product.img}
                      alt={product.name}
                      fill
                      className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    />

                    {product.badge && (
                      <span className="absolute top-3.5 left-3.5 rounded-full bg-grn px-3 py-1 text-[11px] font-semibold text-primary">
                        {product.badge}
                      </span>
                    )}

                    <button
                      type="button"
                      onClick={() => handleToggleWishlist(product.id)}
                      aria-label={`Add ${product.name} to wishlist`}
                      className="absolute top-3.5 right-3.5 w-9 h-9 rounded-full bg-white/95 border border-[#E5E0D5] flex items-center justify-center text-primary hover:text-red-500 transition cursor-pointer"
                    >
                      {isWished ? (
                        <FaHeart className="text-[14px] text-red-500" />
                      ) : (
                        <FaRegHeart className="text-[14px]" />
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => handleAddRecommended(product)}
                      className="absolute bottom-3.5 left-3.5 inline-flex items-center gap-1.5 rounded-full bg-primary px-3.5 py-2 text-[12px] font-medium text-white shadow-sm hover:bg-neutral-800 transition cursor-pointer"
                    >
                      {isAdded ? (
                        <>
                          <FiCheck className="text-xs text-grn" />
                          <span>Added</span>
                        </>
                      ) : (
                        <>
                          <FiPlus className="text-xs" />
                          <span>Add to cart</span>
                        </>
                      )}
                    </button>
                  </div>

                  <div className="flex items-center justify-between gap-2 pt-3.5">
                    <h3 className="text-[15px] font-semibold text-primary truncate">
                      {product.name}
                    </h3>
                    <span className="text-[15px] font-semibold text-primary shrink-0 tabular-nums">
                      ${product.price}
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-2 pt-1 text-[12px] text-[#6B675F]">
                    <span>{product.category}</span>
                    <span className="inline-flex items-center gap-1">
                      <IoStar className="text-[11px] text-primary" />
                      {product.rating}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 pt-2.5">
                    {product.swatches.map((swatch) => (
                      <button
                        key={swatch}
                        type="button"
                        aria-label={`Select color ${swatch} for ${product.name}`}
                        onClick={() =>
                          setSelectedSwatches((prev) => ({
                            ...prev,
                            [product.id]: swatch,
                          }))
                        }
                        style={{ backgroundColor: swatch }}
                        className={`w-4 h-4 rounded-full border border-black/15 cursor-pointer transition ${
                          activeSwatch === swatch ? 'ring-2 ring-primary ring-offset-2' : ''
                        }`}
                      />
                    ))}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </Container>
    </section>
  )
}

export default Cart
