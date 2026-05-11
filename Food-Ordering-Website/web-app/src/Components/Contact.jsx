import React, { useState } from 'react';
import { BiPhone, BiEnvelope, BiMap } from 'react-icons/bi';

const Contact = () => {
  const [formData, SetFormData] = useState({
    name: '', email: '', phone: '',  message: '' 
  });

  const [formSubmitted, SetFormSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if(!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      alert("Error! you have to enter these fields of form....")
      return;
    }
    console.log('Form is submitted with data:', formData);
    SetFormSubmitted(true);

    setTimeout(() => {
      SetFormData({ name: '', email: '', phone: '', message: '' });
      SetFormSubmitted(false);
    }, 3000);
  };

  return (
    <section id='contact' className='py-20 px-8 md:px-24 bg-gray-300 mt-10'>
      <div className='max-w-6xl mx-auto'>
        <h2 className='text-4xl capitalize text-center font-bold -mt-8'> Get in touch with us </h2>
        <p className='text-xl text-gray-700 text-center mt-6'> We'd love to hear from you! </p>

        <div className='grid md:grid-cols-2 gap-5 mt-8'> 
          {/* LEFT COLUMN */}
          <div className='space-y-6'>
            <h2 className='text-black font-bold text-2xl mt-2'> Contact Information </h2>

            <div className='flex items-center space-x-4'>
              <div className='text-white bg-black p-3 rounded-lg'> 
                <BiPhone size={24} /> 
              </div>
              <div> 
                <p className='text-black font-bold'> Phone </p>
                <p className='text-gray-800'> +1 (555) 123-4567 </p>
              </div>
            </div>

            <div className='flex items-center space-x-4 pt-5'>
              <div className='text-white bg-black p-3 rounded-lg'> 
                <BiEnvelope size={24} /> 
              </div>
              <div> 
                <p className='text-black font-bold'> Email </p>
                <p className='text-gray-800'> info@foodie.com </p>
              </div>
            </div>

            <div className='flex items-center space-x-4 pt-5'>
              <div className='text-white bg-black p-3 rounded-lg'> 
                <BiMap size={24} /> 
              </div>
              <div> 
                <p className='text-black font-bold'> Address </p>
                <p className='text-gray-800'> 123 Food Street, City </p>
              </div>
            </div>

            <div className="bg-black text-white w-80 py-5 px-6 rounded-lg mt-8">
                <h4 className="font-bold text-2xl mb-4 underline">Opening Hours</h4>
                <p className="text-lg pb-3">Monday - Friday: 9AM - 10PM</p>
                <p className="text-lg pb-3">Saturday: 10AM - 11PM</p>
                <p className="text-lg pb-3">Sunday: 10AM - 9PM</p>
            </div>
          </div>

          {/* RIGHT COLUMN */}
          <div className="bg-white p-8 rounded-xl shadow-lg ml-5">
            {
              formSubmitted ? (
              <div className="text-center py-12 bg-green-100 text-green-700 p-6 rounded-lg">
                <p className="text-xl font-bold">Thank You!</p>
                <p className="mt-2">Message sent successfully.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                
                <div>
                  <label className="block font-semibold mb-2">Full Name <span className='font-bold
                    text-red-700'> * </span> </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={(e) => SetFormData({...formData, name: e.target.value})}
                    required
                    placeholder="Enter your name..."
                    className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-black"
                  />
                </div>

                <div>
                  <label className="block font-semibold mb-2">Email <span className='font-bold
                    text-red-700'> * </span> </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={(e) => SetFormData({...formData, email: e.target.value})}
                    required
                    placeholder="Enter your email address..."
                    className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-black"
                  />
                </div>

                <div>
                  <label className="block font-semibold mb-2">Phone <span className='font-bold
                    text-red-700'> * </span> </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={(e) => SetFormData({...formData, phone: e.target.value})}
                    placeholder="+1 (555) 123-4567"
                    className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-black"
                  />
                </div>

                <div>
                  <label className="block font-semibold mb-2">Message <span className='font-bold
                    text-red-700'> * </span> </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={(e) => SetFormData({...formData, message: e.target.value})}
                    required
                    rows="4"
                    placeholder="Your message..."
                    className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-black" />
                </div>

                <button type="submit" onClick={handleSubmit} className="w-fit px-6 ml-35 bg-black text-white 
                  py-3 rounded-lg font-semibold hover:bg-gray-800 hover:font-bold cursor-pointer text-xl"> Send Message 
                </button>
              </form>
            )}
          </div>
        </div>

      </div>
    </section>
  )
}

export default Contact;