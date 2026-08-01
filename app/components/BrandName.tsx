interface BrandNameProps {
  className?: string;
}

// The wordmark, split to match the 60-30-10 theme: "True" in the
// structural dark tone, "Lead" in the accent crimson — wherever the brand
// name is written as text, it should use this component rather than a
// plain string, so the two-tone styling stays consistent everywhere.
export default function BrandName({ className = "" }: BrandNameProps) {
  return (
    <span className={className}>
      <span className="text-foreground">True</span>
      <span className="text-primary">Lead</span>
    </span>
  );
}
