export const metadata = { title: "আমাদের সম্পর্কে" };

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl py-6">
      <h1 className="mb-4 text-3xl font-bold">আমাদের সম্পর্কে</h1>
      <p className="leading-8">
        {process.env.NEXT_PUBLIC_SHOP_NAME} একটি অনলাইন শপ। ঘরে বসে অর্ডার করুন,
        পণ্য হাতে পেয়ে টাকা পরিশোধ করুন।
      </p>
    </div>
  );
}