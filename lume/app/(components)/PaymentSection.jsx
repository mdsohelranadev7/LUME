"use client";

import { useState } from "react";
import { CreditCard, Info, Lock, Check } from "lucide-react";



const inputClass =
  "h-12 w-full rounded-xl bg-[#f3efe7] px-4 text-sm text-black outline-none placeholder:text-neutral-400 focus:ring-2 focus:ring-black/20";

const Field = ({ label, children }) => (
  <label className="flex flex-col gap-1.5">
    <span className="text-[11px] text-neutral-500">{label}</span>
    {children}
  </label>
);

export default function PaymentSection({ total = "$527.31" }) {
 
  return (
   
  );
}
