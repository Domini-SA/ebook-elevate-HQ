import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react';

import { access, DEMO_EMAIL, mockupAlt, PRODUCT_SLUG, type LibraryFile } from '@/shared/content';
import {
  AlertIcon,
  Button,
  ButtonLink,
  CheckIcon,
  cn,
  container,
  DailyPass,
  DownloadIcon,
  EbookCover,
  Eyebrow,
  Field,
  Lines,
  RetryIcon,
} from '@/shared/design-system';
import { cascade, cascadeItem, duration } from '@/shared/motion/tokens';
import { navigate, useLocation } from '@/shared/router';

import { clearSession, readSession, writeSession, type Session } from './session';

type View = 'signIn' | 'sent' | 'expired' | 'empty' | 'library';

/**
 * /access (04: entrar por e-mail, biblioteca ebook + planner, link expirado, biblioteca vazia). Link de 30 min,
 * sem senha. Demonstração por URL: ?token=demo · ?token=expired · ?library=empty · ?download=fail.
 */
export function AccessPage() {
  const { search } = useLocation();
  const [, setSignedOut] = useState(0);
  const [sentTo, setSentTo] = useState<string | null>(null);
  const token = search.get('token');

  // Link mágico válido: abre a sessão e tira o token da URL.
  useEffect(() => {
    if (token !== 'demo') return;
    writeSession(sentTo ?? readSession()?.email ?? DEMO_EMAIL, [PRODUCT_SLUG]);
    navigate('/access', { replace: true });
  }, [token, sentTo]);

  const current = readSession();
  let view: View = 'signIn';
  if (token === 'expired') view = 'expired';
  else if (search.get('library') === 'empty') view = 'empty';
  else if (current) view = 'library';
  else if (sentTo) view = 'sent';

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={view}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0, transition: { duration: duration.fast } }}
      >
        {view === 'signIn' && <SignIn onSent={setSentTo} />}
        {view === 'sent' && sentTo && (
          <Frame eyebrow={access.sent.eyebrow} title={access.sent.title}>
            <p role="status" className="mt-5 text-body-l">
              {access.sent.body(sentTo)}
            </p>
            <div className="mt-8 flex flex-col items-start gap-4 sm:flex-row">
              <ButtonLink href="/access?token=demo">{access.sent.demo}</ButtonLink>
              <Button variant="ghost" onClick={() => setSentTo(null)}>
                {access.sent.other}
              </Button>
            </div>
          </Frame>
        )}
        {view === 'expired' && (
          <Frame eyebrow={access.expired.eyebrow} title={access.expired.title}>
            <p role="status" className="mt-5 text-body-l">
              {access.expired.body}
            </p>
            <ButtonLink href="/access" className="mt-8">
              {access.expired.cta}
            </ButtonLink>
          </Frame>
        )}
        {view === 'empty' && (
          <Frame eyebrow={access.empty.eyebrow} title={access.empty.title}>
            <p role="status" className="mt-5 text-body-l">
              {access.empty.body}
            </p>
            <ButtonLink href="/access" className="mt-8">
              {access.empty.cta}
            </ButtonLink>
          </Frame>
        )}
        {view === 'library' && current && (
          <Library
            session={current}
            fail={search.get('download') === 'fail'}
            onSignOut={() => {
              clearSession();
              setSentTo(null);
              setSignedOut((n) => n + 1);
            }}
          />
        )}
      </motion.div>
    </AnimatePresence>
  );
}

/** Tela de acesso no âmbar, com a placa do formulário em branco. */
function Frame({ eyebrow, title, children }: { eyebrow: string; title: readonly string[]; children: ReactNode }) {
  return (
    <main id="content" className="min-h-[calc(100svh-4.5rem)] bg-bg">
      <motion.div
        className={cn(container, 'max-w-[56rem] py-12 md:py-20')}
        variants={cascade}
        initial="hidden"
        animate="shown"
      >
        <motion.div variants={cascadeItem}>
          <Eyebrow>{eyebrow}</Eyebrow>
        </motion.div>
        <motion.h1 variants={cascadeItem} className="mt-4 display text-h2">
          <Lines lines={title} />
        </motion.h1>
        <motion.div variants={cascadeItem}>{children}</motion.div>
      </motion.div>
    </main>
  );
}

