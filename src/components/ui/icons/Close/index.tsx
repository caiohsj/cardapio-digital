import { CloseProps } from "@/interfaces/components/ui/icons/close";

export function Close(props: CloseProps) {
  return (
    <svg { ...props } viewBox="0 0 32 32" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
      <rect width="2.26" height="20.36" x="8" y="9.6" rx="1.13" transform="rotate(-45 8 9.6)"></rect>
      <rect width="2.26" height="20.36" x="22.4" y="8" rx="1.13" transform="rotate(45 22.4 8)"></rect>
    </svg>
  );
}
