const PrivacyPolicy = ({ open, setOpen }) => {
  if (!open) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/40 p-4 z-999">
      <div className="w-full max-w-4xl bg-white rounded-2xl shadow-xl p-8 relative max-h-[90vh] overflow-y-auto">
        <button
          onClick={() => setOpen(false)}
          className="absolute top-4 right-4 text-gray-500 hover:text-black font-bold text-xl"
        >
          ✕
        </button>
        <h2 className="text-3xl font-bold mb-6 text-gray-900 border-b pb-4">Privacy Policy</h2>
        
        <div className="space-y-4 text-gray-700">
          <p>
            Welcome to Trust Bridge Group. This Privacy Policy describes how we collect, use, and share information about you when you use our website.
          </p>
          
          <h3 className="text-xl font-bold mt-6 text-gray-900">1. Information We Collect</h3>
          <p>
            We may collect personal information such as your name, email address, phone number, and any other details you provide when submitting an enquiry or registering for a site visit.
          </p>
          
          <h3 className="text-xl font-bold mt-6 text-gray-900">2. How We Use Your Information</h3>
          <p>
            The information we collect is used to:
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Respond to your inquiries and provide customer support</li>
            <li>Send you updates, promotional materials, and other information related to our projects</li>
            <li>Improve our website and services</li>
          </ul>
          
          <h3 className="text-xl font-bold mt-6 text-gray-900">3. Information Sharing</h3>
          <p>
            We do not sell or rent your personal information to third parties. We may share your information with trusted service providers who assist us in operating our website or conducting our business, as long as those parties agree to keep this information confidential.
          </p>
          
          <h3 className="text-xl font-bold mt-6 text-gray-900">4. Data Security</h3>
          <p>
            We implement reasonable security measures to protect your personal information from unauthorized access, alteration, disclosure, or destruction.
          </p>

          <h3 className="text-xl font-bold mt-6 text-gray-900">5. Changes to This Privacy Policy</h3>
          <p>
            We may update this Privacy Policy from time to time. Your continued use of the site following the posting of changes constitutes your acceptance of such changes.
          </p>
          
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
