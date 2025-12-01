// File: components/auth/VerifyEmailModal.tsx

"use client";

import React, { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

interface Props {
  email: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSuccess?: () => void; // New: called after successful verification
}

export default function VerifyEmailModal({ email, open, onOpenChange, onSuccess }: Props) {
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);

  const handleVerify = async () => {
    if (!otp.trim()) {
      toast.error("Please enter the OTP");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/auth/verify-otp`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, otp }),
      });
      const data = await res.json();

      if (!data.success) {
        toast.error(data.message || "Invalid or expired OTP");
        return;
      }

      toast.success("Email verified successfully!");
      onSuccess?.(); // Trigger login modal
    } catch (err) {
      console.error(err);
      toast.error("Verification failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="p-6 max-w-md">
        <DialogHeader>
          <DialogTitle>Email Verification</DialogTitle>
          <DialogDescription>
            We've sent a 6-digit code to <span className="font-medium">{email}</span>
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6 mt-6">
          <Input
            placeholder="Enter 6-digit OTP"
            value={otp}
            onChange={(e) => setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))}
            maxLength={6}
            className="text-center text-lg tracking-widest"
          />
          <Button
            onClick={handleVerify}
            className="w-full bg-[#147575]"
            disabled={loading || otp.length < 6}
          >
            {loading ? "Verifying..." : "Verify Email"}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}