import { Card, CardContent, CardHeader, CardTitle } from '@ui/shad-cn/components/card.tsx';
import { Input } from '@ui/shad-cn/components/input.tsx';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@ui/shad-cn/components/select.tsx';
import { Switch } from '@ui/shad-cn/components/switch.tsx';
import { useTranslation } from 'react-i18next';

import { FLOW_EVENTS, flowEventKey, type IShopFlowDraft, type ShopFlowEvent } from '../flow.types';

/** The start of the flow: name, event and on / off. */
export const ShopFlowTrigger = ({
  draft,
  onChange,
  onEvent,
}: {
  draft: IShopFlowDraft;
  onChange: (next: Partial<IShopFlowDraft>) => void;
  onEvent: (event: ShopFlowEvent) => void;
}) => {
  const { t } = useTranslation('shop');
  return (
    <Card className="border-border/50">
      <CardHeader>
        <CardTitle>{t('flows.trigger.title')}</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        <label className="flex flex-col gap-1">
          <span className="text-muted-foreground">{t('flows.name')}</span>
          <Input
            value={draft.name}
            maxLength={120}
            onChange={event => onChange({ name: event.target.value })}
            className="h-10 rounded-md border-border/50"
          />
        </label>
        <div className="flex flex-col gap-1">
          <span className="text-muted-foreground">{t('flows.event')}</span>
          <Select value={draft.event} onValueChange={next => next && onEvent(next as ShopFlowEvent)}>
            <SelectTrigger className="h-10 border-border/50">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {FLOW_EVENTS.map(event => (
                <SelectItem key={event} value={event}>
                  {t(`flows.events.${flowEventKey(event)}`)}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="flex items-center justify-between gap-3">
          <span>{t('flows.active')}</span>
          <Switch checked={draft.active} onCheckedChange={checked => onChange({ active: checked })} />
        </div>
      </CardContent>
    </Card>
  );
};
