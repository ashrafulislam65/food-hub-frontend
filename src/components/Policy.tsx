import { site } from "@/lib/site";

export default function Policy() {
  return (
    <section id="policy" className="mt-12">
      <h2 className="mb-4 text-center text-2xl font-bold">নীতিমালা</h2>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-lg border p-5">
          <h3 className="mb-3 text-lg font-bold text-brand">অর্ডার নীতিমালা</h3>
          <ul className="space-y-3 leading-7">
            <li><b>পেমেন্ট পদ্ধতি:</b> সারা বাংলাদেশে ক্যাশ অন ডেলিভারি।</li>
            <li><b>ডেলিভারি চার্জ:</b> মোট অর্ডারের সাথে ডেলিভারি চার্জ যোগ করা হবে।</li>
            <li><b>আনবক্সিং:</b> পণ্য হাতে পাওয়ার পর ডেলিভারি চার্জ পরিশোধ করে আনবক্স করতে পারবেন।</li>
            <li><b>ডেলিভারি প্রক্রিয়া:</b> পণ্য ফেরতের ক্ষেত্রে বক্স না খুলে ফেরত দিতে পারবেন।</li>
            <li>
              <b>অর্ডার নিশ্চিত করুন:</b> অর্ডার নিশ্চিত করতে ফোন দিতে পারেন।{" "}
              <a href={`tel:${site.phone}`} className="text-brand">০১৬২৬-০৭৬৮৫৮</a>
            </li>
          </ul>
        </div>

        <div className="rounded-lg border p-5">
          <h3 className="mb-3 text-lg font-bold text-brand">রিটার্ন নীতিমালা</h3>
          <ul className="list-disc space-y-3 pl-5 leading-7">
            <li>পার্সেল খোলার সময় অবশ্যই ভিডিও করতে হবে।</li>
            <li>ডেলিভারির ২৪ ঘণ্টার মধ্যে সমস্যার কথা জানাতে হবে।</li>
            <li>রিটার্নকৃত পার্সেল গ্রহণের পর রিফান্ড প্রসেস করা হয়।</li>
          </ul>
        </div>
      </div>
    </section>
  );
}