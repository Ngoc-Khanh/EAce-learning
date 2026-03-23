import { parseAsString, useQueryState } from 'nuqs'

export function useTabParam<T extends string>(
  defaultValue: T,
  key = 't',
) {
  const [tab, setTab] = useQueryState(
    key,
    parseAsString.withDefault(defaultValue).withOptions({
      shallow: true,
      history: 'replace',
    }),
  )

  return [tab as T, setTab as (value: T) => void] as const
}
