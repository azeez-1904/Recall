# Recall — backups and redesign

This repo holds the backup record and the new ORYZO style redesign of Recall
(Base44 app `6af76dfc7c404ff2c100c477`, live at https://recall-life.base44.app).

## Full rollback (authoritative)

The complete current app — every file plus the live data — is snapshotted as a
Base44 checkpoint. Restoring it is one click in the Base44 editor's version history.

- Checkpoint: **Matcha Night theme, globe fixes, printed book pages (Nov 27)**
- Checkpoint id: `6b0a387e57b950d5de6cbe48`
- Commit hash: `0c1271461e971b045be9ed7639693ae5559891e1`
- Taken: 2026-11-27 ~9:12pm ET

Base44's free tier does not expose a clean binary export of all 290 files, and
rebuilding large book-data files through chat would risk corrupting them, so the
Base44 checkpoint is the source of truth for a full restore. This repo mirrors the
source files the redesign actually touches (see `backup/` and the redesign commits),
so every change has real git history.

## File manifest

`backup/file-manifest.txt` lists every file in the app source at backup time.