function SignIn({ onSent }: { onSent: (email: string) => void }) {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [sending, setSending] = useState(false);
  const input = useRef<HTMLInputElement>(null);

  function submit(e: FormEvent) {
    e.preventDefault();
    if (sending) return;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
      setError(access.signIn.error);
      input.current?.focus();
      return;
    }
    setSending(true);
    // Mesma resposta para e-mail com ou sem compra: não revela quem comprou.
    window.setTimeout(() => onSent(email.trim()), 900);
  }

  return (
    <Frame eyebrow={access.signIn.eyebrow} title={access.signIn.title}>
      <p className="mt-5 max-w-[34rem] text-body-l">{access.signIn.body}</p>
      <form
        noValidate
        onSubmit={submit}
        className="mt-8 max-w-[28rem] border-2 border-border bg-surface p-5 shadow-hard md:p-6"
      >
        <Field
          inputRef={input}
          label={access.signIn.label}
          type="email"
          autoComplete="email"
          inputMode="email"
          placeholder={access.signIn.placeholder}
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            setError('');
          }}
          readOnly={sending}
          hint={access.signIn.hint}
          error={error}
        />
        <Button type="submit" size="m" loading={sending} className="mt-6 w-full">
          {sending ? access.signIn.sending : access.signIn.submit}
        </Button>
      </form>
      <p className="mt-8 max-w-[28rem] text-body-s text-text-soft">{access.signIn.lost}</p>
    </Frame>
  );
}

function Library({ session, onSignOut, fail }: { session: Session; onSignOut: () => void; fail: boolean }) {
  const lib = access.library;
  return (
    <main id="content" className="min-h-[calc(100svh-4.5rem)] bg-bg">
      <motion.div
        variants={cascade}
        initial="hidden"
        animate="shown"
        className={cn(
          container,
          'grid gap-10 pt-10 pb-16 md:pt-14 md:pb-24 lg:grid-cols-[minmax(0,1fr)_minmax(0,20rem)] lg:gap-14',
        )}
      >
        <div>
          <motion.div variants={cascadeItem} className="flex flex-wrap items-center justify-between gap-x-6">
            <Eyebrow>{lib.eyebrow(session.email)}</Eyebrow>
            <button
              type="button"
              onClick={onSignOut}
              className="min-h-11 text-body-s font-semibold underline-offset-4 hover:underline"
            >
              {lib.signOut}
            </button>
          </motion.div>
          <motion.h1 variants={cascadeItem} className="mt-3 display text-h2">
            {lib.title}
          </motion.h1>
          <motion.p variants={cascadeItem} className="mt-3 text-body-s text-text-soft">
            {lib.versionLine(session.email)}
          </motion.p>
          <motion.ul variants={cascadeItem} className="mt-8 border-2 border-border bg-surface shadow-hard">
            {lib.files.map((f, i) => (
              <li key={f.id} className={cn(i > 0 && 'border-t border-border-soft')}>
                <FileRow file={f} fail={fail} />
              </li>
            ))}
          </motion.ul>
        </div>
        <motion.aside variants={cascadeItem} className="lg:pt-10">
          <div role="img" aria-label={mockupAlt} className="relative h-56">
            <DailyPass className="absolute top-0 right-[6%] w-[46%] rotate-[-5deg]" />
            <EbookCover className="absolute bottom-0 left-[6%] w-[48%] rotate-[4deg]" />
          </div>
          <h2 className="mt-6 label">{lib.startTitle}</h2>
          <p className="mt-2 text-body-m">{lib.start}</p>
        </motion.aside>
      </motion.div>
    </main>
  );
}

type Status = 'idle' | 'starting' | 'done' | 'failed';

/** Arquivo da biblioteca: tipo em mono, nome e tamanho, botão Ghost "Download". */
function FileRow({ file, fail }: { file: LibraryFile; fail: boolean }) {
  const [status, setStatus] = useState<Status>('idle');
  const run = () => {
    if (status === 'starting') return;
    setStatus('starting');
    window.setTimeout(() => setStatus(fail ? 'failed' : 'done'), 1000);
  };
  const lib = access.library;
  const label = { idle: lib.download, starting: lib.starting, done: lib.done, failed: lib.retry }[status];

  return (
    <div className="px-4 py-4 md:px-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
        <div className="min-w-0">
          <p className="font-mono text-label-s font-bold text-text-soft-surface uppercase">{file.kind}</p>
          <p className="mt-1 font-semibold break-words">{file.name}</p>
          <p className="font-mono text-label-s text-text-soft-surface">{file.size}</p>
        </div>
        <button
          type="button"
          onClick={run}
          aria-busy={status === 'starting' || undefined}
          aria-label={`${lib.downloadA11y(file.name)}${status !== 'idle' ? ` — ${label}` : ''}`}
          className={cn(
            'inline-flex min-h-11 shrink-0 items-center justify-center gap-2 border-2 px-4 text-body-s font-semibold shadow-hard transition-[translate,box-shadow] duration-(--motion-duration-fast) active:translate-x-1 active:translate-y-1 active:shadow-pressed',
            status === 'failed' ? 'border-error text-error' : 'border-border bg-bg text-ink',
          )}
        >
          {status === 'idle' && <DownloadIcon className="size-4" />}
          {status === 'done' && <CheckIcon className="size-4" />}
          {status === 'failed' && <RetryIcon className="size-4" />}
          {label}
        </button>
      </div>
      {status === 'failed' && (
        <p role="alert" className="mt-3 flex items-start gap-2 text-body-s text-error">
          <AlertIcon className="mt-0.5 size-4" />
          {lib.failNote}
        </p>
      )}
    </div>
  );
}
