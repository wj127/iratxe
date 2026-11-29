import { useLocale } from '../../i18n/LanguageContext';
import type { UIStringKey } from '../../i18n/ui';
import { StarIcon } from '../icons';

type DailyRecommendationProps = {
  titleKey?: UIStringKey;
  textKey?: UIStringKey;
};

export function DailyRecommendation({
  titleKey = 'dailyTitle',
  textKey = 'dailyText',
}: DailyRecommendationProps) {
  const { translate } = useLocale();

  return (
    <div className="flex w-full items-start gap-3 rounded-daily-recommend bg-daily-recommend p-4">
      <StarIcon className="size-6 shrink-0 text-brand" />
      <div className="flex flex-col gap-0.5">
        <p className="font-display text-daily-title font-bold text-foreground">{translate(titleKey)}</p>
        <p className="font-ui text-[13px] font-normal text-muted">{translate(textKey)}</p>
      </div>
    </div>
  );
}
