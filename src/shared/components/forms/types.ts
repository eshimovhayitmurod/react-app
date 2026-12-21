import type { EditorEvents } from '@tiptap/core';
import type {
   AutoFill,
   FocusEventHandler,
   ReactNode,
   Ref,
   SyntheticEvent,
} from 'react';
import { maskTypesList } from './lib/config';
export type FormAutoComplete = AutoFill;
export type FormControlSize = 'lg' | 'md' | 'sm';
export interface ErrorMessageProps {
   error?: string;
   id?: string;
   size?: FormControlSize;
}
export interface LabelProps {
   children?: ReactNode;
   htmlFor?: string;
   isRequired?: boolean;
   size?: FormControlSize;
}
type FormChangeEvent<TElement extends HTMLElement = HTMLInputElement> =
   | Event
   | SyntheticEvent<TElement>;
export type FormChangeHandler<
   TValue,
   TElement extends HTMLElement = HTMLInputElement,
> = (value: TValue, event?: FormChangeEvent<TElement>) => void;
export type InputChangeHandler<
   TElement extends HTMLElement = HTMLInputElement,
> = FormChangeHandler<string, TElement>;
interface BaseInputProps<TElement extends HTMLElement = HTMLInputElement> {
   'aria-label'?: string;
   'data-cy'?: string;
   disabled?: boolean;
   error?: string;
   id?: string;
   name?: string;
   ref?: Ref<TElement>;
   size?: FormControlSize;
}
export interface FormInputProps<
   TElement extends HTMLElement = HTMLInputElement,
> extends BaseInputProps<TElement> {
   autoComplete?: FormAutoComplete;
   background?: string;
   clearable?: boolean;
   loading?: boolean;
   onBlur?: FocusEventHandler<TElement>;
   onChange?: InputChangeHandler<TElement>;
   onFocus?: FocusEventHandler<TElement>;
   placeholder?: string;
   value?: string;
}
export interface CommonInputProps extends FormInputProps<HTMLInputElement> {}
export interface TextInputProps extends FormInputProps<HTMLInputElement> {
   maxLength?: number;
}
export interface TimeInputProps extends FormInputProps<HTMLInputElement> {
   seconds?: boolean;
}
export interface NumberInputProps extends FormInputProps<HTMLInputElement> {
   max?: string | number;
   min?: string | number;
   normalizeOnBlur?: boolean;
   scale?: number;
}
export interface DateInputProps extends FormInputProps<HTMLInputElement> {
   maxDate?: string;
   minDate?: string;
}
export interface MaskInputProps extends FormInputProps<HTMLInputElement> {
   type?: (typeof maskTypesList)[number];
}
export interface TextareaProps extends FormInputProps<HTMLTextAreaElement> {
   maxLength?: number;
}
export interface EditorProps extends BaseInputProps<HTMLInputElement> {
   onBlur?: (props: EditorEvents['blur']) => void;
   onChange?: (value: string) => void;
   onFocus?: (props: EditorEvents['focus']) => void;
   placeholder?: string;
   value?: string;
}
type FileInputBaseProps = BaseInputProps<HTMLInputElement> & {
   accept?: Record<string, string[]>;
   maxFiles?: number;
   maxSize?: number;
   minSize?: number;
   preview?: 'list' | 'image';
};
export interface FileInputProps extends FileInputBaseProps {
   multiple?: boolean;
   onChange?(value: File[] | File | null): void;
   value?: File[] | File | null;
}
export interface CheckboxInputProps extends BaseInputProps<HTMLInputElement> {
   onChange?: FormChangeHandler<boolean, HTMLInputElement>;
   rounded?: boolean;
   value: boolean;
}
export interface SwitchInputProps extends BaseInputProps<HTMLInputElement> {
   onChange?: FormChangeHandler<boolean, HTMLInputElement>;
   value?: boolean;
}
export interface OTPInputProps<
   TElement extends HTMLElement = HTMLInputElement,
> extends BaseInputProps<HTMLInputElement> {
   autoFocus?: boolean;
   background?: string;
   length?: number;
   onChange?: InputChangeHandler<TElement>;
   onComplete?: InputChangeHandler<TElement>;
   onFocus?: FocusEventHandler<TElement>;
   placeholder?: string;
   type?: 'number' | 'text';
   value?: string;
}
