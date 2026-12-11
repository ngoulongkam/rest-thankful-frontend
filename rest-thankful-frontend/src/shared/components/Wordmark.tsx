import { cafe } from '../config/cafe'

// The cafe has no logo, so its short name "R & BT" is shown as text.
// The full name is added as hidden text so screen readers (and anyone who
// does not know "R & BT") still get "Rest & Be Thankful Cafe".
// The visible text comes first so the accessible name starts with what is shown.
export function Wordmark() {
  return (
    <>
      <span>{cafe.shortName}</span>
      {/* The space is outside the hidden span so the words never run together */}{' '}
      <span className="visually-hidden">- {cafe.name}</span>
    </>
  )
}
