import React from 'react';
import { AlertCircle } from 'lucide-react';

/**
 * @param {object} props
 * @param {string} props.id
 * @param {string} props.label
 * @param {string} props.type
 * @param {object} props.register
 * @param {object} [props.error]
 * @param {string} [props.placeholder]
 */
function FormInput({ id, label, type, register, error, placeholder }) {
  const isTextarea = type === 'textarea';
  const InputComponent = isTextarea ? 'textarea' : 'input';

  return (
    <div className="w-full">
      <label htmlFor={id} className="block text-lg font-medium text-brand-text mb-2">
        {label}
      </label>
      <div className="relative">
        <InputComponent
          id={id}
          type={type}
          {...register}
          placeholder={placeholder}
          rows={isTextarea ? 5 : undefined}
          className={`w-full px-4 py-3 bg-white border-2 rounded-lg text-brand-text focus:outline-none focus:ring-2 transition-colors duration-300 ${
            error
              ? 'border-red-500 focus:ring-red-400'
              : 'border-slate-300 focus:border-brand-primary focus:ring-brand-primary/50'
          }`}
        />
        {error && (
          <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
            <AlertCircle className="h-5 w-5 text-red-500" />
          </div>
        )}
      </div>
      {error && <p className="mt-2 text-sm text-red-600">{error.message}</p>}
    </div>
  );
}

export default FormInput;