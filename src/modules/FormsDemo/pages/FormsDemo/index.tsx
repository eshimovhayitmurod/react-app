import { PageTitle } from '@shared/components';
import {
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
               <div className='flex flex-wrap gap-8'>
                  <div className='flex items-center gap-3'>
                     <Label htmlFor='demo-loading'>Loading</Label>
                     <SwitchInput
                        id='demo-loading'
                        onChange={setLoading}
                        value={loading}
                     />
                  </div>
                  <div className='flex items-center gap-3'>
                     <Label htmlFor='demo-clearable'>Clearable</Label>
                     <SwitchInput
                        id='demo-clearable'
                        onChange={setClearable}
                        value={clearable}
                     />
                  </div>
                  <div className='flex items-center gap-3'>
                     <Label htmlFor='demo-disabled'>Disabled</Label>
                     <SwitchInput
                        id='demo-disabled'
                        onChange={setDisabled}
                        value={disabled}
                     />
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
                        <Label htmlFor='demo-text'>TextInput</Label>
                        <TextInput
                           clearable={clearable}
                           disabled={disabled}
                           id='demo-text'
                           loading={loading}
                           onChange={setText}
                           placeholder='Matn kiriting'
                           value={text}
                        />
                     </div>
                     <div className={fieldClass}>
                        <Label htmlFor='demo-password'>PasswordInput</Label>
                        <PasswordInput
                           clearable={clearable}
                           disabled={disabled}
                           id='demo-password'
                           loading={loading}
                           onChange={setPassword}
                           placeholder='Parol kiriting'
                           value={password}
                        />
                     </div>
                     <div className={fieldClass}>
                        <Label htmlFor='demo-number'>
                           NumberInput (0–1 000 000)
                        </Label>
                        <NumberInput
                           clearable={clearable}
                           disabled={disabled}
                           id='demo-number'
                           loading={loading}
                           max={1000000}
                           min={0}
                           onChange={setNumber}
                           value={number}
                        />
                     </div>
                     <div className={fieldClass}>
                        <Label htmlFor='demo-mask'>MaskInput (PINFL)</Label>
                        <MaskInput
                           clearable={clearable}
                           disabled={disabled}
                           id='demo-mask'
                           loading={loading}
                           onChange={setMaskedId}
                           placeholder='14 ta raqam'
                           type='pinfl'
                           value={maskedId}
                        />
                     </div>
                     <div className={fieldClass}>
                        <Label htmlFor='demo-phone'>PhoneInput</Label>
                        <PhoneInput
                           clearable={clearable}
                           disabled={disabled}
                           id='demo-phone'
                           loading={loading}
                           onChange={setPhone}
                           placeholder='+998 ('
                           value={phone}
                        />
                     </div>
                     <div className='grid min-w-0 col-span-1 sm:col-span-2 lg:col-span-3 gap-1'>
                        <Label htmlFor='demo-notes'>Textarea</Label>
                        <Textarea
                           disabled={disabled}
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
                        <Label>Select (multiple)</Label>
                        <Select
                           clearable={clearable}
                           disabled={disabled}
                           loading={loading}
                           multiple
                           onChange={setSelectedMany}
                           options={options}
                           placeholder='Bir nechta hudud tanlang'
                           value={selectedMany}
                        />
                     </div>
                     <div className={fieldClass}>
                        <Label>Select</Label>
                        <Select
                           clearable={clearable}
                           disabled={disabled}
                           loading={loading}
                           onChange={setSelected}
                           options={options}
                           placeholder='Hududni tanlang'
                           value={selected}
                        />
                     </div>
                     <div className={fieldClass}>
                        <Label htmlFor='demo-date'>DateInput</Label>
                        <DateInput
                           clearable={clearable}
                           disabled={disabled}
                           id='demo-date'
                           loading={loading}
                           onChange={setDate}
                           placeholder='Sanani tanlang'
                           value={date}
                        />
                     </div>
                     <div className={fieldClass}>
                        <Label htmlFor='demo-time'>TimeInput</Label>
                        <TimeInput
                           clearable={clearable}
                           disabled={disabled}
                           id='demo-time'
                           loading={loading}
                           onChange={setTime}
                           seconds={false}
                           value={time}
                        />
                     </div>
                     <div className={fieldClass}>
                        <Label htmlFor='demo-color'>ColorInput</Label>
                        <ColorInput
                           clearable={clearable}
                           disabled={disabled}
                           id='demo-color'
                           loading={loading}
                           onChange={setColor}
                           value={color}
                        />
                     </div>
                  </div>
               </DemoCard>

               <DemoCard
                  title='Maxsus elementlar'
                  description='Tasdiqlash kodi, kalit va fayl yuklash elementlarini sinang.'
               >
                  <div className='grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3'>
                     <div className={fieldClass}>
                        <Label>OTPInput (5 raqam)</Label>
                        <OTPInput
                           disabled={disabled}
                           length={5}
                           onChange={setOtp}
                           placeholder='•'
                           value={otp}
                        />
                     </div>
                     <div className={fieldClass}>
                        <Label htmlFor='demo-switch'>SwitchInput</Label>
                        <div className='flex min-h-11 items-center gap-3'>
                           <SwitchInput
                              id='demo-switch'
                              disabled={disabled}
                              onChange={setEnabled}
                              value={enabled}
                           />
                           <span className='text-sm'>
                              {enabled ? 'Yoqilgan' : 'O‘chirilgan'}
                           </span>
                        </div>
                     </div>
                  </div>
               </DemoCard>
               <DemoCard
                  title='File Uploader'
                  description='Tasdiqlash kodi, kalit va fayl yuklash elementlarini sinang.'
               >
                  <div className='grid grid-cols-1 gap-5'>
                     <div className={fieldClass}>
                        <div className='flex items-center justify-between gap-2'>
                           <Label>FileUploader (3 tagacha)</Label>
                        </div>
                        <FileUploader
                           disabled={disabled}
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
                     disabled={disabled}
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
