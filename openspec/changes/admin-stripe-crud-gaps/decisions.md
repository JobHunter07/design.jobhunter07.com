# Decisions

- Cancel Payment Intent = plain confirm (no typed verb in UI);
  backend confirmation text CANCEL still sent by translation.
- Removing an existing subscription item marks it deleted (undo
  offered); removing a just-added item drops the row. Last live
  item cannot be removed in UI; validation also requires >= 1.
- Charge capture offered when `captured === false` or status is
  pending/requires_capture on a `ch_` row.
- Success URL fallback in translation mirrors the settings
  default so a stale client can never send the root homepage.
