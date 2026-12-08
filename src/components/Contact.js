import React, { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', contact: '', message: '' });
  const [copied, setCopied] = useState(false);

  const handleCopyPhone = () => {
    navigator.clipboard.writeText('+998918037065');
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const text = `Salom Nurbek! Portfoliodan xabar:%0A%0AIsm: ${formData.name}%0AAloqa: ${formData.contact}%0AXabar: ${formData.message}`;
    window.open(`https://t.me/wtrder?text=${text}`, '_blank');
    setFormData({ name: '', contact: '', message: '' });
  };

  return (
    <div className="py-24 bg-zinc-950 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-zinc-100 tracking-tight">
            Men bilan <span className="text-purple-500">Bog'lanish</span>
          </h2>
          <div className="w-16 h-1 bg-purple-600 mx-auto mt-4 rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="bg-zinc-900 p-8 rounded-2xl border border-purple-500/20 shadow-xl space-y-6">
            <h3 className="text-2xl font-semibold text-zinc-100 mb-2">Aloqa ma'lumotlarim</h3>

            <div className="flex items-center justify-between p-4 rounded-xl bg-zinc-950 border border-purple-500/10">
              <div>
                <p className="text-xs text-zinc-400">Telefon raqam</p>
                <a href="tel:+998918037065" className="font-medium text-zinc-200 hover:text-purple-400">
                  +998 91 803 70 65
                </a>
              </div>
              <button
                type="button"
                onClick={handleCopyPhone}
                className="px-3 py-1.5 rounded-lg bg-purple-600/20 hover:bg-purple-600/30 text-purple-300 text-xs font-medium cursor-pointer transition-colors border-none"
              >
                {copied ? 'Nusxalandi!' : 'Nusxalash'}
              </button>
            </div>

            <a
              href="https://t.me/wtrder"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between p-4 rounded-xl bg-zinc-950 border border-purple-500/10 hover:border-purple-500/40 transition-colors"
            >
              <div>
                <p className="text-xs text-zinc-400">Telegram</p>
                <p className="font-medium text-zinc-200">@wtrder</p>
              </div>
              <span className="text-purple-400 text-sm">Yozish &rarr;</span>
            </a>

            <a
              href="https://instagram.com/oybekov_04_"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between p-4 rounded-xl bg-zinc-950 border border-purple-500/10 hover:border-purple-500/40 transition-colors"
            >
              <div>
                <p className="text-xs text-zinc-400">Instagram</p>
                <p className="font-medium text-zinc-200">@oybekov_04_</p>
              </div>
              <span className="text-purple-400 text-sm">Ochish &rarr;</span>
            </a>
          </div>

          <div className="bg-zinc-900 p-8 rounded-2xl border border-purple-500/20 shadow-xl">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-zinc-300 mb-1">Ismingiz</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg bg-zinc-950 border border-purple-500/20 text-zinc-100 focus:outline-none focus:border-purple-500 transition-colors"
                  placeholder="Ismingizni kiriting"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-zinc-300 mb-1">Telegram yoki Telefon</label>
                <input
                  type="text"
                  required
                  value={formData.contact}
                  onChange={(e) => setFormData({ ...formData, contact: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg bg-zinc-950 border border-purple-500/20 text-zinc-100 focus:outline-none focus:border-purple-500 transition-colors"
                  placeholder="@username yoki +998..."
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-zinc-300 mb-1">Xabar</label>
                <textarea
                  rows="4"
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg bg-zinc-950 border border-purple-500/20 text-zinc-100 focus:outline-none focus:border-purple-500 transition-colors"
                  placeholder="Xabaringizni yozing..."
                ></textarea>
              </div>
              <button
                type="submit"
                className="w-full py-3.5 rounded-lg bg-purple-600 hover:bg-purple-700 text-white font-medium transition-all duration-300 shadow-lg shadow-purple-600/20 cursor-pointer border-none"
              >
                Telegram orqali yuborish
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
