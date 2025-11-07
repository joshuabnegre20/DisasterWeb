import React from "react";

const Create: React.FC = () => {
  const handlePayment = async () => {
    // 1️⃣ Create Payment Intent
    const intentResponse = await fetch("/create-payment", { method: "POST" });
    const intent = await intentResponse.json();

    const intentId = intent.data.id;

    // 2️⃣ Create Payment Method
    const methodResponse = await fetch("/create-method", { method: "POST" });
    const method = await methodResponse.json();

    const methodId = method.data.id;

    // 3️⃣ Attach Payment
    const attachResponse = await fetch("/attach-payment", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        intent_id: intentId,
        payment_method_id: methodId,
      }),
    });

    const attach = await attachResponse.json();
    console.log("Attach Response:", attach);

    // Redirect user to PayMongo checkout page
    if (attach.data.attributes.next_action?.redirect?.url) {
      window.location.href = attach.data.attributes.next_action.redirect.url;
    } else {
      alert("No redirect URL found 😅");
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">PayMongo Practice 💳</h1>
      <button
        onClick={handlePayment}
        className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700"
      >
        Pay with GCash
      </button>
    </div>
  );
};

export default Create;
