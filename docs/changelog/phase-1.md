# Phase 1: the cat in the background

## 2026-12-30, on pull request 15

> we can instead of carrying it here place it on huggingface, like we had done that before:
> - where we put it: https://huggingface.co/buckets/Sarverott/mediacontainer
> - repo where it is been done: https://github.com/apokaliptium/apokaliptium.online
> - final result how it works: https://www.apokaliptium.online/
>
> that can be adopted for future items like that - all media there now

**Decision:** media of this site live in the bucket `Sarverott/mediacontainer`,
listed in `resources/media/.index.json` with size and SHA-256. The cat moves
there and leaves `public/`. The upload needs Sett's credentials: RR2.
