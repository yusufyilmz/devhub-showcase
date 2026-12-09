create extension if not exists pg_cron;

select cron.schedule(
  'mezatonline-auction-close',
  '10 seconds',
  'select auction_private.close_due_auctions()'
);
