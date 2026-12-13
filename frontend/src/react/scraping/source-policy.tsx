/* 馆藏来源的偏好顺序、启用状态和任务并发数。 */
import { useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import { Button } from '@/components/base/buttons/button';
import { Checkbox } from '@/components/base/checkbox/checkbox';
import { Input } from '@/components/base/input/input';
import { Select, SelectItem } from '../components/select';
import { apiSend, errorMessage } from '../../api';
import { t } from '../../i18n';
import { serverLabel } from '../../core/server-text';
import { Note } from '../components/note';
import { OrderedPreferenceList } from '../components/ordered-preference-list';
import { queryClient } from '../query';
import { Disclosure, Footer, Help, Section, Stack } from '../settings/section';
import { busyProps } from '../settings/use-action';
import { SCRAPING_KEY, SCRAPING_SETTINGS_URL, type CollectionSourcePolicy, type ScrapingData } from './scraping';

export function SourcePolicy({ initial, toast }: {
  initial: NonNullable<ScrapingData['collection_policy']>; toast(message: string): void;
}) {
  const [policy, setPolicy] = useState<CollectionSourcePolicy>({
    preferred_sources: initial.preferred_sources, disabled_sources: initial.disabled_sources,
    concurrency: initial.concurrency ?? null,
  });
  const [concurrency, setConcurrency] = useState(String(initial.concurrency ?? initial.default_concurrency));
  const configured = policy.concurrency === null ? null : Number(concurrency);
  const invalid = configured !== null && (!/^[1-9]\d*$/.test(concurrency) || !Number.isSafeInteger(configured));
  const label = (row: { label: string; label_code?: string | null }) => serverLabel(row.label_code || '', row.label);
  const save = useMutation({
    mutationFn: () => apiSend<{ collection_policy: CollectionSourcePolicy }>(SCRAPING_SETTINGS_URL,
      { collection_policy: { ...policy, concurrency: configured } }),
    onSuccess: (result) => {
      setPolicy(result.collection_policy);
      setConcurrency(String(result.collection_policy.concurrency ?? initial.default_concurrency));
      queryClient.setQueryData<ScrapingData>(SCRAPING_KEY, (current) => current && {
        ...current, collection_policy: { ...initial, ...result.collection_policy },
      });
      toast(t('manage:collectionPolicy.saved'));
    },
  });
  return <Section id="collection-policy" title={t('manage:collectionPolicy.title')}>
    <Help>{t('manage:collectionPolicy.help')}</Help>
    <Stack>
      <div className="flex flex-wrap items-end gap-3">
        <Select aria-label={t('manage:collectionPolicy.concurrency')} selectedKey={policy.concurrency === null ? 'auto' : 'custom'}
          isDisabled={save.isPending} onSelectionChange={(key) => setPolicy((current) => ({
            ...current, concurrency: key === 'auto' ? null : initial.default_concurrency,
          }))}>
          <SelectItem id="auto">{t('manage:collectionPolicy.auto', { count: initial.default_concurrency })}</SelectItem>
          <SelectItem id="custom">{t('manage:collectionPolicy.custom')}</SelectItem>
        </Select>
        {policy.concurrency !== null ? <Input label={t('manage:collectionPolicy.assets')} type="number" inputMode="numeric" className="w-40"
          autoComplete="off" value={concurrency} onChange={setConcurrency} isDisabled={save.isPending}
          isInvalid={invalid} hint={invalid ? t('manage:collectionPolicy.invalid') : undefined} /> : null}
      </div>
      <Help>{t('manage:collectionPolicy.timing')}</Help>
      <div className="flex flex-wrap gap-2">
        <Button variant="secondary" size="small" disabled={save.isPending} onClick={() => setPolicy((current) => ({
          ...current, preferred_sources: ['javbus', 'javdb'],
          disabled_sources: current.disabled_sources.filter((source) => !['javbus', 'javdb'].includes(source)),
        }))}>{t('manage:collectionPolicy.preferPair')}</Button>
        <Button variant="secondary" size="small" disabled={save.isPending}
          onClick={() => setPolicy((current) => ({ ...current, preferred_sources: [], disabled_sources: [] }))}>
          {t('manage:collectionPolicy.reset')}
        </Button>
      </div>
      <fieldset disabled={save.isPending} aria-label={t('manage:collectionPolicy.order')}>
        <OrderedPreferenceList allowEmpty
          items={initial.sources.filter(row => !policy.disabled_sources.includes(row.source))
            .map(row => ({ key: row.source, label: label(row) }))}
          order={policy.preferred_sources}
          chooseLabel={t('manage:collectionPolicy.add')} allShown={t('manage:collectionPolicy.allPreferred')}
          empty={<Help>{t('manage:collectionPolicy.builtin')}</Help>}
          onChange={preferred_sources => { if (!save.isPending) setPolicy(current => ({ ...current, preferred_sources })); }} />
      </fieldset>
      <Disclosure summary={t('manage:collectionPolicy.enabled')}>
        <ul className="flex flex-col gap-3">
          {initial.sources.map((row) => <li key={row.source}>
            <Checkbox isSelected={!policy.disabled_sources.includes(row.source)} isDisabled={save.isPending}
              onChange={(enabled) => setPolicy((current) => ({ ...current,
                preferred_sources: enabled ? current.preferred_sources : current.preferred_sources.filter(source => source !== row.source),
                disabled_sources: enabled ? current.disabled_sources.filter((source) => source !== row.source)
                  : [...current.disabled_sources, row.source] }))}>{label(row)}</Checkbox>
          </li>)}
        </ul>
      </Disclosure>
      <Help>{t('manage:collectionPolicy.scope')}</Help>
      {save.error ? <Note tone="error">{errorMessage(save.error)}</Note> : null}
    </Stack>
    <Footer><Button {...busyProps(save.isPending)} disabled={invalid || save.isPending}
      onClick={() => save.mutate()}>{t('manage:collectionPolicy.save')}</Button></Footer>
  </Section>;
}
