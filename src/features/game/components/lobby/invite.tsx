import { useRouter } from '@tanstack/react-router';
import { Share2 } from 'lucide-react';
import { useState, type ComponentProps } from 'react';

import { Button } from '@/components/ui/button';
import { SITE_NAME } from '@/lib/site';

const isCancelled = (error: unknown) => error instanceof Error && error.name === 'AbortError';

/** A button that gives the link of the game to a friend elsewhere: in the share menu of the device when `canShare`, copied otherwise. */
export function Invite({
  code,
  action,
  canShare,
  size,
  variant = 'outline',
}: {
  code: string;
  action: string;
  canShare: boolean;
  size: ComponentProps<typeof Button>['size'];
  variant?: ComponentProps<typeof Button>['variant'];
}) {
  const { href } = useRouter().buildLocation({ to: '/jouer/$code', params: { code } });
  const [copy, setCopy] = useState<'done' | 'failed'>();
  const url = `${location.origin}${href}`;

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(url);

      setCopy('done');
    } catch {
      setCopy('failed');
    }
  };

  const invite = async () => {
    if (!canShare || !('share' in navigator)) {
      await copyLink();

      return;
    }

    try {
      await navigator.share({ title: SITE_NAME, url });
    } catch (error) {
      if (!isCancelled(error)) {
        await copyLink();
      }
    }
  };

  return (
    <div className="flex flex-col items-center gap-3">
      <Button
        size={size}
        variant={variant}
        onClick={() => {
          void invite();
        }}
      >
        <Share2 aria-hidden />
        {action}
      </Button>
      <output className="empty:hidden">
        {copy === 'done' && 'Lien copié ! Envoie-le à tes amis.'}
        {copy === 'failed' && (
          <>
            Copie ce lien et envoie-le à tes amis :{' '}
            <strong className="block break-all select-all">{url}</strong>
          </>
        )}
      </output>
    </div>
  );
}
