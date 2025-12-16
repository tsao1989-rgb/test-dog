import React from 'react';
import { Button } from './ui/Button';
import { useLanguage } from '../LanguageContext';

const Account: React.FC = () => {
  const { t } = useLanguage();

  return (
    <div className="animate-fadeIn pt-32 pb-24 min-h-[80vh] flex items-center justify-center bg-stone-50 px-6">
       <div className="max-w-md w-full bg-white p-10 shadow-sm border border-stone-100">
          <div className="text-center mb-10">
             <h1 className="font-serif text-3xl mb-2">{t('Welcome Back')}</h1>
             <p className="text-stone-500 text-sm">Access your subscriptions and order history.</p>
          </div>
          
          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
             <div>
                <label className="block text-xs uppercase tracking-wider text-stone-500 mb-2">{t('Email address')}</label>
                <input type="email" className="w-full border border-stone-300 px-4 py-3 text-text focus:outline-none focus:border-muted-gold" />
             </div>
             <div>
                <label className="block text-xs uppercase tracking-wider text-stone-500 mb-2">Password</label>
                <input type="password" className="w-full border border-stone-300 px-4 py-3 text-text focus:outline-none focus:border-muted-gold" />
             </div>
             <div className="flex justify-between items-center text-xs">
                <label className="flex items-center gap-2 cursor-pointer text-stone-500">
                   <input type="checkbox" className="accent-muted-gold" /> Remember me
                </label>
                <a href="#" onClick={(e) => e.preventDefault()} className="text-stone-400 hover:text-text">Forgot password?</a>
             </div>
             <Button className="w-full">Sign In</Button>
          </form>
          
          <div className="mt-8 text-center text-sm text-stone-500">
             Don't have an account? <a href="#" onClick={(e) => e.preventDefault()} className="text-muted-gold hover:underline">Create one</a>
          </div>
       </div>
    </div>
  );
};

export default Account;