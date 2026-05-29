import React, { useState, useEffect } from 'react';
import { RecaptchaVerifier, signInWithPhoneNumber } from 'firebase/auth';
import { auth } from '../firebase';
import { Phone, CheckCircle2, Loader2 } from 'lucide-react';

interface AuthProps {
  onLogin: (user: any) => void;
}

const Auth: React.FC<AuthProps> = ({ onLogin }) => {
  const [countryCode, setCountryCode] = useState('+251');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [verificationCode, setVerificationCode] = useState('');
  const [confirmationResult, setConfirmationResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const countries = [
    { code: '+251', name: 'Ethiopia' },
    { code: '+966', name: 'Saudi Arabia' },
    { code: '+971', name: 'UAE (Dubai)' },
    { code: '+1', name: 'USA/Canada' },
    { code: '+44', name: 'UK' },
    { code: '+249', name: 'Sudan' },
    { code: '+254', name: 'Kenya' },
    { code: '+252', name: 'Somalia' },
    { code: '+253', name: 'Djibouti' },
    { code: '+291', name: 'Eritrea' },
  ];

  useEffect(() => {
    const initRecaptcha = () => {
      try {
        if (!(window as any).recaptchaVerifier) {
          (window as any).recaptchaVerifier = new RecaptchaVerifier(auth, 'recaptcha-container', {
            'size': 'invisible',
            'callback': () => {
              console.log('Recaptcha solved');
            }
          });
        }
      } catch (err) {
        console.error("Recaptcha initialization error:", err);
      }
    };
    initRecaptcha();

    return () => {
      if ((window as any).recaptchaVerifier) {
        (window as any).recaptchaVerifier.clear();
        (window as any).recaptchaVerifier = null;
      }
    };
  }, []);

  const handleSendCode = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const fullPhoneNumber = countryCode + phoneNumber;

    try {
      const appVerifier = (window as any).recaptchaVerifier;
      if (!appVerifier) {
        throw new Error("Recaptcha verifier is not initialized");
      }
      const confirmation = await signInWithPhoneNumber(auth, fullPhoneNumber, appVerifier);
      setConfirmationResult(confirmation);
    } catch (err: any) {
      console.error("Detailed Auth Error:", err);
      const errorCode = err.code;
      const errorMessage = err.message;

      if (errorCode === 'auth/invalid-phone-number') {
        setError('Lakkofsa bilbilaa dogoggora dha. Maaloo lakkofsa sirrii galchaa.');
      } else if (errorCode === 'auth/api-key-not-valid') {
        setError('API Key Firebase keessan dogoggora dha. Maaloo Firebase Console irraa irra deebi\'uun galchaa.');
      } else if (errorCode === 'auth/operation-not-allowed') {
        setError('Firebase Console irratti "Phone Authentication" hin banne (Enable hin taane). Maaloo bansiisi.');
      } else if (errorCode === 'auth/too-many-requests') {
        setError('Yeroo baay\'ee yaaltaniittu. Maaloo xiqqoo eegaa deebi\'aa yaalaa.');
      } else if (errorCode === 'auth/unauthorized-domain') {
        setError('Domain keessan Firebase irratti "Authorized" miti. Firebase Console irratti localhost dabalaa.');
      } else {
        setError(`Dogoggora Firebase (${errorCode}): ${errorMessage}`);
      }
    }
    setLoading(false);
  };

  const handleVerifyCode = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!verificationCode || verificationCode.length < 6) {
      setError('Maaloo koodii guutuu (digit 6) galchaa.');
      return;
    }
    setLoading(true);
    setError('');
    try {
      const result = await confirmationResult.confirm(verificationCode);
      // Success! User is logged in.
      // We don't necessarily need to call onLogin here because 
      // App.tsx's onAuthStateChanged will catch it, but it's good for immediate UI feedback.
      onLogin(result.user);
    } catch (err: any) {
      console.error("Verification Error:", err);
      setError('Koodiin galchite dogoggora dha ykn expire ta\'eera.');
    }
    setLoading(false);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] p-6 bg-white dark:bg-gray-800 rounded-2xl shadow-xl max-w-md mx-auto relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute -top-24 -right-24 w-48 h-48 bg-blue-500/10 rounded-full blur-3xl"></div>
      <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-purple-500/10 rounded-full blur-3xl"></div>

      <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center mb-6 relative z-10">
        <Phone className="text-blue-600 dark:text-blue-300 w-8 h-8" />
      </div>
      
      <h2 className="text-4xl font-black mb-2 text-blue-600 dark:text-blue-400 italic relative z-10 tracking-tighter">Meta-Media</h2>
      <h3 className="text-xl font-bold mb-2 text-gray-800 dark:text-white relative z-10">Baga nagaan dhuftan!</h3>
      <p className="text-gray-500 dark:text-gray-400 mb-8 text-center relative z-10">
        {!confirmationResult 
          ? 'Lakkofsa bilbilaa keessan galchuun koodii mirkaneessaa argadhaa.' 
          : `Koodii bilbila keessan ${countryCode}${phoneNumber} irratti ergame galchaa.`}
      </p>

      {!confirmationResult ? (
        <form onSubmit={handleSendCode} className="w-full space-y-4 relative z-10">
          <div className="flex space-x-2">
            <select
              value={countryCode}
              onChange={(e) => setCountryCode(e.target.value)}
              className="p-4 border border-gray-300 dark:border-gray-600 rounded-xl bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none transition appearance-none cursor-pointer"
            >
              {countries.map((c) => (
                <option key={c.code} value={c.code}>
                  {c.code}
                </option>
              ))}
            </select>
            <input
              type="tel"
              placeholder="912345678"
              value={phoneNumber}
              onChange={(e) => setPhoneNumber(e.target.value)}
              className="flex-1 p-4 border border-gray-300 dark:border-gray-600 rounded-xl bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none transition"
              required
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-xl flex items-center justify-center space-x-2 transition shadow-lg hover:shadow-blue-500/50 active:scale-95 disabled:opacity-50"
          >
            {loading ? <Loader2 className="animate-spin" /> : <span>Koodii Ergi</span>}
          </button>
        </form>
      ) : (
        <form onSubmit={handleVerifyCode} className="w-full space-y-4 relative z-10">
          <div className="space-y-2">
            <input
              type="text"
              placeholder="0 0 0 0 0 0"
              value={verificationCode}
              onChange={(e) => setVerificationCode(e.target.value.replace(/\D/g, ''))}
              className="w-full p-4 border border-gray-300 dark:border-gray-600 rounded-xl bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none transition text-center tracking-[1em] text-2xl font-bold"
              maxLength={6}
              required
            />
            <p className="text-xs text-center text-gray-400">Koodii dijitii 6 galchi</p>
          </div>
          <button
            type="submit"
            disabled={loading || verificationCode.length < 6}
            className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-4 rounded-xl flex items-center justify-center space-x-2 transition shadow-lg hover:shadow-green-500/50 active:scale-95 disabled:opacity-50"
          >
            {loading ? <Loader2 className="animate-spin" /> : (
              <>
                <CheckCircle2 className="w-5 h-5" />
                <span>Mirkaneessi</span>
              </>
            )}
          </button>
          <button 
            type="button"
            onClick={() => setConfirmationResult(null)}
            className="w-full py-2 text-sm text-gray-500 hover:text-blue-600 transition"
          >
            Lakkofsa jijjiiruuf deebi'i
          </button>
        </form>
      )}

      {error && <p className="mt-4 text-red-500 text-sm relative z-10">{error}</p>}
      <div id="recaptcha-container"></div>
    </div>
  );
};

export default Auth;
