import { useToast } from "../context/ToastContext";

export default function AnnouncementBar() {
  const { showToast } = useToast();

  const copyCode = (code) => {
    navigator.clipboard?.writeText(code);
    showToast(`Copied coupon code ${code}!`);
  };

  return (
    <div className="announcement-bar">
      Royal Festive Offer: Get 10% OFF on orders above ₹5,000 with code{" "}
      <strong onClick={() => copyCode("FESTIVE10")}>FESTIVE10</strong> | Bridal Orders 15% OFF:{" "}
      <strong onClick={() => copyCode("BRIDAL15")}>BRIDAL15</strong> | Free Insured Pan-India Shipping above ₹10,000
    </div>
  );
}
