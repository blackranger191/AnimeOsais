
import React from 'react';

const ContactPage: React.FC = () => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Thank you for your message! We'll get back to you soon.");
    (e.target as HTMLFormElement).reset();
  };

  return (
    <div className="max-w-4xl mx-auto bg-surface p-8 rounded-lg">
      <h1 className="text-3xl font-bold text-center mb-2">Contact Us</h1>
      <p className="text-center text-textSecondary mb-8">Have a question or need support? Drop us a line!</p>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-textSecondary mb-2">Name</label>
            <input type="text" id="name" required className="w-full bg-background border border-gray-600 rounded-md py-2 px-3 focus:ring-primary focus:border-primary" />
          </div>
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-textSecondary mb-2">Email</label>
            <input type="email" id="email" required className="w-full bg-background border border-gray-600 rounded-md py-2 px-3 focus:ring-primary focus:border-primary" />
          </div>
        </div>
        <div>
          <label htmlFor="subject" className="block text-sm font-medium text-textSecondary mb-2">Subject</label>
          <input type="text" id="subject" required className="w-full bg-background border border-gray-600 rounded-md py-2 px-3 focus:ring-primary focus:border-primary" />
        </div>
        <div>
          <label htmlFor="message" className="block text-sm font-medium text-textSecondary mb-2">Message</label>
          <textarea id="message" rows={5} required className="w-full bg-background border border-gray-600 rounded-md py-2 px-3 focus:ring-primary focus:border-primary"></textarea>
        </div>
        <div className="text-center">
          <button type="submit" className="bg-primary text-white px-8 py-3 rounded-md font-semibold hover:bg-purple-700 transition-colors">
            Send Message
          </button>
        </div>
      </form>
    </div>
  );
};

export default ContactPage;
