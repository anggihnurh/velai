import { Controller, Control, FieldValues, Path } from 'react-hook-form';
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldLabel,
} from '@/components/ui/field';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

export interface SelectOption {
  value: string;
  label: string;
}

interface FieldSelectProps<TFieldValues extends FieldValues> {
  name: Path<TFieldValues>;
  control: Control<TFieldValues>;
  label?: string;
  description?: string;
  placeholder?: string;
  options: SelectOption[];
  disabled?: boolean;
  required?: boolean;
  orientation?: 'vertical' | 'horizontal' | 'responsive';
}

export function FieldSelect<TFieldValues extends FieldValues>({
  name,
  control,
  label,
  description,
  placeholder = 'Select an option',
  options,
  disabled = false,
  required = false,
  orientation = 'vertical',
}: FieldSelectProps<TFieldValues>) {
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
            <Select
              value={field.value ?? ''}
              onValueChange={field.onChange}
              disabled={disabled}
            >
              <SelectTrigger
                id={name}
                aria-invalid={!!error}
                className="w-full h-auto p-3 rounded-lg border border-neutral-700! bg-neutral-800! text-white! data-placeholder:text-neutral-500! focus:border-neutral-600! focus:ring-neutral-700! focus:ring-2 transition-all shadow-none"
              >
                <SelectValue placeholder={placeholder} className="text-neutral-500" />
              </SelectTrigger>
              <SelectContent className="bg-neutral-800 border border-neutral-700">
                {options.map((option) => (
                  <SelectItem key={option.value} value={option.value} className="text-white hover:bg-neutral-700 focus:bg-neutral-700">
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {description && <FieldDescription className="text-xs text-neutral-500 mt-1">{description}</FieldDescription>}
            {error?.message && <FieldError className="text-xs text-red-400 mt-1">{error.message}</FieldError>}
          </FieldContent>
        </Field>
      )}
    />
  );
}
