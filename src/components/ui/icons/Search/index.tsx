import { SearchProps } from "@/interfaces/components/ui/icons/search";

export function Back(props: SearchProps) {
  return (
    <svg { ...props } viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M15 7L10 12L15 17" stroke="currentColor" />
    </svg>
  );
}
