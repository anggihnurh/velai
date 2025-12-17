import { Controller, Control, FieldValues, Path } from 'react-hook-form';
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldLabel,
} from '@/components/ui/field';
import { Input } from '@/components/ui/input';

interface FieldInputProps<TFieldValues extends FieldValues> {
  name: Path<TFieldValues>;
  control: Control<TFieldValues>;
  label?: string;
  description?: string;
  placeholder?: string;
  type?: 'text' | 'email' | 'password' | 'number' | 'tel' | 'url';
  disabled?: boolean;
  required?: boolean;
  orientation?: 'vertical' | 'horizontal' | 'responsive';
}

export function FieldInput<TFieldValues extends FieldValues>({
  name,
  control,
  label,
  description,
  placeholder,
  type = 'text',
  disabled = false,
  required = false,
  orientation = 'vertical',
}: FieldInputProps<TFieldValues>) {
  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState: { error } }) => (
        <Field
          orientation={orientation}
          data-invalid={!!error}
          data-disabled={disabled}
        >
          {label && (
            <FieldLabel htmlFor={name} className="block text-sm font-medium text-neutral-300">
              {label}
              {required && <span className="text-red-400 ml-1">*</span>}
            </FieldLabel>
          )}
          <FieldContent>
            <Input
              id={name}
              type={type}
              placeholder={placeholder}
              disabled={disabled}
              aria-invalid={!!error}
              {...field}
              value={field.value ?? ''}
              className="w-full h-auto px-3 py-3 rounded-lg border border-neutral-700! bg-neutral-800! text-white! placeholder:text-neutral-500! focus:border-neutral-600! focus:ring-neutral-700! focus:ring-2 transition-all shadow-none"
            />
            {description && <FieldDescription className="text-xs text-neutral-500 mt-1">{description}</FieldDescription>}
            {error?.message && <FieldError className="text-xs text-red-400 mt-1">{error.message}</FieldError>}
          </FieldContent>
        </Field>
      )}
    />
  );
}
