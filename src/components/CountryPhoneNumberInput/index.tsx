import "./style.css";
import { CountryPhoneNumberInputProps } from "@/interfaces/components/CountryPhoneNumberInput";
import { PhoneInput } from "react-international-phone";

export function CountryPhoneNumberInput(props: CountryPhoneNumberInputProps) {
  return (
    <PhoneInput
      defaultCountry="br"
      placeholder={props.placeholder}
      value={props.value}
      onChange={(phoneNumber, meta) => props.onChange(phoneNumber, meta.inputValue.length - 4 === meta.country.format?.length || meta.country.format === undefined)}
    />
  );
}
