import { useState } from 'react';
import { gymConfig } from '../../data/gymConfig';

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    goal: 'Weight Loss',
  });

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!formData.name.trim()) {
      alert('Please enter a valid name.');
      return;
    }

    const phoneRegex = /^[6-9]\d{9}$/;
    if (!phoneRegex.test(formData.phone)) {
      alert('Please enter a valid 10-digit mobile number.');
      return;
    }

    const whatsappNumber = gymConfig.basicInfo.whatsappNumber;
    const encodedMessage = encodeURIComponent(
      `Hello ${gymConfig.basicInfo.name}, I am interested in joining. Here are my details:\nName: ${formData.name}\nPhone: ${formData.phone}\nGoal/Plan: ${formData.goal}`
    );

    window.open(`https://wa.me/${whatsappNumber}?text=${encodedMessage}`, '_blank', 'noopener,noreferrer');
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="mx-auto max-w-lg rounded-2xl border border-zinc-800 bg-zinc-900 p-6 shadow-[0_0_35px_rgba(163,230,53,0.08)]"
    >
      <div className="mb-6">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-lime-400">Quick Inquiry</p>
        <h2 className="mt-2 text-2xl font-semibold text-white">Start Your Transformation</h2>
      </div>

      <div className="space-y-4">
        <div>
          <label htmlFor="name" className="mb-2 block text-sm font-medium text-zinc-300">
            Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            value={formData.name}
            onChange={handleChange}
            required
            placeholder="Enter your name"
            className="w-full rounded-xl border border-zinc-700 bg-zinc-950 px-4 py-3 text-white outline-none transition focus:border-lime-400 focus:ring-2 focus:ring-lime-400/30"
          />
        </div>

        <div>
          <label htmlFor="phone" className="mb-2 block text-sm font-medium text-zinc-300">
            Phone Number
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            value={formData.phone}
            onChange={handleChange}
            required
            placeholder="Enter your phone number"
            className="w-full rounded-xl border border-zinc-700 bg-zinc-950 px-4 py-3 text-white outline-none transition focus:border-lime-400 focus:ring-2 focus:ring-lime-400/30"
          />
        </div>

        <div>
          <label htmlFor="goal" className="mb-2 block text-sm font-medium text-zinc-300">
            Goal / Plan
          </label>
          <select
            id="goal"
            name="goal"
            value={formData.goal}
            onChange={handleChange}
            className="w-full rounded-xl border border-zinc-700 bg-zinc-950 px-4 py-3 text-white outline-none transition focus:border-lime-400 focus:ring-2 focus:ring-lime-400/30"
          >
            <option>Weight Loss</option>
            <option>Muscle Gain</option>
            <option>General Fitness</option>
            <option>Strength Training</option>
          </select>
        </div>
      </div>

      <button
        type="submit"
        className="mt-6 w-full rounded-full bg-lime-400 px-5 py-3 font-semibold text-black transition hover:bg-lime-300"
      >
        Contact on WhatsApp
      </button>
    </form>
  );
};

export default ContactForm;
