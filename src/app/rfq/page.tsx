"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, Upload } from "lucide-react";

export default function RFQPage() {
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);

  const next = () => setStep((s) => Math.min(s + 1, 5));
  const prev = () => setStep((s) => Math.max(s - 1, 1));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", background: "var(--navy-deep)", color: "white", padding: "20px" }}>
        <CheckCircle2 size={70} style={{ color: "var(--gold)", marginBottom: "20px" }} />
        <h1>Thank you for your enquiry</h1>
        <p style={{ maxWidth: "500px", textAlign: "center", color: "rgba(255,255,255,0.7)", marginTop: "15px" }}>
          This is a frontend prototype. Your request has not been transmitted to Emirates Extrusion. In production, this would route to our sales team.
        </p>
        <Link href="/" style={{ marginTop: "30px", padding: "15px 25px", background: "var(--gold)", color: "var(--navy-deep)", fontWeight: "bold", textDecoration: "none" }}>
          Return to Home
        </Link>
      </div>
    );
  }

  return (
    <div style={{ minHeight: "100vh", background: "var(--navy-deep)", color: "white", padding: "60px var(--page-padding)" }}>
      <div style={{ maxWidth: "800px", margin: "0 auto" }}>
        <Link href="/" style={{ color: "var(--gold-light)", display: "inline-flex", alignItems: "center", gap: "8px", textDecoration: "none", marginBottom: "40px" }}>
          <ArrowLeft size={16} /> Back to Home
        </Link>

        <h1 style={{ fontSize: "40px", marginBottom: "10px" }}>Request for Quotation</h1>
        <p style={{ color: "rgba(255,255,255,0.6)", marginBottom: "40px" }}>Step {step} of 5</p>

        <form onSubmit={handleSubmit} style={{ background: "rgba(255,255,255,0.05)", padding: "40px", border: "1px solid rgba(255,255,255,0.1)" }}>
          
          {step === 1 && (
            <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
              <h2 style={{ fontSize: "24px", marginBottom: "20px" }}>1. Contact Details</h2>
              <input type="text" placeholder="Full Name" required style={{ padding: "15px", background: "transparent", border: "1px solid rgba(255,255,255,0.2)", color: "white" }} />
              <input type="text" placeholder="Company Name" required style={{ padding: "15px", background: "transparent", border: "1px solid rgba(255,255,255,0.2)", color: "white" }} />
              <input type="email" placeholder="Business Email" required style={{ padding: "15px", background: "transparent", border: "1px solid rgba(255,255,255,0.2)", color: "white" }} />
              <input type="tel" placeholder="Phone Number" style={{ padding: "15px", background: "transparent", border: "1px solid rgba(255,255,255,0.2)", color: "white" }} />
            </div>
          )}

          {step === 2 && (
            <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
              <h2 style={{ fontSize: "24px", marginBottom: "20px" }}>2. Product Requirements</h2>
              <select style={{ padding: "15px", background: "transparent", border: "1px solid rgba(255,255,255,0.2)", color: "white" }}>
                <option value="" style={{ color: "black" }}>Select Application</option>
                <option value="architectural" style={{ color: "black" }}>Architectural</option>
                <option value="industrial" style={{ color: "black" }}>Industrial</option>
              </select>
              <input type="text" placeholder="Alloy (e.g. 6063)" style={{ padding: "15px", background: "transparent", border: "1px solid rgba(255,255,255,0.2)", color: "white" }} />
              <input type="text" placeholder="Temper (e.g. T5, T6)" style={{ padding: "15px", background: "transparent", border: "1px solid rgba(255,255,255,0.2)", color: "white" }} />
              <input type="text" placeholder="Dimensions & Tolerances" style={{ padding: "15px", background: "transparent", border: "1px solid rgba(255,255,255,0.2)", color: "white" }} />
            </div>
          )}

          {step === 3 && (
            <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
              <h2 style={{ fontSize: "24px", marginBottom: "20px" }}>3. Order Information</h2>
              <input type="number" placeholder="Estimated Quantity" required style={{ padding: "15px", background: "transparent", border: "1px solid rgba(255,255,255,0.2)", color: "white" }} />
              <input type="date" style={{ padding: "15px", background: "transparent", border: "1px solid rgba(255,255,255,0.2)", color: "white" }} />
              <textarea placeholder="Additional Requirements" rows={4} style={{ padding: "15px", background: "transparent", border: "1px solid rgba(255,255,255,0.2)", color: "white" }} />
            </div>
          )}

          {step === 4 && (
            <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
              <h2 style={{ fontSize: "24px", marginBottom: "20px" }}>4. File Upload</h2>
              <div style={{ border: "2px dashed rgba(255,255,255,0.2)", padding: "40px", textAlign: "center", cursor: "pointer" }}>
                <Upload size={40} style={{ color: "var(--gold)", margin: "0 auto 15px" }} />
                <p>Click to upload drawings (DXF, DWG, PDF)</p>
                <input type="file" accept=".dxf,.dwg,.pdf" style={{ display: "none" }} />
              </div>
            </div>
          )}

          {step === 5 && (
            <div>
              <h2 style={{ fontSize: "24px", marginBottom: "20px" }}>5. Review & Submit</h2>
              <p style={{ color: "rgba(255,255,255,0.7)", marginBottom: "30px" }}>Please review your information before submitting.</p>
              <div style={{ background: "rgba(0,0,0,0.2)", padding: "20px", marginBottom: "20px" }}>
                <p><strong>Contact:</strong> (Details from Step 1)</p>
                <p><strong>Requirements:</strong> (Details from Step 2)</p>
                <p><strong>Order:</strong> (Details from Step 3)</p>
              </div>
            </div>
          )}

          <div style={{ display: "flex", justifyContent: "space-between", marginTop: "40px" }}>
            {step > 1 ? (
              <button type="button" onClick={prev} style={{ padding: "12px 24px", background: "transparent", border: "1px solid white", color: "white", cursor: "pointer" }}>Back</button>
            ) : <div />}
            
            {step < 5 ? (
              <button type="button" onClick={next} style={{ padding: "12px 24px", background: "var(--gold)", border: "none", color: "var(--navy-deep)", fontWeight: "bold", cursor: "pointer" }}>Next Step</button>
            ) : (
              <button type="submit" style={{ padding: "12px 24px", background: "var(--gold)", border: "none", color: "var(--navy-deep)", fontWeight: "bold", cursor: "pointer" }}>Submit RFQ</button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}