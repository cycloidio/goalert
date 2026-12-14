import { DateTime } from 'luxon'
import { useURLParams } from '../../actions/hooks'
import { getStartOfWeek } from '../luxon-helpers'

// CalendarLayout is how shifts are displayed: the calendar (default), the
// week with every shift placed on the hours, or one row per user.
export type CalendarLayout = '' | 'hours' | 'timeline'

interface CalendarNavParams {
  weekly: boolean
  start: string
  layout: string
}

interface CalendarNavigation extends CalendarNavParams {
  layout: CalendarLayout
  setParams: (val: Partial<CalendarNavParams>) => void
}

export function useCalendarNavigation(): CalendarNavigation {
  const [_params] = useURLParams({ weekly: false })
  const [params, setParams] = useURLParams({
    weekly: false as boolean,
    start: _params.weekly
      ? getStartOfWeek().toISODate()
      : DateTime.now().startOf('month').toISODate(),
    layout: '' as string,
  })

  return {
    weekly: params.weekly,
    start: params.start,
    layout:
      params.layout === 'timeline' ||
      (params.layout === 'hours' && params.weekly)
        ? params.layout
        : '',
    setParams,
  }
}
