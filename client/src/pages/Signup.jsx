// import React, { useState } from 'react';
// import { Sparkles, Calendar, Mail, User, Lock } from 'lucide-react';
// import axios from 'axios';

// const Signup = () => {
//   const [formData, setFormData] = useState({
//     name: '', email: '', password: '', dob: ''
//   });

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       // This sends the data to the Backend "Brain" we built earlier!
//       const res = await axios.post('http://localhost:5000/api/auth/register', formData);
//       alert("Welcome to Maitri! Your referral code is: " + res.data.referralCode);
//     } catch (err) {
//       alert("Registration failed. Make sure your server is running!");
//     }
//   };

//   return (
//     <div className="min-h-screen bg-blue-50 flex items-center justify-center p-4">
//       <div className="bg-white p-8 rounded-[32px] shadow-xl w-full max-w-md border border-blue-100">
//         <div className="text-center mb-8">
//           <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
//             <Sparkles className="text-blue-600 w-8 h-8" />
//           </div>
//           <h2 className="text-2xl font-bold text-gray-800">Create your Safe Space</h2>
//           <p className="text-gray-500 text-sm">Join the Gauhati University community</p>
//         </div>

//         <form onSubmit={handleSubmit} className="space-y-4">
//           <div className="relative">
//             <User className="absolute left-3 top-3 text-gray-400 w-5 h-5" />
//             <input 
//               type="text" placeholder="Full Name" 
//               className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-blue-400 outline-none transition"
//               onChange={(e) => setFormData({...formData, name: e.target.value})}
//               required
//             />
//           </div>

//           <div className="relative">
//             <Mail className="absolute left-3 top-3 text-gray-400 w-5 h-5" />
//             <input 
//               type="email" placeholder="GU Email Address" 
//               className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-blue-400 outline-none transition"
//               onChange={(e) => setFormData({...formData, email: e.target.value})}
//               required
//             />
//           </div>

//           <div className="relative">
//             <Calendar className="absolute left-3 top-3 text-gray-400 w-5 h-5" />
//             <input 
//               type="date" 
//               className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-blue-400 outline-none transition text-gray-500"
//               onChange={(e) => setFormData({...formData, dob: e.target.value})}
//               required
//             />
//             <p className="text-[10px] text-blue-400 mt-1 ml-1 font-medium">Needed for your Astrology profile ✨</p>
//           </div>

//           <div className="relative">
//             <Lock className="absolute left-3 top-3 text-gray-400 w-5 h-5" />
//             <input 
//               type="password" placeholder="Password" 
//               className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-blue-400 outline-none transition"
//               onChange={(e) => setFormData({...formData, password: e.target.value})}
//               required
//             />
//           </div>

//           <button type="submit" className="w-full bg-blue-600 text-white font-bold py-4 rounded-xl hover:bg-blue-700 transition shadow-lg shadow-blue-100 mt-4">
//             Set up Profile
//           </button>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default Signup;

// const handleSubmit = (e) => {
//     e.preventDefault();
    
//     // 1. Save to Browser Memory (LocalStorage)
//     localStorage.setItem('maitri_user', JSON.stringify(formData));
    
//     // 2. Generate a "Magic" Referral Code locally
//     const mockReferral = "MAITRI-" + Math.floor(1000 + Math.random() * 9000);
    
//     alert(`Welcome to Maitri! ✨\n\nYour profile is saved locally.\nYour referral code: ${mockReferral}`);
    
//     // 3. Move to the Dashboard (we will build this next)
//     window.location.reload(); 
//   };

  const handleSubmit = (e) => {
  e.preventDefault();
  const userData = { name: formData.name, dob: formData.dob };
  
  // Save to memory
  localStorage.setItem('maitri_user', JSON.stringify(userData));
  
  // This tells App.jsx to switch views immediately
  if(props.onSignupSuccess) {
    props.onSignupSuccess(userData);
  }
};