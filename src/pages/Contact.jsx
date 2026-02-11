export default function Contact() {
  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold">Contact Us</h2>
      <form className="mt-4 space-y-4">
        <input type="text" placeholder="Your Name" className="border p-2 w-full" />
        <input type="email" placeholder="Your Email" className="border p-2 w-full" />
        <textarea placeholder="Message" className="border p-2 w-full"></textarea>
        <button className="bg-blue-600 text-white px-4 py-2 rounded">Send</button>
      </form>
    </div>
  );
}
