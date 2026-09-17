export interface LabelProps {
  htmlFor: string;
  children: string;
}

export const Label = ({ htmlFor, children }: LabelProps) => {
  return (
    <label htmlFor={htmlFor} className="mb-2 text-sm font-semibold text-app-text">
      {children}:
    </label>
  );
};
