import { useState, type FormEvent } from 'react';
import { useApiTokens, useCreateApiToken, useRevokeApiToken } from '../../api/hooks';
import { Icon } from '../../components/Icon';
import { Button, ErrorNote, Field, IconButton, SectionLabel, Sheet, Spinner, useToast } from '../../components/ui';
import { formatDate, relativeDays } from '../../lib/format';

/**
 * Settings → Applyright: connect the Applyright plugin (Claude) so every application it submits
 * is logged here with the exact tailored resume, the answers and the JD. The token it gets can
 * only log applications; it can't read or change anything else.
 */
export function ApplyrightSection() {
  const tokens = useApiTokens();
  const revoke = useRevokeApiToken();
  const toast = useToast();
  const [connecting, setConnecting] = useState(false);
  const active = (tokens.data ?? []).filter((t) => !t.revokedAt && t.kind === 'applyright');

  return (
    <>
      <SectionLabel className="pt-[22px]" action="Log applications from Claude">
        Applyright
      </SectionLabel>
      <div className="flex flex-col gap-2.5 px-4">
        {tokens.isPending ? (
          <Spinner />
        ) : (
          <div className="group">
            {active.length === 0 && <div className="gi text-sm text-ink-3">Not connected. Applyright tailors your resume per job in Claude; connect it to log each submission here.</div>}
            {active.map((t) => (
              <div key={t.id} className="gi pr-1">
                <Icon name="key" className="text-ink-2" />
                <div className="min-w-0 flex-1">
                  <div className="truncate text-sm leading-5 font-semibold">{t.name}</div>
                  <div className="ev-time leading-4">
                    {t.lastUsedAt ? `used ${relativeDays(t.lastUsedAt)}` : 'not used yet'} · created {formatDate(t.createdAt)}
                  </div>
                </div>
                <Button
                  variant="quiet"
                  className="px-3 text-sm"
                  disabled={revoke.isPending}
                  onClick={() =>
                    window.confirm(`Disconnect "${t.name}"? Applyright stops logging applications here until you connect it again.`) &&
                    revoke.mutate(t.id, {
                      onSuccess: () => toast({ message: `${t.name} disconnected`, tone: 'info' }),
                      onError: (err) => toast({ message: err.message, tone: 'error' }),
                    })
                  }
                >
                  Revoke
                </Button>
              </div>
            ))}
          </div>
        )}
        <ErrorNote error={tokens.error} />
        <Button className="w-full" onClick={() => setConnecting(true)}>
          <Icon name="link" />
          Connect Applyright
        </Button>
      </div>
      <ConnectSheet open={connecting} onClose={() => setConnecting(false)} />
    </>
  );
}

function ConnectSheet({ open, onClose }: { open: boolean; onClose: () => void }) {
  const create = useCreateApiToken();
  const toast = useToast();
  const [label, setLabel] = useState('Applyright');
  const [code, setCode] = useState<string | null>(null);
  const url = window.location.origin;

  const close = () => {
    setCode(null); // never shown again
    create.reset();
    onClose();
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    create.mutate({ name: label.trim(), kind: 'applyright' }, { onSuccess: ({ token }) => setCode(token.token) });
  };

  const copy = (value: string, what: string) => navigator.clipboard.writeText(value).then(() => toast({ message: `${what} copied`, tone: 'info' }));

  return (
    <Sheet open={open} onClose={close} title="Connect Applyright">
      {code ? (
        <div className="flex flex-col gap-3 px-4 pb-4">
          <Field label="ApplyTrail URL">
            <div className="ig pr-0">
              <input className="num" readOnly value={url} onFocus={(e) => e.currentTarget.select()} aria-label="ApplyTrail URL" />
              <IconButton icon="copy" label="Copy URL" onClick={() => copy(url, 'URL')} />
            </div>
          </Field>
          <Field label="Token" hint="Shown once. Put both in Applyright's applytrail.json in your working folder (never in a public repo), then close this.">
            <div className="ig pr-0">
              <input className="num" readOnly value={code} onFocus={(e) => e.currentTarget.select()} aria-label="Applyright token" />
              <IconButton icon="copy" label="Copy token" onClick={() => copy(code, 'Token')} />
            </div>
          </Field>
          <Button variant="primary" size="block" onClick={close}>
            Done
          </Button>
        </div>
      ) : (
        <form onSubmit={submit} className="flex flex-col gap-3 px-4 pb-4">
          <Field label="Label" hint="The token can only log applications. You can revoke it any time.">
            <input className="inp" value={label} onChange={(e) => setLabel(e.target.value)} maxLength={60} required />
          </Field>
          <ErrorNote error={create.error} />
          <Button type="submit" variant="primary" size="block" disabled={!label.trim() || create.isPending} busy={create.isPending}>
            Create token
          </Button>
        </form>
      )}
    </Sheet>
  );
}
