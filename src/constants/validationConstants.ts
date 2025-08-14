import { Errors, PollOption } from '@/types/voteTypes.ts/voteTypes';
import { Dayjs } from 'dayjs';
import * as Yup from 'yup';

export const validatePollForm = (
  title: string,
  description: string,
  options: PollOption[],
  endDate: Dayjs | null,
  setErrors: (errors: Errors) => void
): boolean => {
  const newErrors: Errors = {};
  newErrors.title = title.trim() === '';
  newErrors.description = description.trim() === '';
  newErrors.endDate = !endDate;

  const optionErrors = options.map((o) => o.value.trim() === '');
  const values = options.map((o) => o.value.trim());
  values.forEach((val, idx) => {
    if (val && values.indexOf(val) !== idx) {
      optionErrors[idx] = true;
    }
  });

  newErrors.options = optionErrors;
  setErrors(newErrors);

  return !(
    newErrors.title ||
    newErrors.description ||
    newErrors.endDate ||
    optionErrors.some((e) => e)
  );
};

export const validationSchema = Yup.object({
  email: Yup.string()
    .email('Невірний формат email')
    .required('Email обов’язковий'),
  password: Yup.string()
    .min(6, 'Мінімум 6 символів')
    .required('Пароль обов’язковий'),
});
