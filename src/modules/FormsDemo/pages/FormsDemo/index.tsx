import { PageTitle } from '@shared/components';
import {
   CheckboxInput,
   ColorInput,
   DateInput,
   Editor,
   FileUploader,
   Label,
   MaskInput,
   NumberInput,
   OTPInput,
   PasswordInput,
   PhoneInput,
   Select,
   SwitchInput,
   Textarea,
   TextInput,
   TimeInput,
} from '@shared/components/forms';
import type {
   SelectOption,
   SelectValue,
} from '@shared/components/forms/Select/types';
import Language from '@shared/layout/Header/Language';
import Theme from '@shared/layout/Header/Theme';
import { useState, type FormEvent, type ReactNode } from 'react';
const options: SelectOption[] = [
   { label: 'Toshkent shahri', value: 'tashkent' },
   { label: 'Samarqand viloyati', value: 'samarkand' },
   { label: 'Buxoro viloyati', value: 'bukhara' },
   { label: 'Farg‘ona viloyati', value: 'fergana' },
];
const inputSizes = [
   { label: 'Kichik', value: 'sm' },
   { label: 'O‘rta', value: 'md' },
   { label: 'Katta', value: 'lg' },
] as const;
const DemoCard = ({
   children,
   description,
   title,
}: {
   children: ReactNode;
   description: string;
   title: string;
}) => (
   <section className='main-card-wrapper p-5'>
      <div className='mb-4'>
         <h2 className='text-lg font-semibold'>{title}</h2>
         <p className='mt-1 text-sm text-[#7b8797] dark:text-[#a3afbf]'>
            {description}
         </p>
      </div>
      {children}
   </section>
);
const fieldClass = 'grid min-w-0 grid-cols-1 gap-1';
const FormsDemo = () => {
   const [loading, setLoading] = useState(false);
   const [clearable, setClearable] = useState(false);
   const [disabled, setDisabled] = useState(false);
   const [inputSize, setInputSize] =
      useState<(typeof inputSizes)[number]['value']>('md');
   const [color, setColor] = useState('#3a79f3');
   const [date, setDate] = useState('');
   const [enabled, setEnabled] = useState(true);
   const [files, setFiles] = useState<File[]>([]);
   const [maskedId, setMaskedId] = useState('');
   const [notes, setNotes] = useState('');
   const [number, setNumber] = useState('125000');
   const [otp, setOtp] = useState('');
   const [password, setPassword] = useState('Parol123!');
   const [phone, setPhone] = useState('');
   const [selected, setSelected] = useState<SelectValue>(options[0]);
   const [text, setText] = useState('Demo matn');
   const [time, setTime] = useState('09:30:00');
   const [checked, setChecked] = useState(false);
   const [selectedMany, setSelectedMany] = useState<SelectValue>([
      options[1],
      options[2],
   ]);
   const [article, setArticle] = useState(
      '<p>Matnni tahrirlang va formatlash asboblarini sinab ko‘ring.</p>',
   );
   const [submitted, setSubmitted] = useState(false);
   const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      setSubmitted(true);
   };
   const selectedLabel = (value: SelectValue) => {
      if (Array.isArray(value)) {
         return value
            .map(option => option?.label)
            .filter(Boolean)
            .join(', ');
      }
      return value?.label || '';
   };
   const inputProps = {
      clearable,
      disabled,
      loading,
      size: inputSize,
   };
   return (
      <div className='overflow-auto h-full p-5'>
         <PageTitle title='Form komponentlari' />
         <main className='mx-auto flex max-w-7xl flex-col gap-5'>
            <header className='flex flex-wrap items-start justify-between gap-4'>
               <div>
                  <h1 className='text-3xl font-bold tracking-tight'>
                     Form komponentlari
                  </h1>
                  <p className='mt-2 max-w-3xl text-sm text-[#7b8797] dark:text-[#a3afbf]'>
                     Ilovadagi form elementlarini sinab ko‘ring: qiymatlarni
                     kiriting, tanlovlarni o‘zgartiring va pastdagi tugma orqali
                     natijani ko‘ring.
                  </p>
               </div>
               <div className='flex items-center gap-2'>
                  <Language />
                  <Theme />
               </div>
            </header>

            <DemoCard
               title='Umumiy holatlarni boshqarish'
               description='Loading, clearable va disabled holatlarini yoqib/o‘chiring.'
            >
               <div className='flex flex-wrap items-center gap-8'>
                  <div className='flex items-center gap-3'>
                     <Label htmlFor='demo-loading' size={inputSize}>
                        Loading
                     </Label>
                     <SwitchInput
                        id='demo-loading'
                        onChange={setLoading}
                        value={loading}
                     />
                  </div>
                  <div className='flex items-center gap-3'>
                     <Label htmlFor='demo-clearable' size={inputSize}>
                        Clearable
                     </Label>
                     <SwitchInput
                        id='demo-clearable'
                        onChange={setClearable}
                        value={clearable}
                     />
                  </div>
                  <div className='flex items-center gap-3'>
                     <Label htmlFor='demo-disabled' size={inputSize}>
                        Disabled
                     </Label>
                     <SwitchInput
                        id='demo-disabled'
                        onChange={setDisabled}
                        value={disabled}
                     />
                  </div>
                  <div className='flex flex-wrap items-center gap-3'>
                     <span className='text-sm font-medium'>Input size</span>
                     <div
                        aria-label='Input o‘lchamini tanlang'
                        className='flex rounded-xl border border-[#E2E7EE] p-1 dark:border-[#232D3B]'
                        role='group'
                     >
                        {inputSizes.map(option => (
                           <button
                              aria-pressed={inputSize === option.value}
                              className={`rounded-lg px-3 py-1.5 text-sm outline-none! ${
                                 inputSize === option.value
                                    ? 'bg-[#3a79f3] text-white'
                                    : 'text-[#7b8797] hover:bg-[#F3F5F8] dark:hover:bg-[#0A0E14]'
                              }`}
                              key={option.value}
                              onClick={() => setInputSize(option.value)}
                              type='button'
                           >
                              {option.label}
                           </button>
                        ))}
                     </div>
                  </div>
               </div>
            </DemoCard>

            <form className='flex flex-col gap-5' onSubmit={handleSubmit}>
               <DemoCard
                  title='Matn va raqam'
                  description='Yozish, tozalash, formatlash va chegaralarni sinang.'
               >
                  <div className='grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3'>
                     <div className={fieldClass}>
                        <Label htmlFor='demo-text' size={inputSize}>
                           TextInput
                        </Label>
                        <TextInput
                           {...inputProps}
                           id='demo-text'
                           onChange={setText}
                           placeholder='Matn kiriting'
                           value={text}
                        />
                     </div>
                     <div className={fieldClass}>
                        <Label htmlFor='demo-password' size={inputSize}>
                           PasswordInput
                        </Label>
                        <PasswordInput
                           {...inputProps}
                           id='demo-password'
                           onChange={setPassword}
                           placeholder='Parol kiriting'
                           value={password}
                        />
                     </div>
                     <div className={fieldClass}>
                        <Label htmlFor='demo-number' size={inputSize}>
                           NumberInput (0–1 000 000)
                        </Label>
                        <NumberInput
                           {...inputProps}
                           id='demo-number'
                           max={'1000000'}
                           min={'0'}
                           onChange={setNumber}
                           value={number}
                        />
                     </div>
                     <div className={fieldClass}>
                        <Label htmlFor='demo-mask' size={inputSize}>
                           MaskInput (PINFL)
                        </Label>
                        <MaskInput
                           {...inputProps}
                           id='demo-mask'
                           onChange={setMaskedId}
                           placeholder='14 ta raqam'
                           type='pinfl'
                           value={maskedId}
                        />
                     </div>
                     <div className={fieldClass}>
                        <Label htmlFor='demo-phone' size={inputSize}>
                           PhoneInput
                        </Label>
                        <PhoneInput
                           {...inputProps}
                           id='demo-phone'
                           onChange={setPhone}
                           placeholder='+998 ('
                           value={phone}
                        />
                     </div>
                     <div className='grid min-w-0 col-span-1 sm:col-span-2 lg:col-span-3 gap-1'>
                        <Label htmlFor='demo-notes' size={inputSize}>
                           Textarea
                        </Label>
                        <Textarea
                           {...inputProps}
                           id='demo-notes'
                           maxLength={300}
                           onChange={setNotes}
                           placeholder='Izoh yozing'
                           value={notes}
                        />
                     </div>
                  </div>
               </DemoCard>

               <DemoCard
                  title='Tanlash va sana/vaqt'
                  description='Dropdown, ko‘p tanlov, kalendar va vaqt tanlash elementlari.'
               >
                  <div className='grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3'>
                     <div className='grid min-w-0 col-span-1 sm:col-span-2 lg:col-span-3 gap-1'>
                        <Label size={inputSize}>Select (multiple)</Label>
                        <Select
                           {...inputProps}
                           multiple
                           onChange={setSelectedMany}
                           options={options}
                           placeholder='Bir nechta hudud tanlang'
                           value={selectedMany}
                        />
                     </div>
                     <div className={fieldClass}>
                        <Label size={inputSize}>Select</Label>
                        <Select
                           {...inputProps}
                           onChange={setSelected}
                           options={options}
                           placeholder='Hududni tanlang'
                           value={selected}
                        />
                     </div>
                     <div className={fieldClass}>
                        <Label htmlFor='demo-date' size={inputSize}>
                           DateInput
                        </Label>
                        <DateInput
                           {...inputProps}
                           id='demo-date'
                           onChange={setDate}
                           placeholder='Sanani tanlang'
                           value={date}
                        />
                     </div>
                     <div className={fieldClass}>
                        <Label htmlFor='demo-time' size={inputSize}>
                           TimeInput
                        </Label>
                        <TimeInput
                           {...inputProps}
                           id='demo-time'
                           onChange={setTime}
                           seconds={false}
                           value={time}
                        />
                     </div>
                     <div className={fieldClass}>
                        <Label htmlFor='demo-color' size={inputSize}>
                           ColorInput
                        </Label>
                        <ColorInput
                           {...inputProps}
                           id='demo-color'
                           onChange={setColor}
                           value={color}
                        />
                     </div>
                  </div>
               </DemoCard>
               <DemoCard
                  title='Maxsus elementlar'
                  description='Tasdiqlash kodi, kalit elementlarini sinang.'
               >
                  <div className='grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3'>
                     <div className={fieldClass}>
                        <Label size={inputSize}>OTPInput (5 raqam)</Label>
                        <OTPInput
                           {...inputProps}
                           length={5}
                           onChange={setOtp}
                           placeholder='•'
                           value={otp}
                        />
                     </div>
                     <div className={fieldClass}>
                        <Label size={inputSize}>SwitchInput</Label>
                        <div className='flex min-h-11 items-center gap-3'>
                           <SwitchInput
                              {...inputProps}
                              id='demo-switch'
                              onChange={setEnabled}
                              value={enabled}
                           />
                           <label htmlFor='demo-switch' className='text-sm'>
                              {enabled ? 'Yoqilgan' : 'O‘chirilgan'}
                           </label>
                        </div>
                     </div>
                     <div className={fieldClass}>
                        <Label size={inputSize}>CheckboxInput</Label>
                        <div className='flex min-h-11 items-center gap-3'>
                           <CheckboxInput
                              disabled={disabled}
                              id='demo-checkbox'
                              onChange={setChecked}
                              size={inputSize}
                              value={checked}
                           />
                           <label htmlFor='demo-checkbox' className='text-sm'>
                              {checked ? 'Yoqilgan' : 'O‘chirilgan'}
                           </label>
                        </div>
                     </div>
                  </div>
               </DemoCard>
               <DemoCard
                  title='File Uploader'
                  description='Fayl yuklash elementini sinang.'
               >
                  <div className='grid grid-cols-1 gap-5'>
                     <div className={fieldClass}>
                        <FileUploader
                           {...inputProps}
                           maxFiles={3}
                           onChange={setFiles}
                           value={files}
                        />
                     </div>
                  </div>
               </DemoCard>

               <DemoCard
                  title='Rich text muharriri'
                  description='Editor panelidagi tugmalar yordamida matn ko‘rinishini o‘zgartiring.'
               >
                  <Editor
                     {...inputProps}
                     onChange={setArticle}
                     placeholder='Matn kiriting'
                     value={article}
                  />
               </DemoCard>

               <section className='flex flex-wrap items-center justify-between gap-4'>
                  <p className='text-sm text-[#7b8797] dark:text-[#a3afbf]'>
                     Jo‘natish API chaqirmaydi — kiritilgan qiymatlarni demo
                     natijasida ko‘rsatadi.
                  </p>
                  <button
                     className='rounded-xl bg-[#3a79f3] px-5 py-3 font-medium text-white transition hover:bg-[#2865d8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3a79f3]'
                     type='submit'
                  >
                     Natijani ko‘rsatish
                  </button>
               </section>
            </form>

            {submitted && (
               <DemoCard
                  title='Kiritilgan qiymatlar'
                  description='Demo formaning joriy holati.'
               >
                  <pre className='overflow-x-auto rounded-xl bg-[#f3f5f8] p-4 text-xs dark:bg-[#0a0e14]'>
                     {JSON.stringify(
                        {
                           article,
                           clearable,
                           color,
                           date,
                           disabled,
                           enabled,
                           files: files.map(file => file.name),
                           inputSize,
                           maskedId,
                           loading,
                           notes,
                           number,
                           otp,
                           password,
                           phone,
                           selected: selectedLabel(selected),
                           selectedMany: selectedLabel(selectedMany),
                           text,
                           time,
                        },
                        null,
                        2,
                     )}
                  </pre>
               </DemoCard>
            )}
         </main>
      </div>
   );
};
export default FormsDemo;
