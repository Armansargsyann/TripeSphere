import { useState } from 'react';
import { useForm, type SubmitHandler } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { useAppDispatch } from '../../app/hooks';
import { forgotPassword } from '../../features/User/UserAPI';
import { useTranslation } from 'react-i18next';

type ForgotPasswordData = {
  username: string; 
};

export function ForgotPassword() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  
  const [message, setMessage] = useState<string | null>(null);
  const [isSuccess, setIsSuccess] = useState(false);
  
  const {
    handleSubmit,
    register,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<ForgotPasswordData>();

  const onSubmit: SubmitHandler<ForgotPasswordData> = (data) => {
    setMessage(null); 
    setIsSuccess(false);

    dispatch(forgotPassword(data))
      .unwrap()
      .then((successMessage) => { 
        setIsSuccess(true);
        setMessage(successMessage);
        reset(); 
      })
      .catch((error) => {
        setIsSuccess(false);
        const errorMessage = error.message || t("forgotPassword.failureMessage");
        setMessage(errorMessage);
      });
  };

  if(!localStorage.getItem("tokenforgotpassword")){
    return (
      <div className="max-w-md mx-auto mt-12 p-6 bg-white shadow-xl rounded-lg border border-gray-200">
        
        <h2 className="text-3xl font-bold text-gray-800 mb-2 text-center">
          {t("forgotPassword.title")}
        </h2>
        
        <p className="text-sm text-gray-600 mb-6 text-center">
          {t("forgotPassword.description")}
        </p>

        {message && (
          <div 
            className={`p-3 mb-4 rounded-md text-sm font-medium ${
              isSuccess 
                ? 'bg-green-100 text-green-800 border border-green-300' 
                : 'bg-red-100 text-red-800 border border-red-300'
            }`}
          >
            {message} 
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label htmlFor="username" className="block text-sm font-medium text-gray-700 mb-1">
              {t("forgotPassword.username_label")}
            </label>
            
            <input
              id="username"
              type="text"
              placeholder={t("forgotPassword.username_placeholder")}
              className={`w-full p-3 border rounded-lg focus:outline-none focus:ring-2 transition duration-150 ${
                errors.username 
                  ? 'border-red-500 focus:ring-red-500' 
                  : 'border-gray-300 focus:ring-blue-500'
              }`}
              {...register('username', {
                required: t("forgotPassword.errors.required"),
                minLength: { value: 4, message: t("forgotPassword.errors.minLength") } 
              })}
            />
            
            {errors.username && (
              <p className="mt-1 text-sm text-red-600">{errors.username.message}</p>
            )}
          </div>

          <button
            type="submit"
            disabled={isSubmitting} 
            className={`w-full py-3 px-4 rounded-lg text-white font-semibold transition duration-300 ease-in-out ${
              isSubmitting
                ? 'bg-gray-400 cursor-not-allowed' 
                : 'bg-blue-600 hover:bg-blue-700 focus:ring-4 focus:ring-blue-300' 
            }`}
          >
            {isSubmitting ? t("forgotPassword.sending") : t("forgotPassword.submit_button")}
          </button>
          
          <p className="text-center text-sm mt-4">
            <button 
              type="button" 
              onClick={() => navigate("/signin")}
              className="text-blue-600 hover:underline font-medium"
            >
              {t("forgotPassword.return_signin")}
            </button>
          </p>
        </form>
      </div>
    );
  } else {
    return (
      <div className="text-center mt-10">
        <h2 className="text-2xl font-bold text-red-600">
          {t("forgotPassword.already_sent_title")}
        </h2>
        <p className="mt-4 text-gray-700">
          {t("forgotPassword.already_sent_description")}
        </p>    
      </div>
    );
  }
}
