import { Button } from '@/components/ui/button';

/** A bar of options of which one is always picked. */
export function Segments<Option extends string>({
  names,
  options,
  picked,
  onPick,
}: {
  names: Record<Option, string>;
  options: readonly Option[];
  picked: Option;
  onPick: (option: Option) => void;
}) {
  return (
    <div className="flex rounded-2xl bg-secondary">
      {options.map(option => (
        <Button
          key={option}
          variant="segment"
          className="grow px-0"
          aria-pressed={option === picked}
          onClick={() => {
            onPick(option);
          }}
        >
          {names[option]}
        </Button>
      ))}
    </div>
  );
}
