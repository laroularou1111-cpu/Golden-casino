-- Cover the actor foreign key for ledger lookups and referential checks.
create index if not exists virtual_point_ledger_actor_id_idx
  on public.virtual_point_ledger(actor_id);
