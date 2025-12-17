import { SportTypeEnum } from '@/lib/types';
import { RadioGroup, RadioGroupItem } from '@radix-ui/react-radio-group';
import { Control, Controller, FieldValues, Path } from 'react-hook-form';
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldSet,
  FieldTitle,
} from '../ui/field';

export interface FieldSportTypeProps<TFieldValues extends FieldValues> {
  name: Path<TFieldValues>;
  control: Control<TFieldValues>;
  label?: string;
  description?: string;
}

export function FieldSportType<TFieldValues extends FieldValues>({
  name,
  control,
  label,
  description,
}: FieldSportTypeProps<TFieldValues>) {
  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState: { error } }) => (
        <div className="w-full max-w-md">
          <FieldGroup data-invalid={!!error}>
            <FieldSet>
              {label && (
                <FieldLabel htmlFor="compute-environment-p8w">
                  {label}
                </FieldLabel>
              )}
              {description && (
                <FieldDescription>{description}</FieldDescription>
              )}
              <RadioGroup
                value={field.value}
                onValueChange={field.onChange}
                defaultValue={SportTypeEnum.CYCLING}
                className="space-y-3"
              >
                <FieldLabel htmlFor={SportTypeEnum.CYCLING}>
                  <Field orientation="horizontal">
                    <FieldContent>
                      <div className="flex items-center gap-3">
                        <span className="text-3xl">🚴</span>
                        <div>
                          <FieldTitle>Bersepeda</FieldTitle>
                          <FieldDescription>
                            Jenis sepeda apapun
                          </FieldDescription>
                        </div>
                      </div>
                    </FieldContent>
                    <RadioGroupItem
                      value={SportTypeEnum.CYCLING}
                      id={SportTypeEnum.CYCLING}
                    />
                  </Field>
                </FieldLabel>

                <FieldLabel htmlFor={SportTypeEnum.RUNNING}>
                  <Field orientation="horizontal">
                    <FieldContent>
                      <div className="flex items-center gap-3">
                        <span className="text-3xl">🏃</span>
                        <div>
                          <FieldTitle>Berlari</FieldTitle>
                          <FieldDescription>
                            Lari jalan raya, trail, atau trek
                          </FieldDescription>
                        </div>
                      </div>
                    </FieldContent>
                    <RadioGroupItem
                      value={SportTypeEnum.RUNNING}
                      id={SportTypeEnum.RUNNING}
                    />
                  </Field>
                </FieldLabel>
              </RadioGroup>
            </FieldSet>
          </FieldGroup>
          {error?.message && (
            <FieldError className="text-xs text-red-400 mt-1">
              {error.message}
            </FieldError>
          )}
        </div>
      )}
    />
  );
}
