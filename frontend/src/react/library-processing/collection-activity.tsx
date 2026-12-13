import { Chip } from '@/components/base/badges/chip';
import { useQuery } from '@tanstack/react-query';
import { Disclosure } from '../settings/section';
import { PathLine } from '../components/path-line';
import { useOverlayScrollbar } from '../components/overlay-scrollbar';
import { interfaceLanguage, t } from '../../i18n';
import { codedText } from '../../core/server-text';
import { fetchLibraryProcessing, LIBRARY_PROCESSING_KEY, pollInterval, processingActive,
  type CollectionEvent, type LibraryProcessingData } from './library-processing';

/** 一次采集的开始与结束合成一行，近期记录按最新事件排列。 */
export function collectionRows(events: CollectionEvent[]): CollectionEvent[] {
  const rows = new Map<string, CollectionEvent>();
  for (const [index, event] of events.entries()) {
    const key = event.attempt_id || `${event.at}-${index}`;
    rows.delete(key);
    rows.set(key, event);
  }
  return [...rows.values()].reverse();
}

export function CollectionActivity({ state, compact = false }: { state: LibraryProcessingData; compact?: boolean }) {
  const list = useOverlayScrollbar<HTMLUListElement>();
  const rows = collectionRows(state.collection_preview || []);
  if (!rows.length) return null;
  const active = processingActive(state);
  return <section aria-label={t('manage:collectionLog.title')} className="flex min-w-0 flex-col gap-2 border-t border-separator-border pt-3">
    {active && state.current_source
      ? <p role="status" className="text-body-2-regular wrap-anywhere">{t('manage:collectionLog.current', {
        source: state.current_source.key === 'cover' ? t('manage:collectionLog.actions.fetching_cover') : codedText(state.current_source, 'label'),
      })}</p>
      : null}
    <Disclosure summary={t('manage:collectionLog.title')} defaultOpen={!compact && active} contentClassName="gap-2">
      <div className="relative">
        <ul ref={list} aria-label={t('manage:collectionLog.recent')} className="max-h-64 overflow-y-auto pr-3">
          {rows.map((event, index) => <li key={event.attempt_id || `${event.at}-${index}`}
            className="flex min-w-0 flex-col gap-1 border-b border-separator-border py-2 first:pt-0 last:border-b-0">
            <div className="flex min-w-0 flex-wrap items-center gap-2 text-caption-1-regular">
              <time dateTime={new Date(event.at * 1000).toISOString()} className="text-text-secondary tabular-nums">
                {new Date(event.at * 1000).toLocaleTimeString(interfaceLanguage())}
              </time>
              <span className="wrap-anywhere">{event.code} · {event.source === 'cover' ? t('manage:collectionLog.actions.fetching_cover') : codedText(event, 'label')}</span>
              <Chip variant="caption" color={event.status === 'failed' ? 'rose' : event.status === 'success' ? 'lime'
                : event.status === 'running' && active ? 'blue' : 'neutral'}>
                {t(event.status === 'running' && !active ? 'manage:collectionLog.unreturned' : `manage:collectionLog.status.${event.status}`)}
              </Chip>
            </div>
            <p className="text-caption-1-regular text-text-secondary wrap-anywhere">
              {t(`manage:collectionLog.actions.${['request', 'bridge', 'fetching_cover'].includes(event.action) ? event.action : 'metadata'}`)}
              {event.http_status ? ` · HTTP ${event.http_status}` : ''}
              {event.elapsed_seconds != null ? ` · ${t('manage:collectionLog.seconds', { seconds: event.elapsed_seconds.toFixed(1) })}` : ''}
              {event.reason ? ` · ${codedText(event, 'reason')}` : ''}
            </p>
          </li>)}
        </ul>
      </div>
      {state.collection_log ? <PathLine path={state.collection_log} prefix={t('manage:collectionLog.full')}
        className="text-caption-1-regular text-text-secondary" /> : null}
    </Disclosure>
  </section>;
}

/** 任务中心只展示与该轮任务相同的采集快照。 */
export function TaskCollectionActivity({ runId }: { runId: number }) {
  const job = useQuery({ queryKey: LIBRARY_PROCESSING_KEY, queryFn: ({ signal }) => fetchLibraryProcessing(signal),
    refetchInterval: query => pollInterval(query.state.data, true) });
  return job.data?.run_id === runId ? <CollectionActivity state={job.data} /> : null;
}
