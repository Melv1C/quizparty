import { Button } from '@/components/ui/button';

/** What takes the place of the stage on a device that cannot follow it: why it is gone, and the way back. */
export function NoStage({
  canDraw,
  isPaused,
  onTurnOn,
}: {
  canDraw: boolean;
  isPaused: boolean;
  onTurnOn: () => void;
}) {
  return (
    <header className="border-b-2 bg-secondary text-secondary-foreground">
      <div className="mx-auto flex min-h-16 max-w-md items-center gap-3 px-4 py-2">
        <output className="flex-1 text-sm font-semibold">
          {canDraw
            ? 'La 3D est trop lente sur ton appareil.'
            : 'Ton appareil ne peut pas afficher la 3D.'}
        </output>
        {canDraw && (
          <Button variant="outline" onClick={onTurnOn}>
            Remettre la 3D
          </Button>
        )}
      </div>
      {isPaused && (
        <output className="flex h-16 items-center justify-center bg-primary text-2xl font-display text-primary-foreground">
          Pause
        </output>
      )}
    </header>
  );
}
