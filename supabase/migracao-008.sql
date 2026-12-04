-- Mar de Lama — migração 008 (Conexões com nota)
-- Acrescenta a coluna "nota" às conexões, para guardar por que duas coisas estão ligadas.
-- Não apaga nem altera nada que já existe. Pode ser executada mais de uma vez sem problema.
-- Supabase: SQL Editor > New query > cole este arquivo > Run.

alter table public.relacoes add column if not exists nota text;

-- avisa a API para enxergar a coluna nova na hora
notify pgrst, 'reload schema';
