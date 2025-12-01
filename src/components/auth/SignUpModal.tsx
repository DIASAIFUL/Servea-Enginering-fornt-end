// File: components/auth/SignupModal.tsx

"use client";

import React, { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import VerifyEmailModal from "./VerifyEmailModal";
import EngineerForm from "./EngineerForm";  // make sure file name matches
import SignupForm from "./SignupForm";

interface SignupModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSuccess?: () => void; // New: callback after successful signup + verification
}

const SignupModal = ({ open, onOpenChange, onSuccess }: SignupModalProps) => {
  const [activeTab, setActiveTab] = useState<"user" | "engineer">("user");
  const [verifyEmailOpen, setVerifyEmailOpen] = useState(false);
  const [userEmail, setUserEmail] = useState("");

  const handleVerificationStart = (email: string) => {
    setUserEmail(email);
    setVerifyEmailOpen(true);
  };

  const handleVerificationSuccess = () => {
    setVerifyEmailOpen(false);
    onOpenChange(false); // close signup modal
    onSuccess?.();       // trigger login modal
  };

  return (
    <>
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className="p-6 max-w-4xl">
          <DialogHeader className="mb-4">
            <DialogTitle>
              <h3 className="text-[40px] font-normal text-[#147575]">Create Your Account</h3>
            </DialogTitle>
            <DialogDescription className="text-[#6C757D] mt-2 text-[16px]">
              Step into the future of growth — join Talent Badger today
            </DialogDescription>

            <div className="flex gap-4 pt-5">
              <button
                onClick={() => setActiveTab("user")}
                className={`px-4 py-2 rounded-lg border ${activeTab === "user" ? "bg-[#147575] text-white" : "border-gray-300 text-gray-600"}`}
              >
                User
              </button>
              <button
                onClick={() => setActiveTab("engineer")}
                className={`px-4 py-2 rounded-lg border ${activeTab === "engineer" ? "bg-[#147575] text-white" : "border-gray-300 text-gray-600"}`}
              >
                Engineer
              </button>
            </div>
          </DialogHeader>

          {activeTab === "user" ? (
            <SignupForm onOpenChange={onOpenChange} onVerification={handleVerificationStart} />
          ) : (
            <EngineerForm onOpenChange={onOpenChange} onVerification={handleVerificationStart} />
          )}
        </DialogContent>
      </Dialog>

      {/* Pass success handler to OTP modal */}
      <VerifyEmailModal
        email={userEmail}
        open={verifyEmailOpen}
        onOpenChange={setVerifyEmailOpen}
        onSuccess={handleVerificationSuccess}  // This is the key!
      />
    </>
  );
};

export default SignupModal;